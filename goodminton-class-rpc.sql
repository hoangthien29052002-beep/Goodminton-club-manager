BEGIN;

CREATE FUNCTION public.save_class_with_schedules(
  p_class_id text,
  p_name text,
  p_coach text,
  p_capacity integer,
  p_schedules jsonb,
  p_is_new boolean
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = pg_catalog, public
AS $function$
DECLARE
  v_time_type text;
  v_schedule jsonb;
  v_primary_schedule jsonb;
  v_weekday integer;
  v_weekdays integer[] := ARRAY[]::integer[];
  v_primary_weekday integer;
  v_primary_day text;
  v_primary_time_text text;
  v_primary_time time without time zone;
  v_primary_duration integer;
  v_class public.classes%ROWTYPE;
  v_saved_count integer;
BEGIN
  IF COALESCE(public.is_data_owner(), false) IS NOT TRUE THEN
    RAISE EXCEPTION 'Not authorized to manage class schedules.'
      USING ERRCODE = '42501';
  END IF;

  IF p_class_id IS NULL OR btrim(p_class_id) = ''
     OR p_is_new IS NULL THEN
    RAISE EXCEPTION 'A class ID and operation type are required.'
      USING ERRCODE = '22023';
  END IF;

  IF p_name IS NULL OR btrim(p_name) = ''
     OR p_coach IS NULL OR btrim(p_coach) = ''
     OR p_capacity IS NULL OR p_capacity NOT BETWEEN 1 AND 100 THEN
    RAISE EXCEPTION 'Class name, coach, or capacity is invalid.'
      USING ERRCODE = '22023';
  END IF;

  IF jsonb_typeof(p_schedules) IS DISTINCT FROM 'array' THEN
    RAISE EXCEPTION 'Schedules must be a JSON array.'
      USING ERRCODE = '22023';
  END IF;

  IF jsonb_array_length(p_schedules) < 1 THEN
    RAISE EXCEPTION 'A class must have at least one schedule.'
      USING ERRCODE = '22023';
  END IF;

  SELECT c.data_type
    INTO v_time_type
  FROM information_schema.columns AS c
  WHERE c.table_schema = 'public'
    AND c.table_name = 'classes'
    AND c.column_name = 'time';

  IF v_time_type IS NULL OR v_time_type NOT IN (
    'text',
    'character varying',
    'character',
    'time without time zone'
  ) THEN
    RAISE EXCEPTION 'Unsupported public.classes.time column type: %.',
      COALESCE(v_time_type, '(not found)');
  END IF;

  FOR v_schedule IN
    SELECT e.value
    FROM jsonb_array_elements(p_schedules) AS e(value)
  LOOP
    IF jsonb_typeof(v_schedule) IS DISTINCT FROM 'object'
       OR jsonb_typeof(v_schedule->'weekday') IS DISTINCT FROM 'number'
       OR COALESCE(v_schedule->>'weekday', '') !~ '^[1-7]$'
       OR jsonb_typeof(v_schedule->'start_time') IS DISTINCT FROM 'string'
       OR COALESCE(v_schedule->>'start_time', '')
          !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'
       OR jsonb_typeof(v_schedule->'duration_minutes') IS DISTINCT FROM 'number'
       OR COALESCE(v_schedule->>'duration_minutes', '') !~ '^(60|90|120)$' THEN
      RAISE EXCEPTION
        'Each schedule must have weekday 1-7, time HH:MM, and duration 60, 90, or 120.'
        USING ERRCODE = '22023';
    END IF;

    v_weekday := (v_schedule->>'weekday')::integer;

    IF v_weekday = ANY(v_weekdays) THEN
      RAISE EXCEPTION 'A class cannot have two schedules on the same weekday.'
        USING ERRCODE = '23505';
    END IF;

    v_weekdays := array_append(v_weekdays, v_weekday);
  END LOOP;

  -- Use the earliest weekday as the legacy schedule representative.
  SELECT e.value
    INTO v_primary_schedule
  FROM jsonb_array_elements(p_schedules) AS e(value)
  ORDER BY (e.value->>'weekday')::integer
  LIMIT 1;

  v_primary_weekday := (v_primary_schedule->>'weekday')::integer;
  v_primary_day := CASE v_primary_weekday
    WHEN 1 THEN 'Mon'
    WHEN 2 THEN 'Tue'
    WHEN 3 THEN 'Wed'
    WHEN 4 THEN 'Thu'
    WHEN 5 THEN 'Fri'
    WHEN 6 THEN 'Sat'
    WHEN 7 THEN 'Sun'
  END;
  v_primary_time_text := v_primary_schedule->>'start_time';
  v_primary_time := v_primary_time_text::time without time zone;
  v_primary_duration :=
    (v_primary_schedule->>'duration_minutes')::integer;

  IF p_is_new THEN
    IF v_time_type = 'time without time zone' THEN
      INSERT INTO public.classes
        (id, name, coach, day, time, duration, capacity)
      VALUES
        (p_class_id, btrim(p_name), btrim(p_coach), v_primary_day,
         v_primary_time, v_primary_duration, p_capacity)
      RETURNING * INTO v_class;
    ELSE
      INSERT INTO public.classes
        (id, name, coach, day, time, duration, capacity)
      VALUES
        (p_class_id, btrim(p_name), btrim(p_coach), v_primary_day,
         v_primary_time_text, v_primary_duration, p_capacity)
      RETURNING * INTO v_class;
    END IF;
  ELSE
    -- Lock the parent row so concurrent edits to this class do not interleave.
    SELECT c.*
      INTO v_class
    FROM public.classes AS c
    WHERE c.id = p_class_id
    FOR UPDATE;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'Class not found or not accessible.'
        USING ERRCODE = 'P0002';
    END IF;

    IF v_time_type = 'time without time zone' THEN
      UPDATE public.classes AS c
      SET name = btrim(p_name),
          coach = btrim(p_coach),
          day = v_primary_day,
          time = v_primary_time,
          duration = v_primary_duration,
          capacity = p_capacity
      WHERE c.id = p_class_id
      RETURNING c.* INTO v_class;
    ELSE
      UPDATE public.classes AS c
      SET name = btrim(p_name),
          coach = btrim(p_coach),
          day = v_primary_day,
          time = v_primary_time_text,
          duration = v_primary_duration,
          capacity = p_capacity
      WHERE c.id = p_class_id
      RETURNING c.* INTO v_class;
    END IF;
  END IF;

  -- Upsert by class/day, preserving IDs for schedules that still exist.
  FOR v_schedule IN
    SELECT e.value
    FROM jsonb_array_elements(p_schedules) AS e(value)
  LOOP
    INSERT INTO public.class_schedules AS current_schedule
      (class_id, weekday, start_time, duration_minutes)
    VALUES
      (
        p_class_id,
        (v_schedule->>'weekday')::smallint,
        (v_schedule->>'start_time')::time without time zone,
        (v_schedule->>'duration_minutes')::integer
      )
    ON CONFLICT (class_id, weekday) DO UPDATE
    SET start_time = EXCLUDED.start_time,
        duration_minutes = EXCLUDED.duration_minutes
    WHERE
      (current_schedule.start_time, current_schedule.duration_minutes)
      IS DISTINCT FROM
      (EXCLUDED.start_time, EXCLUDED.duration_minutes);
  END LOOP;

  -- Remove only weekdays omitted from this submitted schedule list.
  DELETE FROM public.class_schedules AS s
  WHERE s.class_id = p_class_id
    AND NOT (s.weekday = ANY(v_weekdays));

  -- Verify the saved rows; any mismatch aborts the whole RPC transaction.
  SELECT count(*)
    INTO v_saved_count
  FROM public.class_schedules AS s
  WHERE s.class_id = p_class_id;

  IF v_saved_count <> cardinality(v_weekdays) THEN
    RAISE EXCEPTION 'Saved schedule count does not match the submitted list.';
  END IF;

  IF EXISTS (
    SELECT 1
    FROM jsonb_array_elements(p_schedules) AS e(value)
    LEFT JOIN public.class_schedules AS s
      ON s.class_id = p_class_id
     AND s.weekday = (e.value->>'weekday')::smallint
    WHERE s.id IS NULL
       OR s.start_time IS DISTINCT FROM
          (e.value->>'start_time')::time without time zone
       OR s.duration_minutes IS DISTINCT FROM
          (e.value->>'duration_minutes')::integer
  ) THEN
    RAISE EXCEPTION 'Saved schedule values do not match the submitted list.';
  END IF;

  RETURN to_jsonb(v_class);
END;
$function$;

REVOKE ALL PRIVILEGES
  ON FUNCTION public.save_class_with_schedules(
    text, text, text, integer, jsonb, boolean
  )
  FROM PUBLIC, anon;

GRANT EXECUTE
  ON FUNCTION public.save_class_with_schedules(
    text, text, text, integer, jsonb, boolean
  )
  TO authenticated;

COMMIT;
