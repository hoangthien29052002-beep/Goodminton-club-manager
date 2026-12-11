const LANGUAGE_KEY = "shuttle-club-language";

const vietnameseText = {
  "Shuttle Club": "Goodminton",
  "Class manager": "Quản lý lớp học",
  "Shuttle Club Manager": "Goodminton Club Manager",
  "Main navigation": "Thanh điều hướng chính",
  "Admin sign in": "Đăng nhập quản trị",
  "Sign in with your Supabase account to check the connection.": "Đăng nhập bằng tài khoản Supabase để kiểm tra kết nối.",
  "Email": "Email",
  "Password": "Mật khẩu",
  "Sign in": "Đăng nhập",
  "Sign out": "Đăng xuất",
  "Check connection": "Kiểm tra kết nối",
  "Enter your Supabase Project URL and publishable key in supabase-config.js.": "Nhập Project URL và publishable key của Supabase vào tệp supabase-config.js.",
  "Supabase client library did not load. Check your internet connection and reload.": "Không tải được thư viện Supabase. Hãy kiểm tra kết nối internet rồi tải lại trang.",
  "Supabase configuration is invalid. Check supabase-config.js.": "Cấu hình Supabase không hợp lệ. Hãy kiểm tra tệp supabase-config.js.",
  "Could not initialize Supabase:": "Không khởi tạo được Supabase:",
  "Could not restore the Supabase session:": "Không khôi phục được phiên Supabase:",
  "Checking the Supabase connection...": "Đang kiểm tra kết nối Supabase...",
  "Sign-in failed:": "Đăng nhập thất bại:",
  "Could not load students and classes:": "Không thể tải dữ liệu học viên và lớp học:",
  "Could not refresh data:": "Không thể tải lại dữ liệu:",
  "Loaded {students} students and {classes} classes from Supabase.": "Đã tải {students} học viên và {classes} lớp học từ Supabase.",
  "Supabase is the source of truth. Management data is stored online.": "Supabase là nguồn dữ liệu chính. Dữ liệu quản lý được lưu trực tuyến.",
  "Manage attendance": "Quản lý điểm danh",
  "Loading fees from Supabase...": "Đang tải học phí từ Supabase...",
  "Could not load fees:": "Không thể tải học phí:",
  "Could not save fee:": "Không thể lưu học phí:",
  "Fees loaded from Supabase ({count} records).": "Đã tải {count} khoản học phí từ Supabase.",
  "Fee saved successfully in Supabase.": "Đã lưu khoản học phí vào Supabase.",
  "Fee updated successfully in Supabase.": "Đã cập nhật khoản học phí vào Supabase.",
  "Fee details": "Thông tin học phí",
  "Add fee": "Thêm học phí",
  "Save fee": "Lưu học phí",
  "Choose a student": "Chọn học viên",
  "Please choose a student.": "Vui lòng chọn học viên.",
  "Fee records": "Danh sách học phí",
  "Fee to edit no longer exists.": "Khoản học phí cần sửa không còn tồn tại.",
  "A student has an invalid ID or name.": "Có học viên thiếu mã hoặc tên hợp lệ.",
  "Open fee records": "Mở danh sách học phí",
  "No fee record": "Chưa có khoản học phí",
  "No fee records yet.": "Chưa có khoản học phí nào.",
  "Loading...": "Đang tải...",
  "Unavailable": "Không khả dụng",
  "Outstanding fees": "Học phí còn phải thu",
  "A fee already exists for this student and period.": "Học viên này đã có khoản phí cho kỳ thu đã chọn.",
  "Fee period must use YYYY-MM format.": "Kỳ thu phí phải theo định dạng YYYY-MM.",
  "Fee amount must be a non-negative number.": "Số tiền học phí phải là số không âm.",
  "Fee status must be Due, Paid, or Overdue.": "Trạng thái học phí phải là Due, Paid hoặc Overdue.",
  "Fee record {id} has an invalid studentId.": "Khoản học phí {id} có studentId không hợp lệ.",
  "Fee record has an invalid ID.": "Khoản học phí có mã không hợp lệ.",
  "Fee record {id} references a student that does not exist ({studentId}).": "Khoản học phí {id} tham chiếu học viên không tồn tại ({studentId}).",
  "Fee record {id} has an invalid period ({period}). Expected YYYY-MM.": "Khoản học phí {id} có kỳ thu không hợp lệ ({period}). Định dạng cần là YYYY-MM.",
  "Fee record {id} has an invalid amount ({amount}).": "Khoản học phí {id} có số tiền không hợp lệ ({amount}).",
  "Fee record {id} has an unsupported status ({status}).": "Khoản học phí {id} có trạng thái không được hỗ trợ ({status}).",
  "Duplicate fees exist for student {studentId}, period {period}.": "Có khoản học phí trùng cho học viên {studentId}, kỳ thu {period}.",
  "Loading attendance from Supabase...": "Đang tải điểm danh từ Supabase...",
  "Could not load attendance:": "Không thể tải điểm danh:",
  "Could not save attendance:": "Không thể lưu điểm danh:",
  "Could not remove attendance:": "Không thể bỏ điểm danh:",
  "Attendance saved in Supabase.": "Đã lưu điểm danh vào Supabase.",
  "Attendance mark removed from Supabase.": "Đã bỏ điểm danh trên Supabase.",
  "Attendance loaded from Supabase ({count} records).": "Đã tải {count} bản ghi điểm danh từ Supabase.",
  "Attendance query succeeded but returned no visible records. The table may be empty or RLS may be filtering rows.": "Đã truy vấn thành công nhưng không có bản ghi điểm danh nào được hiển thị. Bảng có thể đang trống hoặc RLS đang lọc dữ liệu.",
  "Retry": "Thử lại",
  "Could not save student:": "Không thể lưu học viên:",
  "Could not save class:": "Không thể lưu lớp học:",
  "Could not delete student:": "Không thể xóa học viên:",
  "Could not delete class:": "Không thể xóa lớp học:",
  "Saved successfully, but the latest lists could not be refreshed:": "Đã lưu thành công nhưng không thể tải lại danh sách mới nhất:",
  "Saved successfully in Supabase.": "Đã lưu thành công vào Supabase.",
  "Deleted successfully from Supabase.": "Đã xóa thành công khỏi Supabase.",
  "The record was not found or you do not have permission to change it.": "Không tìm thấy bản ghi hoặc bạn không có quyền thay đổi bản ghi này.",
  "Manage your students using your Supabase account.": "Quản lý học viên bằng tài khoản Supabase của bạn.",
  "Manage your classes using your Supabase account.": "Quản lý lớp học bằng tài khoản Supabase của bạn.",
  "No students found.": "Không tìm thấy học viên.",
  "No classes yet.": "Chưa có lớp học.",
  "Your Supabase session has ended. Please sign in again.": "Phiên Supabase đã kết thúc. Vui lòng đăng nhập lại.",
  "Could not sign out:": "Không thể đăng xuất:",
  "Add student": "Thêm học viên",
  "Edit student": "Sửa học viên",
  "Add class": "Thêm lớp",
  "Edit class": "Sửa lớp",
  "Overview": "Tổng quan",
  "Students": "Học viên",
  "Classes": "Lớp học",
  "Attendance": "Điểm danh",
  "Fees": "Học phí",
  "Settings": "Cài đặt",
  "Manage application settings": "Quản lý cài đặt ứng dụng",
  "Data backup": "Sao lưu dữ liệu",
  "Create and download a JSON copy of the club data visible to your account.": "Tạo và tải tệp JSON chứa dữ liệu câu lạc bộ mà tài khoản của bạn được phép xem.",
  "Backup time": "Thời gian sao lưu",
  "No backup time is available in this session.": "Chưa có thời gian sao lưu trong phiên này.",
  "Keep the downloaded JSON in a private, access-controlled location. Do not commit it to GitHub or place it in a shared folder.": "Hãy lưu tệp JSON đã tải ở nơi riêng tư, có kiểm soát truy cập. Không commit lên GitHub hoặc lưu trong thư mục chia sẻ.",
  "Create a manual backup of all club data": "Tạo bản sao lưu thủ công toàn bộ dữ liệu câu lạc bộ",
  "Download backup": "Tải tệp sao lưu",
  "The backup contains all rows visible to your signed-in account under Supabase RLS. It is not stored in this app or sent to another service.": "Bản sao lưu gồm các bản ghi mà tài khoản đã đăng nhập được phép xem theo RLS của Supabase. Ứng dụng không lưu bản sao và không gửi dữ liệu đến dịch vụ khác.",
  "A backup file will include the four tables, exact row counts, backup time, and format version.": "Tệp sao lưu gồm bốn bảng, số bản ghi chính xác, thời gian sao lưu và phiên bản định dạng.",
  "Preparing the backup...": "Đang tạo bản sao lưu...",
  "Backup saved.": "Đã tạo tệp sao lưu.",
  "Could not create a backup. Check your internet connection and try again.": "Không thể tạo bản sao lưu. Hãy kiểm tra kết nối Internet rồi thử lại.",
  "Could not create a backup. Check your connection and account permissions, then try again.": "Không thể tạo bản sao lưu. Hãy kiểm tra kết nối và quyền của tài khoản rồi thử lại.",
  "Supabase denied access to backup data. Check the signed-in account's read permissions.": "Supabase từ chối quyền đọc dữ liệu sao lưu. Hãy kiểm tra quyền đọc của tài khoản đang đăng nhập.",
  "Could not save the backup file. The JSON was not confirmed as saved.": "Không thể lưu tệp sao lưu. Chưa xác nhận tệp JSON đã được lưu.",
  "Please sign in again before creating a backup.": "Vui lòng đăng nhập lại trước khi sao lưu.",
  "No backup file is created until all four tables have been read and verified.": "Tệp sao lưu chỉ được tạo sau khi đã đọc và kiểm tra đủ cả bốn bảng.",
  "Restore safely": "Khôi phục an toàn",
  "Do not upload this file to the app. Before restoring, keep a separate copy and ask a database administrator to verify the file, IDs, relationships, and current database state. Restore only through a reviewed, tested procedure with a fresh Supabase backup; never run destructive SQL against production without a verified recovery plan.": "Không tải tệp này lên ứng dụng. Trước khi khôi phục, hãy giữ một bản sao riêng và nhờ quản trị viên cơ sở dữ liệu kiểm tra tệp, ID, quan hệ và trạng thái database hiện tại. Chỉ khôi phục theo quy trình đã được rà soát, kiểm thử và có bản sao Supabase mới; không chạy SQL phá hủy trên dữ liệu thật khi chưa có kế hoạch khôi phục được xác minh.",
  "Local data only": "Dữ liệu chỉ lưu trên thiết bị này",
  "Records stay in this browser on this device. Clearing browser data may erase them. Nothing is backed up or synced.": "Thông tin chỉ lưu trong trình duyệt trên thiết bị này. Xóa dữ liệu trình duyệt có thể làm mất thông tin. Dữ liệu không được sao lưu hoặc đồng bộ.",
  "Close": "Đóng",
  "Student name": "Tên học viên",
  "e.g. Linh Nguyen": "Ví dụ: Nguyễn Linh",
  "Level": "Trình độ",
  "Beginner": "Mới bắt đầu",
  "Intermediate": "Trung cấp",
  "Advanced": "Nâng cao",
  "Enrolled class": "Lớp đang tham gia",
  "Cancel": "Hủy",
  "Save student": "Lưu học viên",
  "Class name": "Tên lớp",
  "e.g. Beginner Basics": "Ví dụ: Cầu lông căn bản",
  "Coach": "Huấn luyện viên",
  "e.g. Coach Mai": "Ví dụ: Huấn luyện viên Mai",
  "Day": "Thứ",
  "Mon": "Thứ Hai",
  "Tue": "Thứ Ba",
  "Wed": "Thứ Tư",
  "Thu": "Thứ Năm",
  "Fri": "Thứ Sáu",
  "Sat": "Thứ Bảy",
  "Sun": "Chủ Nhật",
  "Start time": "Giờ bắt đầu",
  "Duration": "Thời lượng",
  "60 minutes": "60 phút",
  "90 minutes": "90 phút",
  "120 minutes": "120 phút",
  "Capacity": "Sức chứa",
  "Save class": "Lưu lớp",
  "Quick look at the club today": "Tình hình câu lạc bộ hôm nay",
  "Club summary": "Tóm tắt câu lạc bộ",
  "Student": "Học viên",
  "Period": "Kỳ thu phí",
  "Full classes": "Lớp đã đủ chỗ",
  "Attendance & fees": "Điểm danh & học phí",
  "Next phase": "Giai đoạn sau",
  "Next implementation phase": "Giai đoạn triển khai tiếp theo",
  "Fee reminders": "Nhắc đóng học phí",
  "Class schedule": "Lịch học",
  "Class": "Lớp",
  "Schedule": "Thời gian",
  "Enrolled / capacity": "Số học viên / Sức chứa",
  "No students": "Chưa có học viên",
  "Unknown student": "Học viên không xác định",
  "Select a class": "Chọn lớp",
  "No fee reminders. Everyone is paid.": "Không có khoản phí cần nhắc. Tất cả học viên đã đóng phí.",
  "No classes yet.": "Chưa có lớp học.",
  "Search and maintain the student list": "Tìm kiếm và quản lý danh sách học viên",
  "Add student": "Thêm học viên",
  "Search": "Tìm kiếm",
  "Name or level": "Tên hoặc trình độ",
  "Not enrolled": "Chưa tham gia lớp",
  "Not set": "Chưa thiết lập",
  "Fee status": "Trạng thái học phí",
  "Actions": "Thao tác",
  "Edit": "Sửa",
  "Delete": "Xóa",
  "No students found.": "Không tìm thấy học viên.",
  "Weekly schedule and class capacity": "Lịch học hàng tuần và sức chứa lớp",
  "Add class": "Thêm lớp",
  "No students are enrolled in this class.": "Chưa có học viên đăng ký lớp này.",
  "Mark who came to class": "Đánh dấu học viên có mặt",
  "Date": "Ngày",
  "Attendance status for": "Trạng thái điểm danh của",
  "Fee status for": "Trạng thái học phí của",
  "Saved status": "Trạng thái đã lưu",
  "Change status": "Đổi trạng thái",
  "Not marked": "Chưa điểm danh",
  "Present": "Có mặt",
  "Absent": "Vắng mặt",
  "Review monthly payments": "Theo dõi học phí hàng tháng",
  "Payment month": "Tháng thu phí",
  "Amount": "Số tiền",
  "Status": "Trạng thái",
  "Update": "Cập nhật",
  "Paid": "Đã đóng",
  "Due": "Chưa đóng",
  "Overdue": "Quá hạn",
  "No students yet.": "Chưa có học viên.",
  "Delete {name}?": "Xóa {name}?",
  "Delete {name}? Students in this class will become unassigned.": "Xóa {name}? Học viên trong lớp sẽ không còn được xếp vào lớp.",
  "Delete {name}? This also deletes this student's attendance and fee records.": "Xóa {name}? Thao tác này cũng xóa điểm danh và học phí của học viên.",
  "Delete {name}? Students will become unassigned and attendance records for this class will be deleted.": "Xóa {name}? Học viên sẽ không còn được xếp vào lớp và điểm danh của lớp này sẽ bị xóa.",
  "Please choose a class.": "Vui lòng chọn một lớp.",
  "Could not save your language choice.": "Không thể lưu lựa chọn ngôn ngữ.",
  "Beginner Basics": "Cầu lông căn bản",
  "Saturday Rally": "Giao lưu cầu lông thứ Bảy",
  "Teen Skills": "Kỹ năng cầu lông thiếu niên",
  "Coach Mai": "Huấn luyện viên Mai",
  "Coach An": "Huấn luyện viên An",
  "Coach Linh": "Huấn luyện viên Linh"
};

function loadLanguage() {
  try {
    return localStorage.getItem(LANGUAGE_KEY) === "vi" ? "vi" : "en";
  } catch (error) {
    console.warn("Could not load the language preference.", error);
    return "en";
  }
}

let language = loadLanguage();

function t(text) {
  return language === "vi" ? vietnameseText[text] || text : text;
}

function applyTranslations() {
  document.documentElement.lang = language;
  document.title = t("Shuttle Club Manager");
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  document.getElementById("language-toggle").textContent = language === "en" ? "Tiếng Việt" : "English";
}

let data = { students: [], classes: [], attendance: [], fees: [] };
const app = document.getElementById("app");
let supabaseClient = null;
let currentSupabaseSession = null;
let feesLoaded = false;
let feesLoading = false;
let feesLoadError = "";
let feesLoadVersion = 0;
let lastBackupAt = null;

function setAuthMessage(message, type = "") {
  const element = document.getElementById("auth-message");
  element.textContent = message;
  element.className = `auth-message ${type}`.trim();
}

function showSignedOut(message = "") {
  currentSupabaseSession = null;
  document.getElementById("auth-panel").hidden = false;
  document.getElementById("auth-form").hidden = false;
  document.getElementById("auth-session-actions").hidden = true;
  document.getElementById("app-nav").hidden = true;
  document.querySelector(".local-warning").hidden = true;
  document.getElementById("app").hidden = true;
  document.getElementById("connection-status").hidden = true;
  document.getElementById("account-actions").hidden = true;
  document.getElementById("settings-toggle").hidden = true;
  setAuthMessage(message, message ? "error" : "");
}

function showSupabaseReadFailure(message) {
  document.getElementById("auth-panel").hidden = false;
  document.getElementById("auth-form").hidden = true;
  document.getElementById("auth-session-actions").hidden = false;
  document.getElementById("app-nav").hidden = true;
  document.querySelector(".local-warning").hidden = true;
  document.getElementById("app").hidden = true;
  document.getElementById("connection-status").hidden = true;
  document.getElementById("account-actions").hidden = true;
  document.getElementById("settings-toggle").hidden = true;
  setAuthMessage(message, "error");
}

function showConnectedApp(session, message, warning = false) {
  currentSupabaseSession = session;
  document.getElementById("auth-panel").hidden = true;
  document.getElementById("app-nav").hidden = false;
  document.querySelector(".local-warning").hidden = false;
  document.getElementById("app").hidden = false;
  document.getElementById("account-actions").hidden = false;
  document.getElementById("settings-toggle").hidden = false;
  document.getElementById("signed-in-email").textContent = session.user.email || "";

  const connectionStatus = document.getElementById("connection-status");
  connectionStatus.textContent = message;
  connectionStatus.className = `connection-status ${warning ? "warning" : "success"}`;
  connectionStatus.hidden = false;
  navigate();
}

async function refreshCoreData() {
  const [studentsResult, classesResult] = await Promise.all([
    supabaseClient.from("students").select("*"),
    supabaseClient.from("classes").select("*")
  ]);
  if (studentsResult.error) throw new Error(`students: ${studentsResult.error.message}`);
  if (classesResult.error) throw new Error(`classes: ${classesResult.error.message}`);
  if (!Array.isArray(studentsResult.data)) throw new Error("students: Supabase returned an unexpected response.");
  if (!Array.isArray(classesResult.data)) throw new Error("classes: Supabase returned an unexpected response.");

  data.students = studentsResult.data;
  data.classes = classesResult.data;
}

function formatFeeMessage(template, values) {
  return Object.entries(values).reduce(
    (message, [key, value]) => message.replace(`{${key}}`, String(value)),
    t(template)
  );
}

function isValidFeePeriod(period) {
  return typeof period === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(period);
}

function validateFeeSnapshot(students, fees) {
  const studentsById = new Map();
  for (const student of students) {
    if (typeof student.id !== "string" || !student.id.trim() ||
        typeof student.name !== "string" || !student.name.trim()) {
      throw new Error(t("A student has an invalid ID or name."));
    }
    studentsById.set(student.id, student);
  }

  const feeKeys = new Set();
  for (const fee of fees) {
    const feeId = typeof fee.id === "string" && fee.id.trim() ? fee.id : "(missing ID)";
    if (feeId === "(missing ID)") throw new Error(t("Fee record has an invalid ID."));
    if (typeof fee.studentId !== "string" || !fee.studentId.trim()) {
      throw new Error(formatFeeMessage("Fee record {id} has an invalid studentId.", { id: feeId }));
    }
    if (!studentsById.has(fee.studentId)) {
      throw new Error(formatFeeMessage(
        "Fee record {id} references a student that does not exist ({studentId}).",
        { id: feeId, studentId: fee.studentId }
      ));
    }
    if (!isValidFeePeriod(fee.period)) {
      throw new Error(formatFeeMessage(
        "Fee record {id} has an invalid period ({period}). Expected YYYY-MM.",
        { id: feeId, period: fee.period }
      ));
    }
    if (fee.amount === null || fee.amount === undefined ||
        (typeof fee.amount === "string" && !fee.amount.trim()) ||
        !Number.isFinite(Number(fee.amount)) || Number(fee.amount) < 0) {
      throw new Error(formatFeeMessage(
        "Fee record {id} has an invalid amount ({amount}).",
        { id: feeId, amount: fee.amount }
      ));
    }
    if (fee.status !== "Due" && fee.status !== "Paid" && fee.status !== "Overdue") {
      throw new Error(formatFeeMessage(
        "Fee record {id} has an unsupported status ({status}).",
        { id: feeId, status: fee.status }
      ));
    }

    const key = JSON.stringify([fee.studentId, fee.period]);
    if (feeKeys.has(key)) {
      throw new Error(formatFeeMessage(
        "Duplicate fees exist for student {studentId}, period {period}.",
        { studentId: fee.studentId, period: fee.period }
      ));
    }
    feeKeys.add(key);
  }
}

async function refreshFeeData(requestVersion = ++feesLoadVersion) {
  if (requestVersion === feesLoadVersion) {
    feesLoading = true;
    feesLoadError = "";
  }

  try {
    const [studentsResult, feesResult] = await Promise.all([
      supabaseClient.from("students").select("*"),
      supabaseClient.from("fees").select("*")
    ]);
    if (studentsResult.error) throw new Error(`students: ${studentsResult.error.message}`);
    if (feesResult.error) throw new Error(`fees: ${feesResult.error.message}`);
    if (!Array.isArray(studentsResult.data)) throw new Error("students: Supabase returned an unexpected response.");
    if (!Array.isArray(feesResult.data)) throw new Error("fees: Supabase returned an unexpected response.");

    validateFeeSnapshot(studentsResult.data, feesResult.data);
    if (requestVersion === feesLoadVersion) {
      data.students = studentsResult.data;
      data.fees = feesResult.data;
      feesLoaded = true;
    }
    return feesResult.data;
  } catch (error) {
    if (requestVersion === feesLoadVersion) feesLoadError = error.message || String(error);
    throw error;
  } finally {
    if (requestVersion === feesLoadVersion) feesLoading = false;
  }
}

async function refreshAttendanceData() {
  const { data: records, error } = await supabaseClient
    .from("attendance")
    .select("*");
  if (error) throw new Error(error.message);
  if (!Array.isArray(records)) throw new Error("Supabase returned an unexpected attendance response.");

  data.attendance = records;
}

async function loadCoreData(session) {
  currentSupabaseSession = session;
  try {
    await refreshCoreData();
    showConnectedApp(
      session,
      t("Loaded {students} students and {classes} classes from Supabase.")
        .replace("{students}", String(data.students.length))
        .replace("{classes}", String(data.classes.length))
    );
  } catch (error) {
    showSupabaseReadFailure(`${t("Could not load students and classes:")} ${error.message || String(error)}`);
  }
}

function showConnectionMessage(message, type = "success") {
  const status = document.getElementById("connection-status");
  status.textContent = message;
  status.className = `connection-status ${type}`;
  status.hidden = false;
}

function upsertLoadedRecord(collection, record) {
  const records = data[collection];
  const index = records.findIndex(item => item.id === record.id);
  if (index === -1) records.push(record);
  else records[index] = record;
}

async function runCoreMutation(
  button,
  errorLabel,
  successMessage,
  operation,
  applyResult,
  refresh = refreshCoreData,
  redraw = navigate
) {
  button.disabled = true;
  button.setAttribute("aria-busy", "true");

  try {
    const { data: result, error } = await operation();
    if (error) throw error;
    if (!result) throw new Error(t("The record was not found or you do not have permission to change it."));

    applyResult(result);
    redraw();

    try {
      await refresh();
      redraw();
      showConnectionMessage(t(successMessage));
    } catch (error) {
      showConnectionMessage(
        `${t("Saved successfully, but the latest lists could not be refreshed:")} ${error.message || String(error)}`,
        "warning"
      );
    }
    return true;
  } catch (error) {
    showConnectionMessage(`${t(errorLabel)} ${error.message || String(error)}`, "error");
    return false;
  } finally {
    button.disabled = false;
    button.removeAttribute("aria-busy");
  }
}

async function signOutSupabase() {
  if (!supabaseClient) return;
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
    showSignedOut();
  } catch (error) {
    const message = `${t("Could not sign out:")} ${error.message || String(error)}`;
    if (document.getElementById("account-actions").hidden) setAuthMessage(message, "error");
    else showConnectionMessage(message, "error");
    return;
  }
}

function initializeSupabaseAuth() {
  const config = window.SHUTTLE_SUPABASE_CONFIG;
  const authForm = document.getElementById("auth-form");
  const authSubmit = document.getElementById("auth-submit");
  const authSessionActions = document.getElementById("auth-session-actions");
  const connection = config && typeof config.url === "string" && typeof config.publishableKey === "string"
    ? { url: config.url.trim(), key: config.publishableKey.trim() }
    : null;
  const hasPlaceholders = !connection ||
    !connection.url ||
    !connection.key ||
    connection.url.includes("YOUR_PROJECT_ID") ||
    connection.key.includes("YOUR_SUPABASE_PUBLISHABLE_KEY");

  showSignedOut();

  if (hasPlaceholders) {
    authForm.hidden = true;
    setAuthMessage(t("Enter your Supabase Project URL and publishable key in supabase-config.js."), "warning");
    return;
  }

  let projectUrl;
  try {
    projectUrl = new URL(connection.url);
  } catch (error) {
    authForm.hidden = true;
    setAuthMessage(t("Supabase configuration is invalid. Check supabase-config.js."), "error");
    return;
  }
  if (projectUrl.protocol !== "https:") {
    authForm.hidden = true;
    setAuthMessage(t("Supabase configuration is invalid. Check supabase-config.js."), "error");
    return;
  }
  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    authForm.hidden = true;
    setAuthMessage(t("Supabase client library did not load. Check your internet connection and reload."), "error");
    return;
  }

  try {
    supabaseClient = window.supabase.createClient(connection.url, connection.key);
  } catch (error) {
    authForm.hidden = true;
    setAuthMessage(`${t("Could not initialize Supabase:")} ${error.message || String(error)}`, "error");
    return;
  }

  supabaseClient.auth.onAuthStateChange(event => {
    if (event === "SIGNED_OUT" && currentSupabaseSession) {
      window.setTimeout(() => showSignedOut(t("Your Supabase session has ended. Please sign in again.")), 0);
    }
  });

  authForm.addEventListener("submit", async event => {
    event.preventDefault();
    authSubmit.disabled = true;
    authSubmit.setAttribute("aria-busy", "true");
    setAuthMessage("");

    try {
      const { data: authData, error } = await supabaseClient.auth.signInWithPassword({
        email: authForm.elements.email.value.trim(),
        password: authForm.elements.password.value
      });
      if (error) {
        setAuthMessage(`${t("Sign-in failed:")} ${error.message}`, "error");
        return;
      }
      if (!authData.session) {
        setAuthMessage(t("Sign-in failed:") + " No active session was returned.", "error");
        return;
      }

      authForm.reset();
      await loadCoreData(authData.session);
    } catch (error) {
      setAuthMessage(`${t("Sign-in failed:")} ${error.message || String(error)}`, "error");
    } finally {
      authSubmit.disabled = false;
      authSubmit.removeAttribute("aria-busy");
    }
  });

  document.getElementById("auth-retry").addEventListener("click", async () => {
    const { data: sessionData, error } = await supabaseClient.auth.getSession();
    if (error) {
      setAuthMessage(`${t("Could not restore the Supabase session:")} ${error.message}`, "error");
      return;
    }
    if (!sessionData.session) {
      showSignedOut(t("Your Supabase session has ended. Please sign in again."));
      return;
    }
    await loadCoreData(sessionData.session);
  });

  document.getElementById("auth-signout").addEventListener("click", signOutSupabase);
  document.getElementById("supabase-signout").addEventListener("click", signOutSupabase);

  supabaseClient.auth.getSession().then(({ data: sessionData, error }) => {
    if (error) {
      setAuthMessage(`${t("Could not restore the Supabase session:")} ${error.message}`, "error");
      return;
    }
    if (sessionData.session) {
      authForm.hidden = true;
      authSessionActions.hidden = false;
      setAuthMessage(t("Checking the Supabase connection..."), "warning");
      loadCoreData(sessionData.session);
    }
  }).catch(error => {
    setAuthMessage(`${t("Could not restore the Supabase session:")} ${error.message || String(error)}`, "error");
  });
}

function uid(prefix) {
  return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function getClass(id) { return data.classes.find(item => item.id === id); }
function getStudent(id) { return data.students.find(item => item.id === id); }
function enrolledCount(classId) { return data.students.filter(student => student.classId === classId).length; }

function endTime(time, duration) {
  if (!time) return "";
  const [hour, minute] = time.split(":").map(Number);
  const total = hour * 60 + minute + Number(duration);
  return `${String(Math.floor(total / 60) % 24).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

function todayISO() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  return new Date(now.getTime() - offset * 60000).toISOString().slice(0, 10);
}

function navigate() {
  if (!currentSupabaseSession) return;
  const route = location.hash.replace("#", "") || "overview";
  if (route !== "overview" && route !== "fees") {
    feesLoadVersion += 1;
    feesLoading = false;
  }
  document.querySelectorAll(".app-nav a").forEach(link => {
    link.classList.toggle("active", link.dataset.route === route);
  });
  const settingsButton = document.getElementById("settings-toggle");
  const settingsSelected = route === "settings";
  settingsButton.setAttribute("aria-pressed", String(settingsSelected));
  settingsButton.classList.toggle("active", settingsSelected);
  const renderers = {
    overview: renderOverview,
    students: renderStudents,
    classes: renderClasses,
    attendance: renderAttendance,
    fees: renderFees,
    settings: renderSettings
  };
  (renderers[route] || renderOverview)();
}

window.addEventListener("hashchange", navigate);

function formatBackupTime(timestamp) {
  const date = new Date(timestamp);
  if (!Number.isFinite(date.getTime())) return "";
  return new Intl.DateTimeFormat(language === "vi" ? "vi-VN" : "en-US", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(date);
}

function renderSettings() {
  const backupTime = lastBackupAt ? formatBackupTime(lastBackupAt) : "";
  app.innerHTML = `
    <section class="page-heading">
      <div><h1>${t("Settings")}</h1><p>${t("Manage application settings")}</p></div>
    </section>
    <section class="panel settings-panel">
      <h2>${t("Data backup")}</h2>
      <div class="backup-content">
        <p>${t("Create and download a JSON copy of the club data visible to your account.")}</p>
        <button type="button" data-create-backup>${t("Download backup")}</button>
        <p class="backup-time" data-backup-time${backupTime ? "" : " hidden"}>${backupTime ? `${t("Backup time")}: ${backupTime}` : ""}</p>
        <p class="backup-status" data-backup-status role="status" aria-live="polite">${t("No backup file is created until all four tables have been read and verified.")}</p>
        <p class="backup-safety">${t("Keep the downloaded JSON in a private, access-controlled location. Do not commit it to GitHub or place it in a shared folder.")}</p>
      </div>
    </section>
    <section class="panel settings-panel">
      <h2>${t("Restore safely")}</h2>
      <div class="backup-content">
        <p>${t("Do not upload this file to the app. Before restoring, keep a separate copy and ask a database administrator to verify the file, IDs, relationships, and current database state. Restore only through a reviewed, tested procedure with a fresh Supabase backup; never run destructive SQL against production without a verified recovery plan.")}</p>
      </div>
    </section>`;
}

function formatFeeAmount(amount) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0
  }).format(Number(amount));
}

function formatFeePeriod(period) {
  return new Intl.DateTimeFormat(language === "vi" ? "vi-VN" : "en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(`${period}-01T00:00:00.000Z`));
}

function renderOverview() {
  const requestVersion = ++feesLoadVersion;
  refreshFeeData(requestVersion).then(() => {
    if (requestVersion === feesLoadVersion && location.hash.replace("#", "") === "overview") {
      renderOverviewContent();
    }
  }).catch(error => {
    if (requestVersion !== feesLoadVersion || location.hash.replace("#", "") !== "overview") return;
    showConnectionMessage(`${t("Could not load fees:")} ${error.message || String(error)}`, "error");
    renderOverviewContent();
  });
  renderOverviewContent();
}

function renderOverviewContent() {
  const fullClasses = data.classes.filter(item => enrolledCount(item.id) >= item.capacity).length;
  const outstandingFees = data.fees
    .filter(fee => fee.status !== "Paid")
    .reduce((total, fee) => total + Number(fee.amount), 0);
  const feeMetric = feesLoading
    ? t("Loading...")
    : feesLoadError
      ? t("Unavailable")
      : feesLoaded
        ? formatFeeAmount(outstandingFees)
        : t("Loading...");

  const classRows = data.classes.map(item => {
    const count = enrolledCount(item.id);
    return `<tr>
      <td><strong>${escapeHtml(t(item.name))}</strong></td>
      <td>${escapeHtml(t(item.day))} ${escapeHtml(item.time)}–${escapeHtml(endTime(item.time, item.duration))}</td>
      <td>${count} / ${item.capacity}</td>
      <td><a href="#attendance">${t("Manage attendance")}</a></td>
    </tr>`;
  }).join("");

  const reminders = data.fees
    .filter(fee => fee.status !== "Paid")
    .slice()
    .sort((left, right) => left.period.localeCompare(right.period));
  const reminderRows = feesLoaded && !feesLoading && !feesLoadError ? reminders.map(fee => {
    const student = getStudent(fee.studentId);
    return `<tr>
      <td><strong>${escapeHtml(student.name)}</strong></td>
      <td>${escapeHtml(formatFeePeriod(fee.period))}</td>
      <td>${escapeHtml(formatFeeAmount(fee.amount))}</td>
      <td><span class="status ${fee.status.toLowerCase()}">${t(fee.status)}</span></td>
    </tr>`;
  }).join("") : "";
  const reminderContent = feesLoading
    ? `<p class="empty-state">${t("Loading fees from Supabase...")}</p>`
    : feesLoadError
      ? `<p class="empty-state">${escapeHtml(`${t("Could not load fees:")} ${feesLoadError}`)}</p>`
      : !data.fees.length
        ? `<p class="empty-state">${t("No fee records yet.")}</p>`
        : !reminders.length
          ? `<p class="empty-state">${t("No fee reminders. Everyone is paid.")}</p>`
          : `<div class="table-wrap"><table>
              <thead><tr><th>${t("Student")}</th><th>${t("Period")}</th><th>${t("Amount")}</th><th>${t("Status")}</th></tr></thead>
              <tbody>${reminderRows}</tbody>
            </table></div>`;

  app.innerHTML = `
    <section class="page-heading">
      <div><h1>${t("Overview")}</h1><p>${t("Quick look at the club today")}</p></div>
    </section>
    <section class="metric-grid" aria-label="${t("Club summary")}">
      <div class="metric-card"><span>${t("Students")}</span><strong>${data.students.length}</strong></div>
      <div class="metric-card"><span>${t("Classes")}</span><strong>${data.classes.length}</strong></div>
      <div class="metric-card"><span>${t("Full classes")}</span><strong>${fullClasses}</strong></div>
      <div class="metric-card"><span>${t("Outstanding fees")}</span><strong>${feeMetric}</strong></div>
    </section>
    <section class="panel">
      <h2>${t("Class schedule")}</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>${t("Class")}</th><th>${t("Schedule")}</th><th>${t("Enrolled / capacity")}</th><th>${t("Attendance")}</th></tr></thead>
        <tbody>${classRows || `<tr><td colspan="4" class="empty-state">${t("No classes yet.")}</td></tr>`}</tbody>
      </table></div>
    </section>
    <section class="panel">
      <h2>${t("Fee reminders")}</h2>
      ${reminderContent}
    </section>`;
}

function renderStudents(search = "") {
  const normalized = search.trim().toLowerCase();
  const students = data.students.filter(student =>
    student.name.toLowerCase().includes(normalized) ||
    student.level.toLowerCase().includes(normalized)
  );
  const latestFeesByStudent = new Map();
  if (feesLoaded && !feesLoading && !feesLoadError) {
    data.fees.slice().sort((left, right) => right.period.localeCompare(left.period)).forEach(fee => {
      if (!latestFeesByStudent.has(fee.studentId)) latestFeesByStudent.set(fee.studentId, fee);
    });
  }
  const rows = students.map(student => {
    const studentClass = getClass(student.classId);
    const latestFee = latestFeesByStudent.get(student.id);
    const feeStatus = !feesLoaded || feesLoading || feesLoadError
      ? `<a href="#fees">${t("Open fee records")}</a>`
      : latestFee
        ? `<span class="status ${latestFee.status.toLowerCase()}">${t(latestFee.status)}</span>`
        : `<span class="status not-marked">${t("No fee record")}</span>`;
    return `<tr>
      <td><strong>${escapeHtml(student.name)}</strong></td>
      <td>${escapeHtml(t(student.level))}</td>
      <td>${escapeHtml(studentClass ? t(studentClass.name) : t("Not enrolled"))}</td>
      <td>${feeStatus}</td>
      <td><div class="actions">
        <button type="button" class="secondary" data-edit-student="${student.id}">${t("Edit")}</button>
        <button type="button" class="contrast" data-delete-student="${student.id}">${t("Delete")}</button>
      </div></td>
    </tr>`;
  }).join("");

  app.innerHTML = `
    <section class="page-heading">
      <div><h1>${t("Students")}</h1><p>${t("Search and maintain the student list")}</p></div>
      <button type="button" data-add-student>${t("Add student")}</button>
    </section>
    <div class="toolbar">
      <label class="search">${t("Search")}
        <input id="student-search" type="search" value="${escapeHtml(search)}" placeholder="${t("Name or level")}">
      </label>
    </div>
    <section class="panel">
      <div class="table-wrap"><table>
        <thead><tr><th>${t("Student")}</th><th>${t("Level")}</th><th>${t("Enrolled class")}</th><th>${t("Fee status")}</th><th>${t("Actions")}</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="5" class="empty-state">${t("No students found.")}</td></tr>`}</tbody>
      </table></div>
    </section>`;

  document.getElementById("student-search").addEventListener("input", event => renderStudents(event.target.value));
}

function renderClasses() {
  const rows = data.classes.map(item => {
    const count = enrolledCount(item.id);
    const full = count >= item.capacity;
    return `<tr>
      <td><strong>${escapeHtml(t(item.name))}</strong></td>
      <td>${escapeHtml(t(item.coach))}</td>
      <td>${escapeHtml(t(item.day))} ${escapeHtml(item.time)}–${escapeHtml(endTime(item.time, item.duration))}</td>
      <td>
        <div>${count} / ${item.capacity}</div>
        <div class="capacity-bar ${full ? "full" : ""}"><span style="width:${Math.min(100, count / item.capacity * 100)}%"></span></div>
      </td>
      <td><div class="actions">
        <button type="button" class="secondary" data-edit-class="${item.id}">${t("Edit")}</button>
        <button type="button" class="contrast" data-delete-class="${item.id}">${t("Delete")}</button>
      </div></td>
    </tr>`;
  }).join("");

  app.innerHTML = `
    <section class="page-heading">
      <div><h1>${t("Classes")}</h1><p>${t("Weekly schedule and class capacity")}</p></div>
      <button type="button" data-add-class>${t("Add class")}</button>
    </section>
    <section class="panel">
      <div class="table-wrap"><table>
        <thead><tr><th>${t("Class")}</th><th>${t("Coach")}</th><th>${t("Schedule")}</th><th>${t("Capacity")}</th><th>${t("Actions")}</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="5" class="empty-state">${t("No classes yet.")}</td></tr>`}</tbody>
      </table></div>
    </section>`;
}

function renderAttendance(selectedClassId = "", selectedDate = todayISO()) {
  app.innerHTML = `
    <section class="page-heading">
      <div><h1>${t("Attendance")}</h1><p>${t("Mark who came to class")}</p></div>
    </section>
    <section class="panel"><p class="empty-state">${t("Loading attendance from Supabase...")}</p></section>`;

  refreshAttendanceData().then(() => {
    if (location.hash.replace("#", "") !== "attendance") return;
    if (data.attendance.length) {
      showConnectionMessage(
        t("Attendance loaded from Supabase ({count} records).").replace("{count}", String(data.attendance.length))
      );
    } else {
      showConnectionMessage(
        t("Attendance query succeeded but returned no visible records. The table may be empty or RLS may be filtering rows."),
        "warning"
      );
    }
    renderAttendanceView(selectedClassId, selectedDate);
  }).catch(error => {
    if (location.hash.replace("#", "") !== "attendance") return;
    const message = `${t("Could not load attendance:")} ${error.message || String(error)}`;
    showConnectionMessage(message, "error");
    app.innerHTML = `
      <section class="page-heading">
        <div><h1>${t("Attendance")}</h1><p>${t("Mark who came to class")}</p></div>
      </section>
      <section class="panel">
        <p class="empty-state">${escapeHtml(message)}</p>
        <div class="actions" style="justify-content:center;padding-bottom:1rem">
          <button type="button" data-retry-attendance data-class-id="${escapeHtml(selectedClassId)}" data-date="${escapeHtml(selectedDate)}">${t("Retry")}</button>
        </div>
      </section>`;
  });
}

function renderAttendanceView(selectedClassId = "", selectedDate = todayISO()) {
  if (!data.classes.some(item => item.id === selectedClassId)) {
    selectedClassId = data.classes[0]?.id || "";
  }
  const selectedClass = getClass(selectedClassId);
  const students = selectedClass
    ? data.students.filter(student => student.classId === selectedClassId)
    : [];
  const rows = students.map(student => {
    const record = data.attendance.find(item =>
      item.classId === selectedClassId &&
      item.date === selectedDate &&
      item.studentId === student.id
    );
    const status = record?.status || "Not marked";
    return `<tr>
      <td><strong>${escapeHtml(student.name)}</strong></td>
      <td><span class="status ${status === "Present" ? "present" : status === "Absent" ? "absent" : "not-marked"}">${escapeHtml(t(status))}</span></td>
      <td>
        <select aria-label="${t("Attendance status for")} ${escapeHtml(student.name)}" data-attendance-student="${escapeHtml(student.id)}">
          <option value="Not marked" ${status === "Not marked" ? "selected" : ""}>${t("Not marked")}</option>
          <option value="Present" ${status === "Present" ? "selected" : ""}>${t("Present")}</option>
          <option value="Absent" ${status === "Absent" ? "selected" : ""}>${t("Absent")}</option>
        </select>
      </td>
    </tr>`;
  }).join("");

  app.innerHTML = `
    <section class="page-heading">
      <div><h1>${t("Attendance")}</h1><p>${t("Mark who came to class")}</p></div>
    </section>
    <div class="toolbar">
      <label>${t("Class")}
        <select id="attendance-class" ${data.classes.length ? "" : "disabled"}>
          ${data.classes.map(item => `<option value="${escapeHtml(item.id)}" ${item.id === selectedClassId ? "selected" : ""}>${escapeHtml(t(item.name))}</option>`).join("")}
        </select>
      </label>
      <label>${t("Date")}
        <input id="attendance-date" type="date" value="${escapeHtml(selectedDate)}">
      </label>
    </div>
    <section class="panel">
      <div class="table-wrap"><table>
        <thead><tr><th>${t("Student")}</th><th>${t("Saved status")}</th><th>${t("Change status")}</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="3" class="empty-state">${t("No students are enrolled in this class.")}</td></tr>`}</tbody>
      </table></div>
    </section>`;

  document.getElementById("attendance-class")?.addEventListener("change", event =>
    renderAttendanceView(event.target.value, document.getElementById("attendance-date").value)
  );
  document.getElementById("attendance-date").addEventListener("change", event =>
    renderAttendanceView(document.getElementById("attendance-class").value, event.target.value)
  );
}

function renderFees() {
  const requestVersion = ++feesLoadVersion;
  app.innerHTML = `
    <section class="page-heading">
      <div><h1>${t("Fees")}</h1><p>${t("Review monthly payments")}</p></div>
    </section>
    <section class="panel"><p class="empty-state">${t("Loading fees from Supabase...")}</p></section>`;

  refreshFeeData(requestVersion).then(() => {
    if (requestVersion !== feesLoadVersion || location.hash.replace("#", "") !== "fees") return;
    showConnectionMessage(
      t("Fees loaded from Supabase ({count} records).").replace("{count}", String(data.fees.length))
    );
    renderFeesView();
  }).catch(error => {
    if (requestVersion !== feesLoadVersion || location.hash.replace("#", "") !== "fees") return;
    const message = `${t("Could not load fees:")} ${error.message || String(error)}`;
    showConnectionMessage(message, "error");
    app.innerHTML = `
      <section class="page-heading">
        <div><h1>${t("Fees")}</h1><p>${t("Review monthly payments")}</p></div>
      </section>
      <section class="panel">
        <p class="empty-state">${escapeHtml(message)}</p>
        <div class="actions" style="justify-content:center;padding-bottom:1rem">
          <button type="button" data-retry-fees>${t("Retry")}</button>
        </div>
      </section>`;
  });
}

function renderFeesView(editingFeeId = "", showForm = false) {
  const editingFee = editingFeeId ? data.fees.find(fee => fee.id === editingFeeId) : null;
  if (editingFeeId && !editingFee) {
    showConnectionMessage(t("Fee to edit no longer exists."), "error");
    renderFeesView();
    return;
  }

  const formMarkup = showForm ? `
    <section class="panel">
      <h2>${t("Fee details")}</h2>
      <form id="fee-form">
        <input type="hidden" name="id" value="${escapeHtml(editingFee?.id || "")}">
        <div class="grid">
          <label>${t("Student")}
            <select name="studentId" required ${editingFee ? "disabled" : ""}>
              <option value="">${t("Choose a student")}</option>
              ${data.students.map(student =>
                `<option value="${escapeHtml(student.id)}" ${student.id === editingFee?.studentId ? "selected" : ""}>${escapeHtml(student.name)}</option>`
              ).join("")}
            </select>
          </label>
          <label>${t("Payment month")}
            <input name="period" type="month" value="${escapeHtml(editingFee?.period || "")}" required ${editingFee ? "disabled" : ""}>
          </label>
          <label>${t("Amount")}
            <input name="amount" type="number" min="0" step="1" value="${editingFee ? escapeHtml(String(editingFee.amount)) : ""}" required>
          </label>
          <label>${t("Status")}
            <select name="status" required>
              ${["Due", "Paid", "Overdue"].map(status =>
                `<option value="${status}" ${status === (editingFee?.status || "Due") ? "selected" : ""}>${t(status)}</option>`
              ).join("")}
            </select>
          </label>
        </div>
        <div class="actions">
          <button type="submit" ${!editingFee && !data.students.length ? "disabled" : ""}>${t("Save fee")}</button>
          <button type="button" class="secondary" data-cancel-fee>${t("Cancel")}</button>
        </div>
      </form>
    </section>` : "";

  const rows = data.fees.slice()
    .sort((left, right) => right.period.localeCompare(left.period))
    .map(fee => {
      const student = getStudent(fee.studentId);
      return `<tr>
        <td><strong>${escapeHtml(student.name)}</strong></td>
        <td>${escapeHtml(formatFeePeriod(fee.period))}</td>
        <td>${escapeHtml(formatFeeAmount(fee.amount))}</td>
        <td><span class="status ${fee.status.toLowerCase()}">${t(fee.status)}</span></td>
        <td><div class="actions">
          <button type="button" class="secondary" data-edit-fee="${escapeHtml(fee.id)}">${t("Edit")}</button>
        </div></td>
      </tr>`;
    }).join("");

  app.innerHTML = `
    <section class="page-heading">
      <div><h1>${t("Fees")}</h1><p>${t("Review monthly payments")}</p></div>
      <button type="button" data-add-fee>${t("Add fee")}</button>
    </section>
    ${formMarkup}
    <section class="panel">
      <h2>${t("Fee records")}</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>${t("Student")}</th><th>${t("Period")}</th><th>${t("Amount")}</th><th>${t("Status")}</th><th>${t("Actions")}</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="5" class="empty-state">${t("No fee records yet.")}</td></tr>`}</tbody>
      </table></div>
    </section>`;
}

document.addEventListener("click", async event => {
  const backupButton = event.target.closest("[data-create-backup]");
  if (backupButton) {
    await createAndDownloadBackup(backupButton);
    return;
  }

  const retryAttendanceButton = event.target.closest("[data-retry-attendance]");
  if (retryAttendanceButton) {
    renderAttendance(retryAttendanceButton.dataset.classId, retryAttendanceButton.dataset.date);
  }

  if (event.target.closest("[data-retry-fees]")) {
    renderFees();
    return;
  }
  if (event.target.closest("[data-add-fee]")) {
    renderFeesView("", true);
    return;
  }
  const editFeeButton = event.target.closest("[data-edit-fee]");
  if (editFeeButton) {
    renderFeesView(editFeeButton.dataset.editFee, true);
    return;
  }
  if (event.target.closest("[data-cancel-fee]")) {
    renderFeesView();
    return;
  }

  const target = event.target.closest("[data-close-dialog]");
  if (target) {
    target.closest("dialog").close();
  }

  if (event.target.closest("[data-add-student]")) openStudentDialog();
  if (event.target.closest("[data-edit-student]")) openStudentDialog(event.target.closest("[data-edit-student]").dataset.editStudent);
  const deleteStudentButton = event.target.closest("[data-delete-student]");
  if (deleteStudentButton) {
    const id = deleteStudentButton.dataset.deleteStudent;
    const student = getStudent(id);
    const confirmation = t("Delete {name}? This also deletes this student's attendance and fee records.")
      .replace("{name}", student?.name || "");
    if (student && confirm(confirmation)) {
      await runCoreMutation(
        deleteStudentButton,
        "Could not delete student:",
        "Deleted successfully from Supabase.",
        () => supabaseClient.from("students").delete().eq("id", id).select("id").single(),
        () => {
          data.students = data.students.filter(item => item.id !== id);
          data.attendance = [];
        }
      );
    }
  }

  if (event.target.closest("[data-add-class]")) openClassDialog();
  if (event.target.closest("[data-edit-class]")) openClassDialog(event.target.closest("[data-edit-class]").dataset.editClass);
  const deleteClassButton = event.target.closest("[data-delete-class]");
  if (deleteClassButton) {
    const id = deleteClassButton.dataset.deleteClass;
    const classItem = getClass(id);
    const confirmation = t("Delete {name}? Students will become unassigned and attendance records for this class will be deleted.")
      .replace("{name}", classItem?.name || "");
    if (classItem && confirm(confirmation)) {
      await runCoreMutation(
        deleteClassButton,
        "Could not delete class:",
        "Deleted successfully from Supabase.",
        () => supabaseClient.from("classes").delete().eq("id", id).select("id").single(),
        () => {
          data.classes = data.classes.filter(item => item.id !== id);
          data.students = data.students.map(student =>
            student.classId === id ? { ...student, classId: null } : student
          );
          data.attendance = [];
        }
      );
    }
  }
});

async function createAndDownloadBackup(button) {
  const status = app.querySelector("[data-backup-status]");
  if (!currentSupabaseSession || !supabaseClient) {
    status.textContent = t("Please sign in again before creating a backup.");
    status.className = "backup-status error";
    return;
  }

  button.disabled = true;
  status.textContent = t("Preparing the backup...");
  status.className = "backup-status";
  try {
    const payload = await window.GoodmintonBackup.createBackup(supabaseClient);
    const fileName = window.GoodmintonBackup.getBackupFileName();
    const json = JSON.stringify(payload, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    try {
      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = fileName;
      link.hidden = true;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 60000);
    } catch (error) {
      const downloadError = new Error("The backup file could not be downloaded.");
      downloadError.backupDiagnostics = {
        tableName: "file",
        operation: "DOWNLOAD",
        code: error.name || "DOWNLOAD_FAILED",
        source: "browser",
        category: "download"
      };
      throw downloadError;
    }

    const backupDate = new Date(payload.backedUpAt);
    if (Number.isFinite(backupDate.getTime())) {
      lastBackupAt = backupDate.toISOString();
      const backupTime = app.querySelector("[data-backup-time]");
      if (backupTime) {
        backupTime.textContent = `${t("Backup time")}: ${formatBackupTime(lastBackupAt)}`;
        backupTime.hidden = false;
      }
    }

    const countSummary = window.GoodmintonBackup.TABLE_NAMES
      .map(tableName => `${tableName}: ${payload.counts[tableName]}`)
      .join(", ");
    status.textContent = `${t("Backup saved.")} ${fileName} — ${countSummary}`;
    status.className = "backup-status success";
  } catch (error) {
    const diagnostics = error && error.backupDiagnostics;
    if (isBackupDevelopmentHost()) {
      console.error("Backup failed.", diagnostics || {
        tableName: "unknown",
        operation: "PREPARE_OR_DOWNLOAD",
        code: error && error.name || "UNKNOWN",
        source: "client"
      });
    }
    status.textContent = getBackupFailureMessage(diagnostics);
    status.className = "backup-status error";
  } finally {
    button.disabled = false;
  }
}

function isBackupDevelopmentHost() {
  const hostname = location.hostname.toLowerCase();
  return hostname === "localhost" || hostname === "127.0.0.1" ||
    hostname === "::1" || hostname.endsWith(".local") ||
    /^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(hostname) ||
    /^192\.168\.\d{1,3}\.\d{1,3}$/.test(hostname) ||
    /^172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3}$/.test(hostname);
}

function getBackupFailureMessage(diagnostics) {
  if (diagnostics && diagnostics.source === "browser") {
    return t("Could not save the backup file. The JSON was not confirmed as saved.");
  }
  if (diagnostics && diagnostics.category === "permission") {
    return t("Supabase denied access to backup data. Check the signed-in account's read permissions.");
  }
  if (diagnostics && diagnostics.category === "network") {
    return t("Could not create a backup. Check your internet connection and try again.");
  }
  return t("Could not create a backup. Check your connection and account permissions, then try again.");
}

function populateClassOptions(selectedId = "") {
  const select = document.getElementById("student-class-options");
  select.innerHTML = `<option value="">${t("Select a class")}</option>` + data.classes.map(item =>
    `<option value="${item.id}" ${item.id === selectedId ? "selected" : ""}>${escapeHtml(t(item.name))}</option>`
  ).join("");
}

function openStudentDialog(id = "") {
  const student = id ? getStudent(id) : null;
  const title = document.getElementById("student-dialog-title");
  title.dataset.i18n = student ? "Edit student" : "Add student";
  title.textContent = t(title.dataset.i18n);
  const form = document.getElementById("student-form");
  form.reset();
  form.elements.id.value = student?.id || "";
  form.elements.name.value = student?.name || "";
  form.elements.level.value = student?.level || "Beginner";
  populateClassOptions(student?.classId || "");
  document.getElementById("student-dialog").showModal();
}

function openClassDialog(id = "") {
  const classItem = id ? getClass(id) : null;
  const title = document.getElementById("class-dialog-title");
  title.dataset.i18n = classItem ? "Edit class" : "Add class";
  title.textContent = t(title.dataset.i18n);
  const form = document.getElementById("class-form");
  form.reset();
  form.elements.id.value = classItem?.id || "";
  form.elements.name.value = classItem?.name || "";
  form.elements.coach.value = classItem?.coach || "";
  form.elements.day.value = classItem?.day || "Mon";
  form.elements.time.value = classItem?.time || "18:00";
  form.elements.duration.value = String(classItem?.duration || 60);
  form.elements.capacity.value = classItem?.capacity || 12;
  document.getElementById("class-dialog").showModal();
}

document.getElementById("student-form").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.elements.classId.value) {
    alert(t("Please choose a class."));
    return;
  }
  const record = {
    id: form.elements.id.value || uid("s"),
    name: form.elements.name.value.trim(),
    level: form.elements.level.value,
    classId: form.elements.classId.value
  };
  if (!record.name) return;
  const editing = Boolean(form.elements.id.value);
  const button = form.querySelector('button[type="submit"]');
  const saved = await runCoreMutation(
    button,
    "Could not save student:",
    "Saved successfully in Supabase.",
    () => editing
      ? supabaseClient.from("students").update(record).eq("id", record.id).select("*").single()
      : supabaseClient.from("students").insert(record).select("*").single(),
    result => upsertLoadedRecord("students", result)
  );
  if (saved) document.getElementById("student-dialog").close();
});

document.getElementById("class-form").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const record = {
    id: form.elements.id.value || uid("c"),
    name: form.elements.name.value.trim(),
    coach: form.elements.coach.value.trim(),
    day: form.elements.day.value,
    time: form.elements.time.value,
    duration: Number(form.elements.duration.value),
    capacity: Number(form.elements.capacity.value)
  };
  if (!record.name || !record.coach || record.capacity < 1) return;
  const editing = Boolean(form.elements.id.value);
  const button = form.querySelector('button[type="submit"]');
  const saved = await runCoreMutation(
    button,
    "Could not save class:",
    "Saved successfully in Supabase.",
    () => editing
      ? supabaseClient.from("classes").update(record).eq("id", record.id).select("*").single()
      : supabaseClient.from("classes").insert(record).select("*").single(),
    result => upsertLoadedRecord("classes", result)
  );
  if (saved) document.getElementById("class-dialog").close();
});

document.addEventListener("submit", async event => {
  const form = event.target;
  if (!form.matches("#fee-form")) return;
  event.preventDefault();

  const feeId = form.elements.id.value;
  const existingFee = feeId ? data.fees.find(fee => fee.id === feeId) : null;
  if (feeId && !existingFee) {
    showConnectionMessage(t("Fee to edit no longer exists."), "error");
    renderFees();
    return;
  }

  const studentId = existingFee ? existingFee.studentId : form.elements.studentId.value;
  const period = existingFee ? existingFee.period : form.elements.period.value;
  const amount = Number(form.elements.amount.value);
  const status = form.elements.status.value;

  if (!data.students.some(student => student.id === studentId)) {
    showConnectionMessage(t("Please choose a student."), "error");
    return;
  }
  if (!isValidFeePeriod(period)) {
    showConnectionMessage(t("Fee period must use YYYY-MM format."), "error");
    return;
  }
  if (!Number.isFinite(amount) || amount < 0) {
    showConnectionMessage(t("Fee amount must be a non-negative number."), "error");
    return;
  }
  if (status !== "Due" && status !== "Paid" && status !== "Overdue") {
    showConnectionMessage(t("Fee status must be Due, Paid, or Overdue."), "error");
    return;
  }

  const duplicate = data.fees.find(fee =>
    fee.id !== feeId && fee.studentId === studentId && fee.period === period
  );
  if (duplicate) {
    showConnectionMessage(t("A fee already exists for this student and period."), "error");
    return;
  }

  const feeRecord = existingFee
    ? { amount, status }
    : { id: uid("f"), studentId, period, amount, status };
  const button = form.querySelector('button[type="submit"]');
  await runCoreMutation(
    button,
    "Could not save fee:",
    existingFee ? "Fee updated successfully in Supabase." : "Fee saved successfully in Supabase.",
    async () => {
      if (!existingFee) {
        const { data: existingRows, error } = await supabaseClient
          .from("fees")
          .select("id")
          .eq("studentId", studentId)
          .eq("period", period);
        if (error) throw error;
        if (!Array.isArray(existingRows)) throw new Error("fees: Supabase returned an unexpected response.");
        if (existingRows.length) throw new Error(t("A fee already exists for this student and period."));
        return supabaseClient.from("fees").insert(feeRecord).select("*").single();
      }
      return supabaseClient.from("fees")
        .update(feeRecord)
        .eq("id", feeId)
        .select("*")
        .single();
    },
    result => upsertLoadedRecord("fees", result),
    refreshFeeData,
    () => {
      const route = location.hash.replace("#", "");
      if (route === "fees") renderFeesView();
      else if (route === "overview") renderOverviewContent();
    }
  );
});

document.addEventListener("change", async event => {
  const select = event.target;
  if (!select.matches("[data-attendance-student]")) return;

  const classId = document.getElementById("attendance-class").value;
  const date = document.getElementById("attendance-date").value;
  const studentId = select.dataset.attendanceStudent;
  const requestedStatus = select.value;
  const existing = data.attendance.find(item =>
    item.classId === classId && item.date === date && item.studentId === studentId
  );
  const currentStatus = existing?.status || "Not marked";

  if (requestedStatus === currentStatus) return;
  select.value = currentStatus;
  if (requestedStatus === "Not marked" && !existing) {
    renderAttendanceView(classId, date);
    return;
  }

  const removeMark = requestedStatus === "Not marked";
  const record = existing
    ? { ...existing, status: requestedStatus }
    : { id: uid("a"), classId, date, studentId, status: requestedStatus };
  const saved = await runCoreMutation(
    select,
    removeMark ? "Could not remove attendance:" : "Could not save attendance:",
    removeMark ? "Attendance mark removed from Supabase." : "Attendance saved in Supabase.",
    () => removeMark
      ? supabaseClient.from("attendance").delete().eq("id", existing.id).select("id").single()
      : existing
        ? supabaseClient.from("attendance").update({ status: requestedStatus }).eq("id", existing.id).select("*").single()
        : supabaseClient.from("attendance").insert(record).select("*").single(),
    result => {
      if (removeMark) data.attendance = data.attendance.filter(item => item.id !== result.id);
      else upsertLoadedRecord("attendance", result);
    },
    refreshAttendanceData,
    () => renderAttendanceView(classId, date)
  );

  if (!saved) renderAttendanceView(classId, date);
});

document.getElementById("language-toggle").addEventListener("click", () => {
  language = language === "en" ? "vi" : "en";
  applyTranslations();
  try {
    localStorage.setItem(LANGUAGE_KEY, language);
  } catch (error) {
    console.warn("Could not save the language preference.", error);
    alert(t("Could not save your language choice."));
  }
  navigate();
});

document.getElementById("settings-toggle").addEventListener("click", () => {
  if (!currentSupabaseSession) return;
  location.hash = "#settings";
});

applyTranslations();
navigate();
initializeSupabaseAuth();
