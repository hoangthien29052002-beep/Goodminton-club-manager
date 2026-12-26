const LANGUAGE_KEY = "shuttle-club-language";
const STUDENT_COLUMNS = "id,name,phone,classId,learningStatus";
const classScheduleUtils = window.GoodmintonClassSchedules;
const calendarUtils = window.GoodmintonCalendar;
const calendarDataUtils = window.GoodmintonCalendarData;
const dataUtils = window.GoodmintonData;
const attendanceUtils = window.GoodmintonAttendance;
const feeUtils = window.GoodmintonFees;
const expenseUtils = window.GoodmintonExpenses;

const vietnameseText = {
  "Shuttle Club": "Goodminton",
  "Class manager": "Quản lý lớp học",
  "Personal sports management": "Quản lý thể thao cá nhân",
  "Dashboard": "Tổng quan",
  "Attendance": "Điểm danh",
  "Club management": "Quản lý câu lạc bộ",
  "Mobile navigation": "Điều hướng trên di động",
  "More": "Thêm",
  "More sections": "Các mục khác",
  "Workspace": "Không gian làm việc",
  "Collapse sidebar": "Thu gọn thanh bên",
  "Expand sidebar": "Mở rộng thanh bên",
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
  "Sign-in is unavailable because the app has not finished initializing. Reload the page and try again.": "Chưa thể đăng nhập vì ứng dụng chưa khởi tạo xong. Hãy tải lại trang rồi thử lại.",
  "Could not initialize Supabase:": "Không khởi tạo được Supabase:",
  "Could not restore the Supabase session:": "Không khôi phục được phiên Supabase:",
  "Checking the Supabase connection...": "Đang kiểm tra kết nối Supabase...",
  "Sign-in failed:": "Đăng nhập thất bại:",
  "Could not load students and classes:": "Không thể tải dữ liệu học viên và lớp học:",
  "Could not load students, classes, and class schedules:": "Không thể tải dữ liệu học viên, lớp học và lịch học:",
  "Could not refresh data:": "Không thể tải lại dữ liệu:",
  "Manage absences": "Quản lý nghỉ học",
  "Loading fees from Supabase...": "Đang tải học phí từ Supabase...",
  "Could not load fees:": "Không thể tải học phí:",
  "Could not save fee:": "Không thể lưu học phí:",
  "Could not save fees:": "Không thể lưu học phí:",
  "Fee was not updated; it may already be Paid.": "Không cập nhật được khoản này; có thể đã được thanh toán.",
  "Supabase returned an invalid fee response.": "Supabase trả về kết quả học phí không hợp lệ.",
  "Fee saved successfully in Supabase.": "Đã lưu khoản học phí vào Supabase.",
  "Fee updated successfully in Supabase.": "Đã cập nhật khoản học phí vào Supabase.",
  "Fee details": "Thông tin học phí",
  "Manual fee entry": "Nhập học phí thủ công",
  "Calculate this month's fees": "Tính học phí tháng này",
  "A new fee period is ready. Calculation starts only when you choose the button.": "Đã đến kỳ học phí mới. Chỉ bắt đầu tính khi bạn nhấn nút.",
  "A new fee period is available. Calculate it when you are ready.": "Đã đến kỳ học phí mới. Hãy tính khi bạn sẵn sàng.",
  "Calculate fees": "Tính học phí",
  "Fee calculation": "Tính học phí",
  "Calculation period": "Tháng tính học phí",
  "Calculation scope": "Phạm vi tính",
  "Whole class": "Cả lớp",
  "One student": "Một học viên",
  "Suggested rates from {period}.": "Mức thu tham khảo từ {period}.",
  "No prior Automatic fee exists for this class before the selected period. Enter a rate manually.": "Không có học phí tự động nào trước kỳ đã chọn. Vui lòng nhập mức thu.",
  "Automatic rates from {period} differ between students. Enter a suitable rate manually.": "Mức thu tự động từ {period} khác nhau giữa các học viên. Vui lòng nhập mức phù hợp.",
  "Automatic rates from {period} are incomplete. Enter rates manually.": "Mức thu tự động từ {period} chưa đầy đủ. Vui lòng nhập mức thu.",
  "Choose a student": "Chọn học viên",
  "Preview fees": "Tính thử",
  "Confirm save": "Xác nhận lưu",
  "Fee preview": "Xem trước học phí",
  "Fee calculation results": "Kết quả tính học phí",
  "Fee status": "Trạng thái học phí",
  "This fee is already paid and will not be changed.": "Khoản này đã thanh toán và sẽ không bị thay đổi.",
  "Not applied in Manual": "Không trừ ở chế độ thủ công",
  "Not calculated in Manual": "Không tính ở chế độ thủ công",
  "Enter final amount": "Nhập số tiền cuối cùng",
  "Amount due (VND)": "Số tiền cần thu (VNĐ)",
  "This amount is used for each student. You can adjust individual amounts in the preview.": "Mức này áp dụng cho từng học viên; bạn có thể chỉnh riêng từng người trong bản xem trước.",
  "Manual fee amount is required.": "Vui lòng nhập số tiền học phí thủ công.",
  "Manual fee amount must be a non-negative whole number of VND.": "Số tiền học phí thủ công phải là số nguyên VND không âm.",
  "Enter a manual amount for every Manual row before saving.": "Nhập số tiền cho tất cả dòng thủ công trước khi lưu.",
  "Confirm replacing existing unpaid fees?": "Xác nhận thay thế các khoản chưa thanh toán hiện có?",
  "Unsettled carried credits require confirmation before they can be reset. Continue?": "Cần xác nhận số dư hoàn chưa chuyển tiếp trước khi đặt lại. Tiếp tục?",
  "Saving fee records...": "Đang lưu học phí...",
  "Saved {saved}; failed {failed}; unchanged Paid {paid}.": "Đã lưu {saved}; lỗi {failed}; giữ nguyên đã đóng {paid}.",
  "Some fee records failed to save. Review each result before retrying.": "Một số khoản không lưu được. Hãy xem kết quả từng học viên trước khi thử lại.",
  "All eligible fee records were saved. Paid records were left unchanged.": "Đã lưu các khoản đủ điều kiện. Các khoản đã đóng được giữ nguyên.",
  "Fee data saved, but the latest list could not be refreshed:": "Đã lưu học phí nhưng không thể tải lại danh sách:",
  "Fee data changed since preview. Calculate again before saving.": "Dữ liệu học phí đã thay đổi kể từ lúc tính thử. Vui lòng tính thử lại trước khi lưu.",
  "Could not verify fee data before saving:": "Không thể kiểm tra dữ liệu học phí trước khi lưu:",
  "Save results": "Kết quả lưu",
  "Already saved; will not be retried.": "Đã lưu; sẽ không tự động lưu lại.",
  "All time": "Tất cả thời gian",
  "Total to collect": "Tổng phải thu",
  "Collected": "Đã thu",
  "Uncollected": "Chưa thu",
  "Fee totals": "Thống kê học phí",
  "Confirm received": "Xác nhận đã đóng",
  "Confirm this fee has been paid?": "Xác nhận khoản học phí này đã được đóng?",
  "Payment marked as Paid.": "Đã xác nhận đóng học phí.",
  "Could not confirm payment:": "Không thể xác nhận thanh toán:",
  "Fee record no longer exists.": "Khoản học phí không còn tồn tại.",
  "Fee status could not be updated; it may already be Paid.": "Không cập nhật được trạng thái; khoản này có thể đã đóng.",
  "Edit fee": "Sửa học phí",
  "Delete fee": "Xóa học phí",
  "Save changes": "Lưu thay đổi",
  "Cancel": "Hủy",
  "Fee amount": "Số tiền học phí",
  "Payment status": "Trạng thái thanh toán",
  "Confirm editing a Paid fee?": "Xác nhận sửa khoản học phí đã thanh toán?",
  "Confirm deleting a Paid fee?": "Xác nhận xóa khoản học phí đã thanh toán?",
  "Delete fee for {student}, period {period}, amount {amount}?": "Xóa học phí của {student}, kỳ {period}, số tiền {amount}?",
  "Fee data changed. Reload the fee and try again.": "Dữ liệu học phí đã thay đổi. Hãy tải lại khoản học phí rồi thử lại.",
  "Fee amount must be a non-negative whole number of VND.": "Số tiền học phí phải là số nguyên VND không âm.",
  "Fee amount is required.": "Vui lòng nhập số tiền học phí.",
  "Could not update fee:": "Không thể sửa học phí:",
  "Fee updated.": "Đã cập nhật học phí.",
  "Could not delete fee:": "Không thể xóa học phí:",
  "Fee deleted.": "Đã xóa học phí.",
  "This Automatic fee affects a later fee period or credit settlement. It cannot be changed or deleted safely.": "Khoản tự động này ảnh hưởng kỳ sau hoặc khoản hoàn đã quyết toán. Không thể sửa hoặc xóa an toàn.",
  "A later fee exists for this student; changing this Automatic fee could affect its carried credit.": "Đã có học phí ở kỳ sau của học viên này; sửa khoản tự động có thể ảnh hưởng số dư chuyển kỳ.",
  "A later Automatic fee could depend on this fee period's credit history.": "Học phí tự động ở kỳ sau có thể phụ thuộc lịch sử khoản hoàn của kỳ này.",
  "This Automatic fee has an unsettled carried credit.": "Khoản tự động này còn số dư hoàn chưa quyết toán.",
  "This fee period has a recorded credit settlement.": "Kỳ học phí này đã có ghi nhận quyết toán khoản hoàn.",
  "Complete fee and credit-settlement records are required.": "Cần tải đầy đủ học phí và dữ liệu quyết toán khoản hoàn.",
  "Fee was not updated; it may have changed or been deleted.": "Không cập nhật được học phí; dữ liệu có thể đã thay đổi hoặc bị xóa.",
  "Fee was not deleted; it may have changed or already been deleted.": "Không xóa được học phí; dữ liệu có thể đã thay đổi hoặc đã bị xóa.",
  "Saving": "Đang lưu",
  "Saved": "Đã lưu",
  "Failed": "Thất bại",
  "Skipped - Paid": "Bỏ qua - Đã đóng",
  "No fee preview is ready to save.": "Chưa có kết quả tính thử để lưu.",
  "Automatic": "Tự động",
  "Manual": "Thủ công",
  "Monthly fixed": "Cố định theo tháng",
  "Per session": "Theo buổi",
  "Mode": "Chế độ",
  "Refund this month": "Hoàn tháng này",
  "Amount due": "Tổng cần thu",
  "Filter fee records": "Lọc khoản học phí",
  "Unpaid": "Chưa đóng",
  "Choose a class": "Chọn lớp",
  "Please choose a class.": "Vui lòng chọn lớp.",
  "No class recorded": "Chưa có lớp",
  "View details": "Xem chi tiết",
  "Fee details for {student}": "Chi tiết học phí của {student}",
  "Calculation mode": "Hình thức tính",
  "Manual entry": "Nhập thủ công",
  "Automatic calculation": "Tính tự động",
  "Automatic fee calculation": "Tính học phí tự động",
  "Fee type": "Loại học phí",
  "manual": "Nhập thủ công",
  "automatic": "Tự động",
  "monthly_fixed": "Cố định theo tháng",
  "per_session": "Theo buổi",
  "package": "Theo gói",
  "Select fee type": "Chọn hình thức học phí",
  "Monthly fee": "Học phí tháng",
  "This estimate uses the class's current weekly schedule; schedule changes during the selected month are not historically tracked.": "Ước tính dùng lịch lặp hiện tại của lớp; hệ thống chưa lưu lịch sử thay đổi lịch trong tháng được chọn.",
  "Calculate preview": "Tính thử",
  "Final amount": "Số tiền cuối cùng",
  "Calculation preview": "Kết quả tính thử",
  "Absence days": "Số ngày nghỉ hợp lệ",
  "Credit brought forward": "Số dư chuyển từ kỳ trước",
  "Prior carried credits are not applied in this preview:": "Khoản hoàn chuyển kỳ trước chưa được áp dụng trong bản xem trước:",
  "Refund generated": "Tiền hoàn phát sinh trong kỳ",
  "Calculated amount due": "Số tiền cần thu theo tính toán",
  "Could not calculate automatic fee:": "Không thể tính học phí tự động:",
  "Could not verify prior credit balance:": "Không thể xác minh số dư kỳ trước:",
  "The selected student is not enrolled in this class.": "Học viên được chọn không thuộc lớp này.",
  "A fee already exists for this student and period. Edit that record and confirm automatic conversion first.": "Học viên đã có khoản phí trong kỳ này. Hãy mở khoản đó và xác nhận chuyển sang tính tự động trước.",
  "This existing December 2026 fee must be confirmed before conversion to automatic mode. The preview will not change saved data.": "Cần xác nhận trước khi chuyển khoản học phí 2026-12 hiện có sang chế độ tự động. Bản xem trước không thay đổi dữ liệu đã lưu.",
  "The existing December 2026 fee will not be overwritten unless you confirm.": "Khoản học phí 2026-12 hiện có sẽ không bị ghi đè nếu chưa xác nhận.",
  "This fee has already been paid. Automatic saving is not available.": "Khoản này đã được thanh toán; không thể lưu lại bằng chế độ tự động.",
  "A later paid fee may be affected. Automatic recalculation cannot change paid or later periods.": "Có thể ảnh hưởng đến khoản đã đóng ở kỳ sau. Tính lại tự động không được thay đổi khoản đã đóng hoặc các kỳ sau.",
  "Later unpaid fee periods need to be reviewed after changing this period.": "Cần rà soát các kỳ chưa đóng phía sau nếu thay đổi kỳ này.",
  "Scheduled sessions": "Số buổi có lịch",
  "Coach rate": "Tiền công/buổi",
  "Court rate": "Tiền sân/buổi",
  "Base fee": "Học phí gốc",
  "Credit applied": "Khoản hoàn được áp dụng",
  "Credit carried forward": "Khoản hoàn chuyển kỳ sau",
  "Total due": "Tổng tiền cần thu",
  "Calculation details": "Chi tiết tính toán",
  "This fee has already been paid. Are you sure you want to change the amount?": "Khoản học phí này đã được thanh toán. Bạn có chắc muốn thay đổi số tiền không?",
  "No fee records match these filters.": "Không có khoản học phí phù hợp với bộ lọc.",
  "Add fee": "Thêm học phí",
  "Save fee": "Lưu học phí",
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
  "Fee status must be Due, Paid, or Overdue.": "Trạng thái học phí phải là Chưa đóng, Đã đóng hoặc Quá hạn.",
  "Fee record {id} has an invalid studentId.": "Khoản học phí {id} có studentId không hợp lệ.",
  "Fee record has an invalid ID.": "Khoản học phí có mã không hợp lệ.",
  "Fee record {id} references a student that does not exist ({studentId}).": "Khoản học phí {id} tham chiếu học viên không tồn tại ({studentId}).",
  "Fee record {id} has an invalid period ({period}). Expected YYYY-MM.": "Khoản học phí {id} có kỳ thu không hợp lệ ({period}). Định dạng cần là YYYY-MM.",
  "Fee record {id} has an invalid amount ({amount}).": "Khoản học phí {id} có số tiền không hợp lệ ({amount}).",
  "Fee record {id} has an unsupported status ({status}).": "Khoản học phí {id} có trạng thái không được hỗ trợ ({status}).",
  "Duplicate fees exist for student {studentId}, period {period}.": "Có khoản học phí trùng cho học viên {studentId}, kỳ thu {period}.",
  "Loading absences from Supabase...": "Đang tải dữ liệu nghỉ học từ Supabase...",
  "Could not load absences:": "Không thể tải dữ liệu nghỉ học:",
  "Absence summary": "Tổng hợp nghỉ học",
  "Monthly absence summary": "Tổng hợp nghỉ học theo tháng",
  "Back to absences": "Quay lại Nghỉ học",
  "Loading absence summary...": "Đang tải tổng hợp nghỉ học...",
  "Could not load absence summary:": "Không thể tải tổng hợp nghỉ học:",
  "Month": "Tháng",
  "Year": "Năm",
  "Students with absences": "Học viên có nghỉ",
  "Total absence days": "Tổng lượt nghỉ",
  "Day absent": "ngày nghỉ",
  "Days absent": "ngày nghỉ",
  "Absence dates": "Ngày nghỉ",
  "No absences recorded for this month.": "Không có học viên nghỉ trong tháng này.",
  "Enter a valid year between 1 and 9999.": "Vui lòng nhập năm hợp lệ từ 1 đến 9999.",
  "A valid month and year are required.": "Vui lòng chọn tháng và năm hợp lệ.",
  "Supabase returned an unexpected absence report response.": "Supabase trả về dữ liệu tổng hợp nghỉ học không đúng định dạng.",
  "Supabase did not return an exact absence count.": "Supabase không trả về tổng số bản ghi nghỉ học chính xác.",
  "The absence count changed while the report was being read.": "Số bản ghi nghỉ học đã thay đổi trong khi tải báo cáo.",
  "Supabase returned more absences than its exact count.": "Supabase trả về nhiều bản ghi nghỉ học hơn tổng số đã xác nhận.",
  "Supabase returned an incomplete absence report page.": "Supabase trả về một trang dữ liệu tổng hợp nghỉ học chưa đầy đủ.",
  "The absence report does not match the exact row count.": "Dữ liệu tổng hợp nghỉ học không khớp tổng số bản ghi.",
  "Absence records, students, and classes must be arrays.": "Dữ liệu nghỉ học, học viên và lớp học không đúng định dạng.",
  "Supabase returned an invalid absence record.": "Supabase trả về một bản ghi nghỉ học không hợp lệ.",
  "A valid absence date is required.": "Ngày nghỉ học không hợp lệ.",
  "Could not save absence:": "Không thể ghi nhận nghỉ:",
  "Could not cancel absence:": "Không thể hủy ghi nhận nghỉ:",
  "Absence saved in Supabase.": "Đã ghi nhận nghỉ trên Supabase.",
  "Absence record removed from Supabase.": "Đã hủy ghi nhận nghỉ trên Supabase.",
  "An attendance record already exists for this student, class, and date.": "Đã có dữ liệu điểm danh cho học viên, lớp và ngày này. Hãy tải lại trang trước khi thử lại.",
  "Only absence records can be created here.": "Chỉ có thể tạo bản ghi nghỉ học tại đây.",
  "Supabase did not confirm the saved absence record.": "Supabase chưa xác nhận bản ghi nghỉ học đã lưu.",
  "The absence record was not found or has changed.": "Không tìm thấy bản ghi nghỉ học hoặc bản ghi đã thay đổi.",
  "Could not save absence because the class is not scheduled on this date.": "Không thể ghi nhận nghỉ vì lớp không có lịch học vào ngày này.",
  "The class is not scheduled on this date. Saved absence history remains available.": "Lớp không có lịch học vào ngày này. Lịch sử nghỉ đã lưu vẫn được hiển thị.",
  "No classes on selected date.": "Không có lớp học vào ngày đã chọn.",
  "No absence recorded": "Chưa ghi nhận nghỉ",
  "Record absence": "Ghi nhận nghỉ",
  "Cancel record": "Hủy ghi nhận",
  "Existing attendance record preserved": "Giữ nguyên dữ liệu điểm danh cũ",
  "Only scheduled class days can be marked absent.": "Chỉ có thể ghi nhận nghỉ vào ngày có lịch học của lớp.",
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
  "No matching students found.": "Không tìm thấy học viên phù hợp",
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
  "Absence": "Nghỉ học",
  "Fees": "Học phí",
  "Income and expenses": "Thu chi",
  "Expense management": "Quản lý thu chi",
  "Month": "Tháng",
  "Income": "Thu",
  "Expenses": "Chi phí",
  "Total fees collected": "Tổng học phí đã thu",
  "Total recorded expenses": "Tổng chi phí đã ghi nhận",
  "Difference (income - recorded expenses)": "Chênh lệch thu chi",
  "No expenses recorded": "Chưa ghi nhận chi phí",
  "Difference reflects recorded expenses only; it is not actual profit.": "Chênh lệch chỉ tính từ các khoản chi đã ghi nhận, không khẳng định lợi nhuận thực tế.",
  "Expense type": "Loại chi phí",
  "Court": "Tiền sân",
  "Shuttlecocks": "Tiền cầu",
  "Equipment": "Dụng cụ",
  "Other": "Khác",
  "Note": "Ghi chú",
  "Optional note": "Ghi chú không bắt buộc",
  "Add expense": "Thêm chi phí",
  "Save expense": "Lưu chi phí",
  "Edit expense": "Sửa chi phí",
  "Delete expense": "Xóa chi phí",
  "Cancel edit": "Hủy sửa",
  "No expenses this month.": "Tháng này chưa có chi phí.",
  "Loading expenses...": "Đang tải thu chi...",
  "Could not load expenses:": "Không thể tải chi phí:",
  "Could not save expense:": "Không thể lưu chi phí:",
  "Could not delete expense:": "Không thể xóa chi phí:",
  "Expense saved.": "Đã lưu chi phí.",
  "Expense updated.": "Đã cập nhật chi phí.",
  "Expense deleted.": "Đã xóa chi phí.",
  "Delete this expense?": "Xóa khoản chi phí này?",
  "Expense amount is required.": "Vui lòng nhập số tiền chi phí.",
  "Expense amount must be a non-negative whole number of VND.": "Số tiền chi phí phải là số nguyên VND không âm.",
  "A valid expense category is required.": "Vui lòng chọn loại chi phí hợp lệ.",
  "Settings": "Cài đặt",
  "Settings menu": "Menu cài đặt",
  "Back to Overview": "Quay lại Tổng quan",
  "My Calendar": "Lịch của tôi",
  "Weekly class schedule": "Lịch học trong tuần",
  "Previous week": "Tuần trước",
  "Next week": "Tuần sau",
  "Today": "Hôm nay",
  "No class scheduled on this day.": "Ngày này không có lớp học.",
  "Busy and free time": "Thời gian bận và rảnh",
  "Calendar controls": "Điều khiển lịch",
  "Week": "Tuần",
  "Day": "Ngày",
  "Previous day": "Ngày trước",
  "Next day": "Ngày sau",
  "Date": "Ngày",
  "Show free time": "Hiển thị thời gian rảnh",
  "Free": "Rảnh",
  "Add schedule": "Thêm lịch",
  "+ Add schedule": "+ Thêm lịch",
  "Quick work schedule": "Lịch đi làm nhanh",
  "Loading calendar...": "Đang tải lịch...",
  "Could not load calendar:": "Không thể tải lịch:",
  "Supabase returned an unexpected calendar response.": "Supabase trả về dữ liệu lịch không đúng định dạng.",
  "Schedule details": "Chi tiết lịch",
  "Schedule saved.": "Đã lưu lịch.",
  "Could not save schedule:": "Không thể lưu lịch:",
  "Could not cancel this day:": "Không thể hủy ngày này:",
  "Could not restore exception:": "Không thể hoàn tác ngoại lệ:",
  "Could not delete schedule:": "Không thể xóa lịch:",
  "Cancelled": "Đã hủy",
  "Leave": "Nghỉ phép",
  "Leave or holiday": "Nghỉ phép hoặc lễ",
  "Cancelled for this day": "Đã hủy riêng ngày này",
  "Undo cancellation": "Hoàn tác hủy",
  "Undo exception": "Hoàn tác ngoại lệ",
  "Cancel only this day": "Hủy riêng ngày này",
  "Delete entire series": "Xóa toàn bộ chuỗi",
  "Choose edit scope": "Chọn phạm vi chỉnh sửa",
  "This is a repeating schedule. Choose which occurrences to change.": "Đây là lịch lặp lại. Hãy chọn các ngày cần thay đổi.",
  "Only this day": "Chỉ ngày này",
  "This day and future days": "Ngày này và các ngày sau",
  "Stop repeating from this day": "Dừng lặp từ ngày này",
  "Entire series": "Toàn bộ chuỗi",
  "Edit the entire series? Existing exceptions will be checked before saving.": "Chỉnh sửa toàn bộ chuỗi? Các ngoại lệ hiện có sẽ được kiểm tra trước khi lưu.",
  "Delete the entire repeating series? Other schedules will not be affected.": "Xóa toàn bộ chuỗi lặp? Các lịch khác không bị ảnh hưởng.",
  "Cancelled this day only.": "Đã hủy riêng ngày này.",
  "Stop from the first day? This deletes the entire series and its exceptions.": "Dừng từ ngày đầu tiên? Thao tác này xóa toàn bộ chuỗi và các ngoại lệ.",
  "Stop repeating from this day? Future exceptions will be deleted permanently.": "Dừng lặp từ ngày này? Các ngoại lệ tương lai sẽ bị xóa vĩnh viễn.",
  "Stop repeating from this day? Earlier occurrences will be kept.": "Dừng lặp từ ngày này? Các lần xuất hiện trước đó sẽ được giữ lại.",
  "Repeating schedule stopped.": "Đã dừng lịch lặp.",
  "Could not stop repeating schedule:": "Không thể dừng lịch lặp:",
  "Exception restored.": "Đã hoàn tác ngoại lệ.",
  "Schedule deleted.": "Đã xóa lịch.",
  "The schedule series no longer exists.": "Chuỗi lịch không còn tồn tại.",
  "End time must be later than start time.": "Giờ kết thúc phải sau giờ bắt đầu.",
  "Title": "Tiêu đề",
  "Start date": "Ngày bắt đầu",
  "Start time": "Giờ bắt đầu",
  "End time": "Giờ kết thúc",
  "Type": "Loại",
  "Work": "Đi làm",
  "Personal": "Cá nhân",
  "Note": "Ghi chú",
  "Repeat": "Lặp lại",
  "Repeat rule": "Quy tắc lặp",
  "Does not repeat": "Không lặp",
  "Weekly": "Hằng tuần",
  "Repeat end": "Kết thúc lặp",
  "No end date": "Không có ngày kết thúc",
  "On a specific date": "Đến ngày cụ thể",
  "Repeat end date": "Ngày kết thúc chuỗi",
  "Mark as leave or holiday": "Đánh dấu nghỉ phép hoặc nghỉ lễ",
  "Save schedule": "Lưu lịch",
  "Edit schedule": "Chỉnh sửa lịch",
  "Free time is shown only from schedules entered in this app. It does not prove that every personal commitment has been added.": "Thời gian rảnh chỉ được tính từ lịch đã nhập trong ứng dụng này. Không thể chắc chắn mọi việc cá nhân đã được nhập.",
  "Data backup": "Sao lưu dữ liệu",
  "Saving changes...": "Đang lưu thay đổi...",
  "Nothing was changed. The schedule may have been deleted or you do not have permission.": "Không có gì thay đổi. Lịch có thể đã bị xóa hoặc bạn không có quyền.",
  "Delete this schedule? Other schedules will not be affected.": "Xóa lịch này? Các lịch khác không bị ảnh hưởng.",
  "Changed or cancelled days that will be removed:": "Số ngày đã sửa hoặc hủy sẽ bị xóa:",
  "Create and download a JSON copy of the club data visible to your account.": "Tạo và tải tệp JSON chứa dữ liệu câu lạc bộ mà tài khoản của bạn được phép xem.",
  "Backup time": "Thời gian sao lưu",
  "No backup time is available in this session.": "Chưa có thời gian sao lưu trong phiên này.",
  "Keep the downloaded JSON in a private, access-controlled location. Do not commit it to GitHub or place it in a shared folder.": "Hãy lưu tệp JSON đã tải ở nơi riêng tư, có kiểm soát truy cập. Không commit lên GitHub hoặc lưu trong thư mục chia sẻ.",
  "Create a manual backup of all club data": "Tạo bản sao lưu thủ công toàn bộ dữ liệu câu lạc bộ",
  "Download backup": "Tải tệp sao lưu",
  "The backup contains all rows visible to your signed-in account under Supabase RLS. It is not stored in this app or sent to another service.": "Bản sao lưu gồm các bản ghi mà tài khoản đã đăng nhập được phép xem theo RLS của Supabase. Ứng dụng không lưu bản sao và không gửi dữ liệu đến dịch vụ khác.",
  "A backup file will include the five tables, exact row counts, backup time, and format version.": "Tệp sao lưu gồm năm bảng, số bản ghi chính xác, thời gian sao lưu và phiên bản định dạng.",
  "Preparing the backup...": "Đang tạo bản sao lưu...",
  "Backup saved.": "Đã tạo tệp sao lưu.",
  "Could not create a backup. Check your internet connection and try again.": "Không thể tạo bản sao lưu. Hãy kiểm tra kết nối Internet rồi thử lại.",
  "Could not create a backup. Check your connection and account permissions, then try again.": "Không thể tạo bản sao lưu. Hãy kiểm tra kết nối và quyền của tài khoản rồi thử lại.",
  "Supabase denied access to backup data. Check the signed-in account's read permissions.": "Supabase từ chối quyền đọc dữ liệu sao lưu. Hãy kiểm tra quyền đọc của tài khoản đang đăng nhập.",
  "The backup could not be created because a class schedule has no matching class. Check the class data and try again.": "Không thể tạo bản sao lưu vì có lịch học không liên kết với lớp nào. Hãy kiểm tra dữ liệu lớp học rồi thử lại.",
  "Could not save the backup file. The JSON was not confirmed as saved.": "Không thể lưu tệp sao lưu. Chưa xác nhận tệp JSON đã được lưu.",
  "Please sign in again before creating a backup.": "Vui lòng đăng nhập lại trước khi sao lưu.",
  "No backup file is created until every table has been read and verified.": "Tệp sao lưu chỉ được tạo sau khi đã đọc và kiểm tra đủ mọi bảng.",
  "Backup saved, but these tables do not exist in Supabase and are not in the file:": "Đã sao lưu, nhưng các bảng sau không tồn tại trên Supabase nên không có trong tệp:",
  "The backup could not be created because related records do not match. Table:": "Không thể tạo bản sao lưu vì dữ liệu liên quan không khớp. Bảng:",
  "Restore safely": "Khôi phục an toàn",
  "Do not upload this file to the app. Before restoring, keep a separate copy and ask a database administrator to verify the file, IDs, relationships, and current database state. Restore only through a reviewed, tested procedure with a fresh Supabase backup; never run destructive SQL against production without a verified recovery plan.": "Không tải tệp này lên ứng dụng. Trước khi khôi phục, hãy giữ một bản sao riêng và nhờ quản trị viên cơ sở dữ liệu kiểm tra tệp, ID, quan hệ và trạng thái database hiện tại. Chỉ khôi phục theo quy trình đã được rà soát, kiểm thử và có bản sao Supabase mới; không chạy SQL phá hủy trên dữ liệu thật khi chưa có kế hoạch khôi phục được xác minh.",
  "Local data only": "Dữ liệu chỉ lưu trên thiết bị này",
  "Records stay in this browser on this device. Clearing browser data may erase them. Nothing is backed up or synced.": "Thông tin chỉ lưu trong trình duyệt trên thiết bị này. Xóa dữ liệu trình duyệt có thể làm mất thông tin. Dữ liệu không được sao lưu hoặc đồng bộ.",
  "Close": "Đóng",
  "Full name": "Họ và tên",
  "e.g. Linh Nguyen": "Ví dụ: Nguyễn Linh",
  "Phone number": "Số điện thoại",
  "Learning status": "Trạng thái học tập",
  "Active": "Đang học",
  "Paused": "Tạm nghỉ",
  "Inactive": "Đã nghỉ",
  "Copy phone number": "Sao chép số điện thoại",
  "Phone number copied!": "Đã sao chép số điện thoại!",
  "Could not copy phone number. Check clipboard permissions and try again.": "Không thể sao chép số điện thoại. Vui lòng kiểm tra quyền clipboard và thử lại.",
  "Could not copy phone number.": "Không thể sao chép số điện thoại.",
  "Enrolled class": "Lớp đang tham gia",
  "Cancel": "Hủy",
  "Save student": "Lưu học viên",
  "Class name": "Tên lớp",
  "e.g. Beginner Basics": "Ví dụ: Cầu lông căn bản",
  "Coach": "Huấn luyện viên",
  "e.g. Coach Mai": "Ví dụ: Huấn luyện viên Mai",
  "Weekday": "Thứ",
  "Class sessions": "Các buổi học",
  "Session": "Buổi học",
  "Add session": "Thêm buổi học",
  "Remove session": "Xóa buổi",
  "No saved sessions.": "Chưa có buổi học nào được lưu.",
  "At least one session is required.": "Lớp học cần có ít nhất một buổi.",
  "A session has an invalid weekday, time, or duration.": "Thông tin thứ, giờ hoặc thời lượng của buổi học không hợp lệ.",
  "A class can only have one session per weekday.": "Mỗi lớp chỉ được có một buổi học trong cùng một thứ.",
  "Supabase returned an unexpected class schedule response.": "Supabase trả về dữ liệu lịch học không đúng định dạng.",
  "Supabase returned an invalid class schedule.": "Supabase trả về một lịch học không hợp lệ.",
  "Supabase returned duplicate class schedules for a weekday.": "Supabase trả về lịch học bị trùng thứ.",
  "A saved class schedule has an invalid start time.": "Một lịch học đã lưu có giờ bắt đầu không hợp lệ.",
  "Supabase returned an invalid class response.": "Supabase trả về dữ liệu lớp học không hợp lệ.",
  "Mon": "Thứ Hai",
  "Tue": "Thứ Ba",
  "Wed": "Thứ Tư",
  "Thu": "Thứ Năm",
  "Fri": "Thứ Sáu",
  "Sat": "Thứ Bảy",
  "Sun": "Chủ Nhật",
  "Monday": "Thứ Hai",
  "Tuesday": "Thứ Ba",
  "Wednesday": "Thứ Tư",
  "Thursday": "Thứ Năm",
  "Friday": "Thứ Sáu",
  "Saturday": "Thứ Bảy",
  "Sunday": "Chủ Nhật",
  "Start time": "Giờ bắt đầu",
  "Duration": "Thời lượng",
  "60 minutes": "60 phút",
  "90 minutes": "90 phút",
  "120 minutes": "120 phút",
  "Capacity": "Sức chứa",
  "Save class": "Lưu lớp",
  "Quick look at the club today": "Tình hình câu lạc bộ hôm nay",
  "Club summary": "Tóm tắt câu lạc bộ",
  "Hi Thien": "Chào Thiên",
  "Ready for another day on court?": "Sẵn sàng cho một ngày trên sân!",
  "Open My Calendar": "Mở lịch của tôi",
  "Today's schedule": "Lịch hôm nay",
  "Classes remaining": "Lớp còn lại",
  "Next class": "Lớp tiếp theo",
  "Currently on court": "Đang trong giờ học",
  "Upcoming": "Sắp tới",
  "min left": "phút nữa là hết giờ",
  "Starts in": "Bắt đầu sau",
  "min": "phút",
  "All classes are done for today.": "Hôm nay đã dạy xong.",
  "Completed": "Đã kết thúc",
  "No classes scheduled for today.": "Hôm nay chưa có lịch lớp học.",
  "Take a breather or plan your next session.": "Hãy nghỉ ngơi hoặc chuẩn bị cho buổi tập tiếp theo.",
  "No upcoming classes today.": "Hôm nay không còn lớp sắp tới.",
  "Active students": "Học viên đang học",
  "Active classes": "Lớp đang hoạt động",
  "Classes with active students": "Lớp có học viên đang học",
  "Total classes": "Tổng số lớp",
  "Needs attention": "Cần chú ý",
  "Fees to review": "Khoản phí cần xem",
  "No unpaid fees need attention.": "Không có khoản học phí nào cần xử lý.",
  "Loading fee data...": "Đang tải dữ liệu học phí...",
  "Class overview": "Tổng quan lớp học",
  "View all classes": "Xem tất cả lớp học",
  "Open": "Còn chỗ",
  "Full": "Đã đầy",
  "Available": "Còn chỗ",
  "students": "học viên",
  "Student": "Học viên",
  "Period": "Kỳ thu phí",
  "Full classes": "Lớp đã đủ chỗ",
  "Absence & fees": "Nghỉ học & học phí",
  "Next phase": "Giai đoạn sau",
  "Next implementation phase": "Giai đoạn triển khai tiếp theo",
  "Fee reminders": "Nhắc đóng học phí",
  "Class schedule": "Lịch học",
  "Class": "Lớp",
  "Schedule": "Thời gian",
  "Search classes": "Tìm lớp học",
  "Class name or coach": "Tên lớp hoặc huấn luyện viên",
  "Filter by weekday": "Lọc theo thứ",
  "All days": "Tất cả",
  "Reset class filters": "Đặt lại bộ lọc",
  "No matching classes found.": "Không tìm thấy lớp học phù hợp.",
  "View class details": "Xem chi tiết lớp",
  "Class details": "Chi tiết lớp học",
  "Available spots": "Chỗ còn trống",
  "Students in class": "Học viên trong lớp",
  "Enrolled / capacity": "Số học viên / Sức chứa",
  "No students": "Chưa có học viên",
  "Unknown student": "Học viên không xác định",
  "Unknown class": "Lớp học không xác định",
  "Select a class": "Chọn lớp",
  "No fee reminders. Everyone is paid.": "Không có khoản phí cần nhắc. Tất cả học viên đã đóng phí.",
  "No classes yet.": "Chưa có lớp học.",
  "Search and maintain the student list": "Tìm kiếm và quản lý danh sách học viên",
  "Add student": "Thêm học viên",
  "Search": "Tìm kiếm",
  "Name or phone": "Tên hoặc số điện thoại",
  "Student statistics": "Thống kê học viên",
  "Total students": "Tổng học viên",
  "Filter by class": "Lọc theo lớp học",
  "Filter by learning status": "Lọc theo trạng thái học tập",
  "All classes": "Tất cả lớp",
  "No class": "Chưa có lớp",
  "All statuses": "Tất cả trạng thái",
  "Reset filters": "Đặt lại bộ lọc",
  "Confirm student deletion": "Xác nhận xóa học viên",
  "Student to delete": "Học viên sẽ bị xóa",
  "Deleting a student may also delete related attendance and fee records because of database foreign-key rules.": "Việc xóa học viên có thể đồng thời xóa dữ liệu điểm danh và học phí liên quan theo ràng buộc khóa ngoại của cơ sở dữ liệu.",
  "If this student no longer attends, change their learning status to Inactive instead of deleting them.": "Nếu học viên không còn tham gia, hãy chuyển trạng thái thành Đã nghỉ thay vì xóa.",
  "Confirm delete": "Xác nhận xóa",
  "Student to delete no longer exists.": "Học viên cần xóa không còn tồn tại.",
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
  "Record student absences": "Ghi nhận học viên nghỉ học",
  "Date": "Ngày",
  "Fee status for": "Trạng thái học phí của",
  "Saved status": "Trạng thái đã lưu",
  "Change status": "Đổi trạng thái",
  "Present": "Có mặt",
  "Absent": "Đã nghỉ",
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
  "Coach Linh": "Huấn luyện viên Linh",
  "Undo": "Hoàn tác",
  "Absence recorded for {name}.": "Đã ghi nhận {name} nghỉ.",
  "Absence removed for {name}.": "Đã hủy ghi nhận nghỉ của {name}.",
  "Nothing to undo. The record has already changed.": "Không còn gì để hoàn tác. Bản ghi đã thay đổi.",
  "Could not reach the server. Check your internet connection and try again.": "Không kết nối được máy chủ. Hãy kiểm tra kết nối Internet rồi thử lại.",
  "Something went wrong with the data or the connection. Technical detail: {detail}": "Có lỗi dữ liệu hoặc kết nối. Chi tiết kỹ thuật: {detail}",
  "A saved fee is missing or has invalid calculation data: {field} ({code}). Check the earlier fee record before calculating.": "Một khoản học phí đã lưu thiếu hoặc sai dữ liệu tính: {field} ({code}). Hãy kiểm tra khoản ở kỳ trước rồi tính lại.",
  "{field} is required.": "Vui lòng nhập {field}.",
  "{field} must be a whole number of VND, zero or more.": "{field} phải là số đồng nguyên, từ 0 trở lên.",
  "The saved fee balance is inconsistent for {period}.": "Số dư học phí đã lưu của kỳ {period} không khớp.",
  "Brought-forward credit": "Số dư hoàn kỳ trước",
  "Generated credit": "Khoản hoàn phát sinh",
  "Applied credit": "Khoản hoàn đã trừ",
  "Carried-forward credit": "Số dư hoàn chuyển kỳ sau",
  "Invalid login credentials": "Email hoặc mật khẩu không đúng.",
  "Email not confirmed": "Email chưa được xác nhận.",
  "An absence is recorded on a date with no scheduled class.": "Có ngày nghỉ được ghi vào ngày lớp không có lịch học.",
  "Absence days exceed the scheduled sessions for this month.": "Số ngày nghỉ nhiều hơn số buổi học trong tháng.",
  "The class fee type is not supported.": "Loại học phí của lớp không được hỗ trợ.",
  "A supported fee type is required.": "Vui lòng chọn loại học phí hợp lệ.",
  "A valid fee period in YYYY-MM format is required.": "Kỳ học phí không hợp lệ.",
  "A class has more than one schedule on the same weekday.": "Một lớp có nhiều hơn một buổi học trong cùng một thứ.",
  "Confirmation is required to replace an existing unpaid fee.": "Cần xác nhận trước khi thay khoản chưa đóng đã có.",
  "Confirmation is required to reset an unsettled carried credit.": "Cần xác nhận trước khi đặt lại số dư hoàn chưa quyết toán.",
  "Fee was not updated; it may already be Paid or no longer exist.": "Chưa cập nhật được học phí; khoản này có thể đã đóng hoặc không còn.",
  "Only Due or Overdue fees can be marked Paid.": "Chỉ khoản chưa đóng hoặc quá hạn mới xác nhận đã đóng được.",
  "Expense was not updated; it may have changed or been deleted.": "Chưa cập nhật được khoản chi; khoản này có thể đã bị sửa hoặc xóa.",
  "Expense was not deleted; it may have changed or been deleted.": "Chưa xóa được khoản chi; khoản này có thể đã bị sửa hoặc xóa.",
  "A valid expense period in YYYY-MM format is required.": "Tháng chi không hợp lệ.",
  "The split date is invalid.": "Ngày tách lịch không hợp lệ.",
  "The split date is after the series end.": "Ngày tách nằm sau khi chuỗi lịch đã kết thúc.",
  "The split date is before the first occurrence.": "Ngày tách nằm trước hoặc trùng buổi đầu tiên. Hãy sửa cả chuỗi.",
  "Only weekly series can be split.": "Chỉ tách được lịch lặp hằng tuần.",
  "Only weekly series can be stopped.": "Chỉ dừng được lịch lặp hằng tuần.",
  "The stop date is invalid.": "Ngày dừng không hợp lệ.",
  "The stop date is after the series end.": "Ngày dừng nằm sau khi chuỗi lịch đã kết thúc.",
  "The stop date is not a scheduled occurrence.": "Ngày dừng không trùng buổi nào trong lịch.",
  "An existing exception falls outside the changed series.": "Có ngày đã sửa hoặc hủy nằm ngoài chuỗi lịch mới.",
  "An existing exception no longer matches the changed recurrence rule.": "Có ngày đã sửa hoặc hủy không còn khớp quy tắc lặp mới.",
  "An existing exception no longer matches the changed series.": "Có ngày đã sửa hoặc hủy không còn khớp chuỗi lịch mới."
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
  document.title = "Goodminton";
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

let data = {
  students: [],
  classes: [],
  classSchedules: [],
  classFeePolicies: [],
  attendance: [],
  fees: [],
  personalSchedules: [],
  personalScheduleExceptions: []
};
let attendanceSelectedDate = "";
let attendanceSelectedClassId = "";
const UNASSIGNED_CLASS_FILTER = "__unassigned__";
let studentSearch = "";
let studentClassFilter = "";
let studentStatusFilter = "";
let classSearch = "";
let classWeekdayFilter = "";
let calendarMode = "";
let calendarTransition = "";
let calendarScroll = { view: "", top: 0, left: 0 };
let calendarAnchorDate = "";
let calendarShowFree = false;
let calendarLoading = false;
let calendarLoadError = "";
let calendarEventMap = new Map();
let pendingStudentDeleteId = "";
let studentDeleteInProgress = false;
const app = document.getElementById("app");
let supabaseClient = null;
let currentSupabaseSession = null;
let feesLoaded = false;
let feesLoading = false;
let feesLoadError = "";
let feesLoadVersion = 0;
let feePeriodFilter = getCurrentFeePeriod();
let feeClassFilter = "";
let feeStatusFilter = "";
let feeCalculatorOpen = false;
let expensePeriod = getCurrentFeePeriod();
let expenseRecords = [];
let expenseEditingId = "";
let expensesLoadVersion = 0;
let absenceSummaryLoadVersion = 0;
let lastBackupAt = null;
let toastTimeout = null;
let toastExitTimeout = null;
let toastVersion = 0;
let persistentStatusScope = null;

function positionSettingsMenu() {
  const menu = document.getElementById("settings-menu");
  if (menu.hidden) return;
  const buttonRect = document.getElementById("settings-toggle").getBoundingClientRect();
  menu.style.top = `${Math.ceil(buttonRect.bottom + 8)}px`;
  menu.style.right = `${Math.max(8, Math.ceil(window.innerWidth - buttonRect.right))}px`;
}

function setSettingsMenuOpen(open, returnFocus = false) {
  const menu = document.getElementById("settings-menu");
  const button = document.getElementById("settings-toggle");
  if (open && !currentSupabaseSession) return;

  menu.hidden = !open;
  button.setAttribute("aria-expanded", String(open));
  button.classList.toggle("active", open);
  if (open) {
    positionSettingsMenu();
    window.requestAnimationFrame(() => menu.querySelector("a, button")?.focus());
  } else if (returnFocus && !button.hidden) {
    button.focus();
  }
}

function closeSettingsMenu(returnFocus = false) {
  setSettingsMenuOpen(false, returnFocus);
}

function setMobileMoreOpen(open, returnFocus = false) {
  const menu = document.getElementById("mobile-more-menu");
  const button = document.querySelector("[data-mobile-more-toggle]");
  if (!menu || !button) return;
  menu.hidden = !open;
  button.setAttribute("aria-expanded", String(open));
  if (open) {
    window.requestAnimationFrame(() => menu.querySelector("a")?.focus());
  } else if (returnFocus && !button.hidden) {
    button.focus();
  }
}

function setAuthMessage(message, type = "") {
  const element = document.getElementById("auth-message");
  element.textContent = message;
  element.className = `auth-message ${type}`.trim();
}

function showSignedOut(message = "") {
  currentSupabaseSession = null;
  document.body.classList.remove("has-session");
  closeSettingsMenu();
  clearToastNotification();
  clearPersistentMessage();
  document.getElementById("auth-panel").hidden = false;
  document.getElementById("auth-form").hidden = false;
  document.getElementById("auth-session-actions").hidden = true;
  document.getElementById("app-nav").hidden = true;
  document.getElementById("app-sidebar").hidden = true;
  document.getElementById("mobile-nav").hidden = true;
  setMobileMoreOpen(false);
  document.getElementById("app").hidden = true;
  document.getElementById("connection-status").hidden = true;
  document.getElementById("account-actions").hidden = true;
  document.getElementById("settings-toggle").hidden = true;
  setAuthMessage(message, message ? "error" : "");
}

function showSupabaseReadFailure(message) {
  document.body.classList.remove("has-session");
  closeSettingsMenu();
  clearToastNotification();
  clearPersistentMessage();
  document.getElementById("auth-panel").hidden = false;
  document.getElementById("auth-form").hidden = true;
  document.getElementById("auth-session-actions").hidden = false;
  document.getElementById("app-nav").hidden = true;
  document.getElementById("app-sidebar").hidden = true;
  document.getElementById("mobile-nav").hidden = true;
  setMobileMoreOpen(false);
  document.getElementById("app").hidden = true;
  document.getElementById("connection-status").hidden = true;
  document.getElementById("account-actions").hidden = true;
  document.getElementById("settings-toggle").hidden = true;
  setAuthMessage(message, "error");
}

function showConnectedApp(session) {
  currentSupabaseSession = session;
  document.body.classList.add("has-session");
  clearToastNotification();
  clearPersistentMessage();
  document.getElementById("auth-panel").hidden = true;
  document.getElementById("app-nav").hidden = false;
  document.getElementById("app-sidebar").hidden = false;
  document.getElementById("mobile-nav").hidden = false;
  document.getElementById("app").hidden = false;
  document.getElementById("account-actions").hidden = false;
  document.getElementById("settings-toggle").hidden = false;
  document.getElementById("signed-in-email").textContent = session.user.email || "";

  navigate();
}

async function refreshCoreData() {
  const [students, classes, storedSchedules, classFeePolicies] = await Promise.all([
    dataUtils.fetchTableRows(supabaseClient, "students", STUDENT_COLUMNS),
    dataUtils.fetchTableRows(supabaseClient, "classes"),
    dataUtils.fetchTableRows(supabaseClient, "class_schedules", "id,class_id,weekday,start_time,duration_minutes"),
    feeUtils.fetchClassFeePolicies(supabaseClient)
  ]);

  const schedules = classScheduleUtils.validateStoredSchedules(
    storedSchedules,
    new Set(classes.map(item => item.id))
  );

  data.students = students;
  data.classes = classes;
  data.classSchedules = schedules;
  data.classFeePolicies = classFeePolicies;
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
    const [students, feeRecords, classFeePolicies] = await Promise.all([
      dataUtils.fetchTableRows(supabaseClient, "students", STUDENT_COLUMNS),
      feeUtils.fetchFeeRecords(supabaseClient),
      feeUtils.fetchClassFeePolicies(supabaseClient)
    ]);
    if (!Array.isArray(feeRecords)) throw new Error("fees: Supabase returned an unexpected response.");

    validateFeeSnapshot(students, feeRecords);
    if (requestVersion === feesLoadVersion) {
      data.students = students;
      data.fees = feeRecords;
      data.classFeePolicies = classFeePolicies;
      feesLoaded = true;
    }
    return feeRecords;
  } catch (error) {
    if (requestVersion === feesLoadVersion) feesLoadError = error.message || String(error);
    throw error;
  } finally {
    if (requestVersion === feesLoadVersion) feesLoading = false;
  }
}

async function refreshAttendanceData() {
  data.attendance = await dataUtils.fetchTableRows(supabaseClient, "attendance");
}

async function loadCoreData(session) {
  currentSupabaseSession = session;
  try {
    await refreshCoreData();
    showConnectedApp(session);
  } catch (error) {
    showSupabaseReadFailure(`${t("Could not load students, classes, and class schedules:")} ${errorText(error)}`);
  }
}

function errorText(error) {
  const raw = String(error?.message || error || "");
  const text = describeErrorText(raw, t, language, key => Object.hasOwn(vietnameseText, key));
  if (text !== raw) console.warn("Goodminton:", raw);
  return text;
}

function clearToastTimers() {
  if (toastTimeout !== null) {
    window.clearTimeout(toastTimeout);
    toastTimeout = null;
  }
  if (toastExitTimeout !== null) {
    window.clearTimeout(toastExitTimeout);
    toastExitTimeout = null;
  }
  toastVersion += 1;
}

function clearToastNotification() {
  clearToastTimers();
  const toast = document.getElementById("toast-notification");
  toast.hidden = true;
  toast.className = "toast-notification";
  toast.replaceChildren();
}

function showToast(message, type = "success", action = null) {
  clearToastTimers();
  const version = toastVersion;
  const toast = document.getElementById("toast-notification");
  const isError = type === "error";
  const icon = document.createElement("span");
  icon.className = "toast-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = isError ? "✕" : "✓";
  const content = document.createElement("span");
  content.className = "toast-message";
  content.textContent = message;

  toast.replaceChildren(icon, content);
  if (action) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "toast-action";
    button.textContent = action.label;
    button.addEventListener("click", () => {
      clearToastNotification();
      action.run(button);
    }, { once: true });
    toast.append(button);
  }
  toast.className = `toast-notification ${isError ? "error" : "success"}`;
  toast.setAttribute("role", isError ? "alert" : "status");
  toast.setAttribute("aria-live", isError ? "assertive" : "polite");
  toast.hidden = false;
  window.requestAnimationFrame(() => {
    if (version === toastVersion) toast.classList.add("is-visible");
  });

  toastTimeout = window.setTimeout(() => {
    if (version !== toastVersion) return;
    toast.classList.remove("is-visible");
    toast.classList.add("is-hiding");
    toastTimeout = null;
    toastExitTimeout = window.setTimeout(() => {
      if (version !== toastVersion) return;
      toast.hidden = true;
      toast.className = "toast-notification";
      toast.replaceChildren();
      toastExitTimeout = null;
    }, 180);
  }, isError || action ? 6000 : 2000);
}

function clearPersistentMessage(scope = null) {
  if (scope && persistentStatusScope !== scope) return;
  const status = document.getElementById("connection-status");
  status.hidden = true;
  status.textContent = "";
  status.className = "connection-status";
  persistentStatusScope = null;
}

function showPersistentMessage(message, type = "error", scope = "global") {
  clearToastNotification();
  const status = document.getElementById("connection-status");
  status.textContent = message;
  status.className = `connection-status ${type}`;
  status.hidden = false;
  persistentStatusScope = scope;
}

function isCriticalDataError(error) {
  const code = String(error && error.code || "").toUpperCase();
  const status = Number(error && error.status);
  const message = String(error && error.message || "");
  return code === "42501" || status === 401 || status === 403 ||
    /permission denied|row-level security|not authorized|not authenticated|jwt expired|invalid jwt|session.*expired|network|offline|failed to fetch/i.test(message);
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
      clearPersistentMessage("operation");
      clearPersistentMessage("refresh");
      showToast(t(successMessage), "success");
    } catch (error) {
      showPersistentMessage(
        `${t("Saved successfully, but the latest lists could not be refreshed:")} ${errorText(error)}`,
        "warning",
        "refresh"
      );
    }
    return true;
  } catch (error) {
    const message = `${t(errorLabel)} ${errorText(error)}`;
    if (isCriticalDataError(error)) showPersistentMessage(message, "error", "operation");
    else showToast(message, "error");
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
    if (location.hash !== "#overview") location.hash = "#overview";
  } catch (error) {
    const message = `${t("Could not sign out:")} ${errorText(error)}`;
    if (document.getElementById("account-actions").hidden) setAuthMessage(message, "error");
    else if (isCriticalDataError(error)) showPersistentMessage(message, "error", "auth");
    else showToast(message, "error");
    return;
  }
}

function initializeSupabaseAuth() {
  const config = window.SHUTTLE_SUPABASE_CONFIG;
  const authForm = document.getElementById("auth-form");
  const authSubmit = document.getElementById("auth-submit");
  const authSessionActions = document.getElementById("auth-session-actions");
  authForm.dataset.supabaseReady = "false";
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
    setAuthMessage(`${t("Could not initialize Supabase:")} ${errorText(error)}`, "error");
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
      setAuthMessage(`${t("Sign-in failed:")} ${errorText(error)}`, "error");
    } finally {
      authSubmit.disabled = false;
      authSubmit.removeAttribute("aria-busy");
    }
  });
  authForm.dataset.supabaseReady = "true";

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
    setAuthMessage(`${t("Could not restore the Supabase session:")} ${errorText(error)}`, "error");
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
  return calendarUtils.todayInTimeZone();
}

function navigate() {
  if (!currentSupabaseSession) {
    closeSettingsMenu();
    return;
  }
  closeSettingsMenu();
  setMobileMoreOpen(false);
  const route = location.hash.replace("#", "") || "overview";
  if (route !== "expenses") expensesLoadVersion += 1;
  if (route !== "overview" && route !== "fees") {
    feesLoadVersion += 1;
    feesLoading = false;
  }
  document.querySelectorAll("#app-nav [data-route], #mobile-nav [data-route], #mobile-more-menu [data-route]").forEach(link => {
    const active = link.dataset.route === route ||
      (route === "absence-summary" && link.dataset.route === "attendance");
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  document.querySelector('[data-mobile-more-toggle]')?.classList.toggle(
    "active",
    ["classes", "expenses", "calendar", "backup"].includes(route)
  );
  const settingsButton = document.getElementById("settings-toggle");
  settingsButton.setAttribute("aria-expanded", String(!document.getElementById("settings-menu").hidden));
  const renderers = {
    overview: renderOverview,
    students: renderStudents,
    classes: renderClasses,
    attendance: renderAttendance,
    "absence-summary": () => {
      const month = document.getElementById("absence-summary-month");
      const year = document.getElementById("absence-summary-year");
      const classFilter = document.getElementById("absence-summary-class");
      renderAbsenceSummary(month && year && classFilter ? {
        month: month.value,
        year: year.value,
        classId: classFilter.value
      } : {});
    },
    fees: renderFees,
    expenses: renderExpenses,
    backup: renderBackup,
    calendar: renderCalendar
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

function renderBackup() {
  const backupTime = lastBackupAt ? formatBackupTime(lastBackupAt) : "";
  app.innerHTML = `
    <section class="page-heading backup-page-heading">
      <div><h1>${t("Data backup")}</h1><p>${t("Create and download a JSON copy of the club data visible to your account.")}</p></div>
      <button type="button" class="secondary" data-back-overview>${t("Back to Overview")}</button>
    </section>
    <section class="panel settings-panel">
      <div class="backup-content">
        <button type="button" data-create-backup>${t("Download backup")}</button>
        <p class="backup-time" data-backup-time${backupTime ? "" : " hidden"}>${backupTime ? `${t("Backup time")}: ${backupTime}` : ""}</p>
        <p class="backup-status" data-backup-status role="status" aria-live="polite">${t("No backup file is created until every table has been read and verified.")}</p>
        <p class="backup-safety">${t("Keep the downloaded JSON in a private, access-controlled location. Do not commit it to GitHub or place it in a shared folder.")}</p>
        <details class="backup-recovery">
          <summary>${t("Restore safely")}</summary>
          <p>${t("Do not upload this file to the app. Before restoring, keep a separate copy and ask a database administrator to verify the file, IDs, relationships, and current database state. Restore only through a reviewed, tested procedure with a fresh Supabase backup; never run destructive SQL against production without a verified recovery plan.")}</p>
        </details>
      </div>
    </section>`;
}

function formatCalendarDate(date, locale, options = { dateStyle: "medium" }) {
  return new Intl.DateTimeFormat(locale, options).format(date);
}

function localDateValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function currentTimeInTimeZone(timeZone = "Asia/Ho_Chi_Minh", now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).formatToParts(now);
  const values = Object.fromEntries(parts.filter(part => part.type !== "literal").map(part => [part.type, part.value]));
  return `${values.hour}:${values.minute}`;
}

function calendarDateRange() {
  const anchor = calendarAnchorDate || calendarUtils.todayInTimeZone();
  if (calendarMode === "day") return [anchor];
  return calendarUtils.getWeekDates(anchor).map(item => item.date);
}

function buildCalendarEvents(dateValue) {
  const events = [];
  const weekday = calendarUtils.weekdayForDate(dateValue);
  const classesById = new Map(data.classes.map(item => [item.id, item]));
  for (const schedule of data.classSchedules.filter(item => item.weekday === weekday)) {
    const classItem = classesById.get(schedule.class_id);
    if (!classItem) continue;
    const startTime = classScheduleUtils.formatStoredTime(schedule.start_time);
    events.push({
      id: `class:${dateValue}:${schedule.id}`,
      source: "class",
      date: dateValue,
      title: classItem.name,
      startTime,
      endTime: endTime(startTime, schedule.duration_minutes),
      note: classItem.coach || "",
      eventType: "class",
      classId: classItem.id
    });
  }
  for (const series of data.personalSchedules) {
    const occurrences = calendarUtils.generateOccurrences(
      series,
      dateValue,
      dateValue,
      data.personalScheduleExceptions,
      true
    );
    for (const occurrence of occurrences) {
      events.push({
        id: `personal:${occurrence.date}:${series.id}:${occurrence.exceptionId || "base"}`,
        source: "personal",
        date: occurrence.date,
        seriesId: series.id,
        series,
        exceptionId: occurrence.exceptionId,
        cancelled: Boolean(occurrence.cancelled),
        title: occurrence.title,
        startTime: occurrence.startTime,
        endTime: occurrence.endTime,
        note: occurrence.note,
        eventType: occurrence.eventType,
        isLeave: occurrence.isLeave,
        isException: occurrence.isException
      });
    }
  }
  return events.sort((left, right) =>
    left.startTime.localeCompare(right.startTime) ||
    left.title.localeCompare(right.title)
  );
}

function calendarEventStyle(event) {
  const start = calendarUtils.timeToMinutes(event.startTime);
  const end = calendarUtils.timeToMinutes(event.endTime);
  const clippedStart = Math.max(start, 300);
  const clippedEnd = Math.min(end, 1380);
  if (clippedEnd <= clippedStart) return "display:none";
  const top = ((clippedStart - 300) / 60) * 60;
  const height = ((clippedEnd - clippedStart) / 60) * 60;
  return `top:${top}px;height:${Math.max(height, 32)}px;left:${event.leftPercent}%;width:${event.widthPercent}%`;
}

function renderCalendarEvent(event) {
  const typeClass = event.source === "class"
    ? "class"
    : event.eventType === "work" ? "work" : "personal";
  const overlap = event.columns > 1 ? " is-overlap" : "";
  const cancelled = event.cancelled ? " is-cancelled" : "";
  const label = event.cancelled
    ? `${t("Cancelled")}: ${event.title}`
    : `${event.title}, ${event.startTime}–${event.endTime}`;
  return `
    <button type="button"
      class="calendar-time-event calendar-event-${typeClass}${overlap}${cancelled}"
      style="${calendarEventStyle(event)}"
      data-calendar-event="${escapeHtml(event.id)}"
      aria-label="${escapeHtml(label)}">
      <strong>${escapeHtml(event.title)}</strong>
      <span>${event.startTime}–${event.endTime}</span>
      ${event.isLeave ? `<small>${t("Leave")}</small>` : ""}
      ${event.cancelled ? `<small>${t("Cancelled")}</small>` : ""}
    </button>`;
}

function renderCalendarDay(dateValue) {
  const events = buildCalendarEvents(dateValue);
  const laidOut = calendarUtils.layoutOverlapEvents(events);
  for (const event of laidOut) calendarEventMap.set(event.id, event);
  const busy = laidOut.filter(event => !event.cancelled);
  const freeSlots = calendarShowFree
    ? calendarUtils.getFreeSlots(busy.map(event => ({ startTime: event.startTime, endTime: event.endTime })))
    : [];
  const freeHtml = freeSlots.map(slot => {
    const start = calendarUtils.timeToMinutes(slot.startTime);
    const end = calendarUtils.timeToMinutes(slot.endTime);
    return `<button type="button" class="calendar-free-slot"
      style="top:${((start - 300) / 60) * 60}px;height:${((end - start) / 60) * 60}px"
      data-calendar-empty="${escapeHtml(dateValue)}" data-calendar-time="${slot.startTime}"
      aria-label="${t("Add schedule")}: ${slot.startTime}–${slot.endTime}">
      ${t("Free")} · ${slot.startTime}–${slot.endTime}
    </button>`;
  }).join("");
  const eventHtml = laidOut.map(renderCalendarEvent).join("");
  const today = calendarUtils.todayInTimeZone();
  const isToday = dateValue === today;
  const current = currentTimeInTimeZone();
  const currentMinutes = calendarUtils.timeToMinutes(current);
  const currentLine = isToday && currentMinutes >= 300 && currentMinutes <= 1380
    ? `<span class="calendar-current-line" style="top:${((currentMinutes - 300) / 60) * 60}px"><b>${current}</b></span>`
    : "";
  const slots = Array.from({ length: 18 }, (_, index) => {
    const time = `${String(index + 5).padStart(2, "0")}:00`;
    return `<button type="button" class="calendar-time-slot" data-calendar-empty="${escapeHtml(dateValue)}" data-calendar-time="${time}" aria-label="${t("Add schedule")} ${time}"></button>`;
  }).join("");
  const dayName = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][calendarUtils.weekdayForDate(dateValue) - 1];
  return `
    <section class="calendar-day-column${isToday ? " is-today" : ""}">
      <header class="calendar-day-heading">
        <strong>${t(dayName)}</strong>
        <time datetime="${dateValue}">${formatCalendarDate(calendarUtils.parseDate(dateValue), language === "vi" ? "vi-VN" : "en-GB", { day: "numeric", month: "short", timeZone: "Asia/Ho_Chi_Minh" })}</time>
      </header>
      <div class="calendar-day-track">
        ${slots}${freeHtml}${eventHtml}${currentLine}
      </div>
    </section>`;
}

function renderCalendarView() {
  calendarEventMap = new Map();
  const dates = calendarDateRange();
  const locale = language === "vi" ? "vi-VN" : "en-GB";
  const rangeLabel = dates.length === 1
    ? formatCalendarDate(calendarUtils.parseDate(dates[0]), locale, { dateStyle: "long", timeZone: "Asia/Ho_Chi_Minh" })
    : `${formatCalendarDate(calendarUtils.parseDate(dates[0]), locale, { dateStyle: "medium", timeZone: "Asia/Ho_Chi_Minh" })} – ${formatCalendarDate(calendarUtils.parseDate(dates[dates.length - 1]), locale, { dateStyle: "medium", timeZone: "Asia/Ho_Chi_Minh" })}`;
  const timeLabels = Array.from({ length: 18 }, (_, index) =>
    `<span style="top:${56 + index * 60}px">${String(index + 5).padStart(2, "0")}:00</span>`
  ).join("");
  const previousLabel = calendarMode === "week" ? t("Previous week") : t("Previous day");
  const nextLabel = calendarMode === "week" ? t("Next week") : t("Next day");
  const transition = calendarTransition;
  calendarTransition = "";
  app.innerHTML = `
    <section class="page-heading calendar-page-heading">
      <div><h1>${t("My Calendar")}</h1><p>${t("Busy and free time")}</p></div>
      <div class="actions calendar-page-actions">
        <button type="button" data-calendar-add>${t("+ Add schedule")}</button>
        <button type="button" class="secondary" data-calendar-work>${t("Quick work schedule")}</button>
      </div>
    </section>
    <section class="calendar-controls" aria-label="${t("Calendar controls")}">
      <div class="calendar-mode-switch">
        <button type="button" class="${calendarMode === "week" ? "active" : "secondary"}" data-calendar-mode="week" aria-pressed="${calendarMode === "week"}">${t("Week")}</button>
        <button type="button" class="${calendarMode === "day" ? "active" : "secondary"}" data-calendar-mode="day" aria-pressed="${calendarMode === "day"}">${t("Day")}</button>
      </div>
      <div class="calendar-week-navigation">
        <button type="button" class="secondary calendar-nav-step" data-calendar-previous aria-label="${previousLabel}" title="${previousLabel}">${calendarChevron("M15 5l-7 7 7 7")}<span>${previousLabel}</span></button>
        <button type="button" class="secondary" data-calendar-today>${t("Today")}</button>
        <button type="button" class="secondary calendar-nav-step" data-calendar-next aria-label="${nextLabel}" title="${nextLabel}"><span>${nextLabel}</span>${calendarChevron("M9 5l7 7-7 7")}</button>
      </div>
      <label class="calendar-date-picker">${t("Date")}
        <input type="date" id="calendar-date-picker" value="${calendarAnchorDate || calendarUtils.todayInTimeZone()}">
      </label>
      <label class="calendar-free-toggle">
        <input type="checkbox" id="calendar-free-toggle" ${calendarShowFree ? "checked" : ""}>
        ${t("Show free time")}
      </label>
      <p class="calendar-week-range" aria-live="polite">${rangeLabel}</p>
      ${calendarMode === "day" ? renderWeekStrip(dates[0]) : ""}
    </section>
    <section class="calendar-time-grid-shell">
      <div class="calendar-time-axis">${timeLabels}</div>
      <div class="calendar-time-grid calendar-${calendarMode}${transition ? ` slide-${transition}` : ""}">${dates.map(renderCalendarDay).join("")}</div>
    </section>
    <p class="calendar-disclaimer">${t("Free time is shown only from schedules entered in this app. It does not prove that every personal commitment has been added.")}</p>`;
  const shell = app.querySelector(".calendar-time-grid-shell");
  const view = `${calendarMode}:${dates[0]}`;
  if (view === calendarScroll.view) shell.scrollTo(calendarScroll.left, calendarScroll.top);
  else focusCalendar(shell);
  calendarScroll = { view, top: shell.scrollTop, left: shell.scrollLeft };
  shell.addEventListener("scroll", () => {
    calendarScroll = { view, top: shell.scrollTop, left: shell.scrollLeft };
  }, { passive: true });
}

function calendarChevron(path) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
}

async function refreshCalendarData() {
  const result = await calendarDataUtils.fetchCalendarData(supabaseClient, calendarUtils);
  data.personalSchedules = result.schedules;
  data.personalScheduleExceptions = result.exceptions;
}

async function renderCalendar() {
  if (!calendarMode) calendarMode = window.matchMedia("(max-width: 600px)").matches ? "day" : "week";
  if (!calendarAnchorDate) calendarAnchorDate = calendarUtils.todayInTimeZone();
  calendarLoading = true;
  calendarLoadError = "";
  app.innerHTML = `<section class="panel"><p class="empty-state">${t("Loading calendar...")}</p></section>`;
  try {
    await refreshCalendarData();
    calendarLoading = false;
    renderCalendarView();
  } catch (error) {
    calendarLoading = false;
    calendarLoadError = error.message || String(error);
    app.innerHTML = `
      <section class="page-heading"><div><h1>${t("My Calendar")}</h1></div></section>
      <section class="panel">
        <p class="empty-state">${escapeHtml(`${t("Could not load calendar:")} ${errorText(calendarLoadError)}`)}</p>
        <div class="actions" style="justify-content:center;padding-bottom:1rem">
          <button type="button" data-calendar-retry>${t("Retry")}</button>
        </div>
      </section>`;
  }
}

function setPersonalRecurrenceVisibility(form) {
  const recurrence = form.elements.recurrence_rule.value;
  const fieldset = form.querySelector(".calendar-recurrence-fieldset");
  const isOneDay = form.elements.edit_mode.value === "one";
  fieldset.hidden = isOneDay;
  if (isOneDay) return;
  const weekdays = form.querySelector("#calendar-weekday-options");
  weekdays.hidden = recurrence !== "weekly";
  form.elements.recurrence_end_mode.disabled = recurrence !== "weekly";
  const endMode = form.elements.recurrence_end_mode.value;
  const showEndDate = recurrence === "weekly" && endMode === "on_date";
  form.querySelector("#calendar-recurrence-end-date-label").hidden = !showEndDate;
  form.elements.recurrence_end_date.disabled = !showEndDate;
  form.elements.recurrence_end_date.required = showEndDate;
}

function openPersonalCalendarDialog(options = {}) {
  const form = document.getElementById("personal-calendar-form");
  form.reset();
  const event = options.event;
  const series = options.series || event?.series;
  const mode = options.mode || "new";
  const selectedDate = options.date || event?.date || calendarAnchorDate || calendarUtils.todayInTimeZone();
  form.elements.edit_mode.value = mode;
  form.elements.original_date.value = options.originalDate || event?.date || selectedDate;
  form.elements.id.value = mode === "new" ? "" : series?.id || "";
  form.elements.title.value = options.title || event?.title || series?.title || "";
  form.elements.start_date.value = mode === "one" || mode === "split"
    ? selectedDate
    : series?.start_date || selectedDate;
  form.elements.start_time.value = calendarUtils.normalizeTime(
    options.startTime || event?.startTime || series?.start_time || "08:00"
  );
  form.elements.end_time.value = calendarUtils.normalizeTime(
    options.endTime || event?.endTime || series?.end_time || "09:00"
  );
  form.elements.event_type.value = options.eventType || event?.eventType || series?.event_type || "personal";
  form.elements.note.value = options.note || event?.note || series?.note || "";
  form.elements.recurrence_rule.value = mode === "one" ? "none" : series?.recurrence_rule || options.recurrenceRule || "none";
  form.elements.recurrence_end_mode.value = series?.recurrence_end_date ? "on_date" : "none";
  form.elements.recurrence_end_date.value = series?.recurrence_end_date || "";
  form.elements.is_leave.checked = Boolean(event?.isLeave);
  const weekdays = series?.recurrence_weekdays || options.weekdays || [];
  for (const checkbox of form.querySelectorAll('[name="recurrence_weekdays"]')) {
    checkbox.checked = weekdays.includes(Number(checkbox.value));
  }
  setPersonalRecurrenceVisibility(form);
  document.getElementById("personal-calendar-title").textContent = mode === "new"
    ? t("Add schedule")
    : t("Edit schedule");
  document.getElementById("personal-calendar-dialog").showModal();
  form.elements.title.focus();
}

function openCalendarScopeDialog(eventId) {
  const event = calendarEventMap.get(eventId);
  if (!event || !event.series) return;
  const dialog = document.getElementById("calendar-scope-dialog");
  dialog.dataset.calendarEventId = eventId;
  dialog.showModal();
}

function openCalendarEventDetails(eventId) {
  const event = calendarEventMap.get(eventId);
  if (!event) return;
  if (event.source === "class") {
    openClassDetailsDialog(event.classId);
    return;
  }
  const recurring = event.series?.recurrence_rule === "weekly";
  const actions = event.cancelled
    ? `<button type="button" class="secondary" data-calendar-detail-restore="${escapeHtml(eventId)}">${t("Undo cancellation")}</button>`
    : recurring
      ? `<button type="button" data-calendar-detail-edit="${escapeHtml(eventId)}">${t("Edit")}</button>
         <button type="button" class="secondary" data-calendar-detail-cancel="${escapeHtml(eventId)}">${t("Cancel only this day")}</button>
         <button type="button" class="contrast" data-calendar-detail-delete="${escapeHtml(eventId)}">${t("Delete entire series")}</button>`
      : `<button type="button" data-calendar-detail-edit="${escapeHtml(eventId)}">${t("Edit")}</button>
         <button type="button" class="contrast" data-calendar-detail-delete="${escapeHtml(eventId)}">${t("Delete")}</button>`;
  const restore = event.isException && !event.cancelled
    ? `<button type="button" class="secondary" data-calendar-detail-restore="${escapeHtml(eventId)}">${t("Undo exception")}</button>`
    : "";
  document.getElementById("calendar-event-content").innerHTML = `
    <div class="calendar-event-detail">
      <h3>${escapeHtml(event.title)}</h3>
      <p><strong>${event.date}</strong> · ${event.startTime}–${event.endTime}</p>
      ${event.note ? `<p>${escapeHtml(event.note)}</p>` : ""}
      ${event.isLeave ? `<p class="calendar-leave-badge">${t("Leave or holiday")}</p>` : ""}
      ${event.cancelled ? `<p class="calendar-cancelled-badge">${t("Cancelled for this day")}</p>` : ""}
      <div class="actions calendar-event-actions">${actions}${restore}</div>
    </div>`;
  document.getElementById("calendar-event-dialog").showModal();
}

function readPersonalCalendarForm(form) {
  const startTime = form.elements.start_time.value;
  const endTime = form.elements.end_time.value;
  if (!calendarUtils.validateTimeRange(startTime, endTime)) throw new Error(t("End time must be later than start time."));
  const recurrenceRule = form.elements.recurrence_rule.value;
  const recurrenceEndMode = form.elements.recurrence_end_mode.value;
  const weekdays = recurrenceRule === "weekly"
    ? Array.from(form.querySelectorAll('[name="recurrence_weekdays"]:checked')).map(input => Number(input.value))
    : [];
  if (recurrenceRule === "weekly") calendarUtils.normalizeWeekdays(weekdays);
  return {
    id: form.elements.id.value,
    editMode: form.elements.edit_mode.value,
    originalDate: form.elements.original_date.value,
    title: form.elements.title.value.trim(),
    event_type: form.elements.event_type.value,
    start_date: form.elements.start_date.value,
    start_time: startTime,
    end_time: endTime,
    recurrence_rule: recurrenceRule,
    recurrence_weekdays: weekdays,
    recurrence_end_date: recurrenceRule === "weekly" && recurrenceEndMode === "on_date" && form.elements.recurrence_end_date.value
      ? form.elements.recurrence_end_date.value
      : null,
    note: form.elements.note.value.trim(),
    status: "busy",
    is_leave: form.elements.is_leave.checked
  };
}

async function savePersonalCalendarForm(form) {
  const record = readPersonalCalendarForm(form);
  const button = form.querySelector('button[type="submit"]');
  if (button.disabled) return;
  button.disabled = true;
  button.setAttribute("aria-busy", "true");
  try {
    await runCalendarMutation("Schedule saved.", () => writePersonalCalendarRecord(record), () => {
      document.getElementById("personal-calendar-dialog").close();
    });
  } finally {
    button.disabled = false;
    button.removeAttribute("aria-busy");
  }
}

async function writePersonalCalendarRecord(record) {
  // Validate against current rows, not the copy this page loaded earlier.
  if (record.id) await refreshCalendarData();
  const now = new Date().toISOString();
  const existingSeries = data.personalSchedules.find(item => item.id === record.id);
  if (record.id && !existingSeries) throw new Error(t("The schedule series no longer exists."));

  if (record.editMode === "one") {
    const existingException = data.personalScheduleExceptions.find(item =>
      item.series_id === record.id && item.original_date === record.originalDate
    );
    await calendarDataUtils.saveException(supabaseClient, {
      id: existingException?.id || uid("exception"),
      series_id: record.id,
      original_date: record.originalDate,
      exception_type: "modify",
      replacement_title: record.title,
      replacement_start_time: record.start_time,
      replacement_end_time: record.end_time,
      replacement_note: record.note,
      is_leave: record.is_leave,
      updated_at: now
    });
  } else if (record.editMode === "split") {
    const split = calendarUtils.splitSeries(
      existingSeries,
      record.originalDate,
      {
        title: record.title,
        event_type: record.event_type,
        start_time: record.start_time,
        end_time: record.end_time,
        recurrence_rule: record.recurrence_rule,
        recurrence_weekdays: record.recurrence_weekdays,
        recurrence_end_date: record.recurrence_end_date,
        note: record.note
      },
      uid("series")
    );
    await calendarDataUtils.splitSchedule(supabaseClient, existingSeries.id, record.originalDate, split.newSeries);
  } else {
    const row = {
      id: record.id || uid("series"),
      title: record.title,
      event_type: record.event_type,
      start_date: record.start_date,
      start_time: record.start_time,
      end_time: record.end_time,
      recurrence_rule: record.recurrence_rule,
      recurrence_weekdays: record.recurrence_weekdays,
      recurrence_end_date: record.recurrence_end_date,
      note: record.note,
      status: "busy",
      updated_at: now
    };
    if (record.id) {
      calendarUtils.validateExceptionsForSeries(
        { ...existingSeries, ...row },
        data.personalScheduleExceptions
      );
      await calendarDataUtils.updateSeries(supabaseClient, record.id, row);
    } else {
      await calendarDataUtils.insertSeries(supabaseClient, row);
    }
  }
}

// A failed write is thrown to the caller. A failed reload after a successful write is only a
// warning, so that a saved change is never reported as failed and then repeated.
async function runCalendarMutation(successMessage, operation, onWritten = () => {}) {
  showPersistentMessage(t("Saving changes..."), "warning", "calendar");
  try {
    await operation();
  } catch (error) {
    clearPersistentMessage("calendar");
    try {
      await refreshCalendarData();
      renderCalendarIfActive();
    } catch (_refreshError) {
      // The original error is the one to report.
    }
    throw error;
  }
  clearPersistentMessage("calendar");
  onWritten();
  try {
    await refreshCalendarData();
    renderCalendarIfActive();
    showToast(t(successMessage), "success");
  } catch (error) {
    showPersistentMessage(
      `${t("Saved successfully, but the latest lists could not be refreshed:")} ${errorText(error)}`,
      "warning",
      "calendar"
    );
  }
}

function renderCalendarIfActive() {
  if (location.hash.replace("#", "") === "calendar") renderCalendarView();
}

function reportCalendarError(label, error) {
  const message = `${t(label)} ${errorText(error)}`;
  if (isCriticalDataError(error)) showPersistentMessage(message, "error", "calendar");
  else showToast(message, "error");
}

async function cancelCalendarOccurrence(eventId) {
  const event = calendarEventMap.get(eventId);
  if (!event || event.source !== "personal") return;
  await runCalendarMutation("Cancelled this day only.", async () => {
    await refreshCalendarData();
    const existing = data.personalScheduleExceptions.find(item =>
      item.series_id === event.seriesId && item.original_date === event.date
    );
    await calendarDataUtils.saveException(supabaseClient, {
      id: existing?.id || uid("exception"),
      series_id: event.seriesId,
      original_date: event.date,
      exception_type: "cancel",
      replacement_title: null,
      replacement_start_time: null,
      replacement_end_time: null,
      replacement_note: null,
      is_leave: false,
      updated_at: new Date().toISOString()
    });
  });
}

async function loadCurrentSeries(seriesId) {
  await refreshCalendarData();
  const series = data.personalSchedules.find(item => item.id === seriesId);
  if (!series) {
    renderCalendarIfActive();
    throw new Error(t("The schedule series no longer exists."));
  }
  return series;
}

async function stopCalendarOccurrence(eventId) {
  const event = calendarEventMap.get(eventId);
  if (!event || event.source !== "personal" || !event.series) return;
  const stopDate = event.date;
  const series = await loadCurrentSeries(event.seriesId);
  const stop = calendarUtils.stopSeries(series, stopDate);
  const futureExceptions = data.personalScheduleExceptions.filter(item =>
    item.series_id === series.id && item.original_date >= stopDate
  );
  const question = stop.deleteSeries
    ? t("Stop from the first day? This deletes the entire series and its exceptions.")
    : futureExceptions.length
      ? t("Stop repeating from this day? Future exceptions will be deleted permanently.")
      : t("Stop repeating from this day? Earlier occurrences will be kept.");
  if (!confirm(describeCalendarConfirmation(question, series, stopDate, futureExceptions.length))) return;
  await runCalendarMutation(
    stop.deleteSeries ? "Schedule deleted." : "Repeating schedule stopped.",
    () => calendarDataUtils.stopSchedule(
      supabaseClient,
      series.id,
      stopDate,
      stop.deleteSeries || futureExceptions.length > 0
    )
  );
}

function describeCalendarConfirmation(question, series, date, exceptionCount) {
  const lines = [question, "", `${series.title} · ${attendanceUtils.formatAbsenceDate(date)}`];
  if (exceptionCount) {
    lines.push(`${t("Changed or cancelled days that will be removed:")} ${exceptionCount}`);
  }
  return lines.join("\n");
}

async function restoreCalendarException(eventId) {
  const event = calendarEventMap.get(eventId);
  if (!event || event.source !== "personal" || !event.exceptionId) return;
  await runCalendarMutation(
    "Exception restored.",
    () => calendarDataUtils.deleteException(supabaseClient, event.exceptionId)
  );
}

async function deleteCalendarSeries(eventId) {
  const event = calendarEventMap.get(eventId);
  if (!event || event.source !== "personal") return;
  const series = await loadCurrentSeries(event.seriesId);
  const question = series.recurrence_rule === "weekly"
    ? t("Delete the entire repeating series? Other schedules will not be affected.")
    : t("Delete this schedule? Other schedules will not be affected.");
  const exceptionCount = data.personalScheduleExceptions.filter(item => item.series_id === series.id).length;
  if (!confirm(describeCalendarConfirmation(question, series, event.date, exceptionCount))) return;
  await runCalendarMutation(
    "Schedule deleted.",
    () => calendarDataUtils.deleteSeries(supabaseClient, series.id)
  );
}

function formatFeeAmount(amount) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0
  }).format(Number(amount));
}

function formatMonthPeriod(period) {
  return new Intl.DateTimeFormat(language === "vi" ? "vi-VN" : "en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(`${period}-01T00:00:00.000Z`));
}

function formatFeePeriod(period) {
  return formatMonthPeriod(period);
}

function getCurrentFeePeriod() {
  return todayISO().slice(0, 7);
}

function renderFeeDetailItem(label, value, isAmount = false) {
  if (value === undefined || value === null || value === "") return "";
  const displayValue = isAmount ? formatFeeAmount(value) : String(value);
  return `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(displayValue)}</dd></div>`;
}

function renderFeeDetailContent(fee) {
  const student = data.students.find(item => item.id === fee.studentId);
  const classItem = data.classes.find(item => String(item.id) === String(fee.class_id));
  const items = [
    renderFeeDetailItem(t("Student"), student?.name || fee.studentId),
    fee.class_id
      ? renderFeeDetailItem(t("Class"), classItem?.name || fee.class_id)
      : "",
    renderFeeDetailItem(t("Period"), formatFeePeriod(fee.period)),
    renderFeeDetailItem(t("Calculation mode"), { automatic: t("Automatic"), manual: t("Manual") }[fee.calculation_mode] || fee.calculation_mode),
    renderFeeDetailItem(t("Fee type"), { monthly_fixed: t("Monthly fixed"), per_session: t("Per session") }[fee.fee_type] || fee.fee_type),
    renderFeeDetailItem(t("Scheduled sessions"), fee.session_count),
    renderFeeDetailItem(t("Coach rate"), fee.coach_rate, true),
    renderFeeDetailItem(t("Court rate"), fee.court_rate, true),
    renderFeeDetailItem(t("Base fee"), fee.base_amount, true),
    renderFeeDetailItem(t("Credit applied"), fee.credit_applied, true),
    renderFeeDetailItem(t("Credit carried forward"), fee.credit_carried_forward, true),
    renderFeeDetailItem(t("Total due"), fee.amount, true),
    renderFeeDetailItem(t("Status"), t(fee.status))
  ].filter(Boolean).join("");
  const details = fee.calculation_details;
  const detailsText = details === undefined || details === null || details === ""
    ? ""
    : typeof details === "string" ? details : JSON.stringify(details, null, 2);

  return `
    <h2>${escapeHtml(formatFeeMessage("Fee details for {student}", {
      student: student?.name || fee.studentId
    }))}</h2>
    <dl class="fee-detail-list">${items}</dl>
    ${detailsText ? `<section><h3>${t("Calculation details")}</h3><pre>${escapeHtml(detailsText)}</pre></section>` : ""}
    <div class="actions fee-detail-actions">
      <button type="button" class="secondary" data-fee-edit="${escapeHtml(fee.id)}">${t("Edit fee")}</button>
      <button type="button" class="secondary" data-fee-delete="${escapeHtml(fee.id)}">${t("Delete fee")}</button>
    </div>`;
}

function renderFeeEditForm(fee) {
  return `
    <h2>${t("Edit fee")}</h2>
    <form data-fee-edit-form="${escapeHtml(fee.id)}" class="fee-edit-form">
      <label>${t("Fee amount")}
        <input name="amount" type="number" min="0" step="1" inputmode="numeric" required
          value="${escapeHtml(String(fee.amount))}">
      </label>
      <label>${t("Payment status")}
        <select name="status" required>
          <option value="Due" ${fee.status === "Due" ? "selected" : ""}>${t("Due")}</option>
          <option value="Overdue" ${fee.status === "Overdue" ? "selected" : ""}>${t("Overdue")}</option>
          <option value="Paid" ${fee.status === "Paid" ? "selected" : ""}>${t("Paid")}</option>
        </select>
      </label>
      <div class="actions fee-detail-actions">
        <button type="button" data-fee-edit-save="${escapeHtml(fee.id)}">${t("Save changes")}</button>
        <button type="button" class="secondary" data-fee-edit-cancel="${escapeHtml(fee.id)}">${t("Cancel")}</button>
      </div>
    </form>`;
}

function applyFeeListFilters() {
  const period = document.getElementById("fee-period-filter")?.value || "";
  const classId = document.getElementById("fee-class-filter")?.value || "";
  const status = document.getElementById("fee-status-filter")?.value || "";
  const matchingFees = feeUtils.filterFees(data.fees, { period, classId, status });
  const matchingIds = new Set(matchingFees
    .map(fee => String(fee.id)));
  const rows = Array.from(app.querySelectorAll("[data-fee-row]"));
  rows.forEach(row => {
    row.hidden = !matchingIds.has(row.dataset.feeRow);
  });
  const totals = feeUtils.summarizeFeeTotals(data.fees, { period, classId, status });
  const totalElement = document.getElementById("fee-stat-total");
  const paidElement = document.getElementById("fee-stat-collected");
  const unpaidElement = document.getElementById("fee-stat-uncollected");
  if (totalElement) totalElement.textContent = formatFeeAmount(totals.total);
  if (paidElement) paidElement.textContent = formatFeeAmount(totals.paid);
  if (unpaidElement) unpaidElement.textContent = formatFeeAmount(totals.unpaid);
  const emptyRow = document.getElementById("fee-empty-row");
  if (emptyRow) {
    emptyRow.hidden = matchingIds.size > 0;
    emptyRow.querySelector("td").textContent = data.fees.length
      ? t("No fee records match these filters.")
      : t("No fee records yet.");
  }
}

function renderOverview() {
  const requestVersion = ++feesLoadVersion;
  refreshFeeData(requestVersion).then(() => {
    if (requestVersion === feesLoadVersion && location.hash.replace("#", "") === "overview") {
      clearPersistentMessage("fees");
      renderOverviewContent();
    }
  }).catch(error => {
    if (requestVersion !== feesLoadVersion || location.hash.replace("#", "") !== "overview") return;
    showPersistentMessage(`${t("Could not load fees:")} ${errorText(error)}`, "error", "fees");
    renderOverviewContent();
  });
  renderOverviewContent();
}

function renderOverviewContent() {
  const today = calendarUtils.todayInTimeZone();
  const dailySchedule = classScheduleUtils.getDailySchedule(
    data.classes,
    data.classSchedules,
    today,
    currentTimeInTimeZone()
  );
  const locale = language === "vi" ? "vi-VN" : "en-US";
  const dateLabel = formatCalendarDate(calendarUtils.parseDate(today), locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Ho_Chi_Minh"
  });
  const activeStudents = data.students.filter(student => student.learningStatus === "Active");
  const activeStudentClassIds = new Set(activeStudents
    .filter(student => student.classId)
    .map(student => String(student.classId)));
  const activeClasses = data.classes.filter(classItem =>
    activeStudentClassIds.has(String(classItem.id))
  ).length;
  const outstandingFeesList = data.fees
    .filter(fee => fee.status !== "Paid")
    .slice()
    .sort((left, right) => left.period.localeCompare(right.period));
  const outstandingTotal = outstandingFeesList
    .reduce((total, fee) => total + Number(fee.amount), 0);
  const feeMetric = feesLoading
    ? t("Loading...")
    : feesLoadError
      ? t("Unavailable")
      : feesLoaded
        ? formatFeeAmount(outstandingTotal)
        : t("Loading...");
  const nextSession = dailySchedule.nextSession;
  const currentSession = dailySchedule.currentSession;
  const highlightedSession = currentSession || nextSession;
  const scheduleRows = dailySchedule.sessions.map(session => {
    const className = t(session.classItem.name);
    const studentCount = enrolledCount(session.classItem.id);
    const isNext = session === nextSession;
    const statusLabel = session.status === "in-progress"
      ? t("Currently on court")
      : session.status === "completed"
        ? t("Completed")
        : t("Upcoming");
    const statusClass = session.status === "in-progress"
      ? "is-current"
      : session.status === "completed"
        ? "is-completed"
        : "is-upcoming";
    return `
      <a class="dashboard-session${isNext ? " is-next" : ""}" href="#attendance"
        aria-label="${escapeHtml(t("Manage absences"))}: ${escapeHtml(className)}, ${session.startTime}–${session.endTime}">
        <time class="dashboard-session-time">${session.startTime}<span>${session.endTime}</span></time>
        <span class="dashboard-session-main">
          <strong>${escapeHtml(className)}</strong>
          <small>${studentCount} / ${escapeHtml(session.classItem.capacity)} ${t("students")}</small>
        </span>
        <span class="dashboard-session-status ${statusClass}">${isNext && session.status === "upcoming" ? t("Next class") : statusLabel}</span>
      </a>`;
  }).join("");
  const scheduleContent = dailySchedule.sessions.length
    ? `<div class="dashboard-session-list">${scheduleRows}</div>`
    : "";
  const courtHero = renderCourtHero(highlightedSession, currentSession ? nextSession : null, dailySchedule.sessions.length);
  const attentionContent = feesLoading
    ? `<p class="dashboard-empty-state">${t("Loading fee data...")}</p>`
    : feesLoadError
      ? `<p class="dashboard-empty-state">${escapeHtml(`${t("Could not load fees:")} ${errorText(feesLoadError)}`)}</p>`
      : !feesLoaded
        ? `<p class="dashboard-empty-state">${t("Loading fee data...")}</p>`
        : outstandingFeesList.length
          ? `<div class="dashboard-attention-count">${outstandingFeesList.length} ${t("Fees to review")}</div>
           <div class="dashboard-attention-list">${outstandingFeesList.slice(0, 3).map(fee => {
             const student = getStudent(fee.studentId);
             const studentName = student?.name || fee.studentId || t("Unknown student");
             const statusClass = fee.status === "Overdue" ? "is-overdue" : "is-due";
             return `<a class="dashboard-attention-item" href="#fees">
               <span class="dashboard-attention-item-main">
                 <strong>${escapeHtml(studentName)}</strong>
                 <small>${escapeHtml(formatFeePeriod(fee.period))} · ${escapeHtml(formatFeeAmount(fee.amount))}</small>
               </span>
               <span class="dashboard-fee-status ${statusClass}">${escapeHtml(t(fee.status))}</span>
             </a>`;
           }).join("")}</div>`
          : `<div class="dashboard-empty-state">
             <strong>${t("No unpaid fees need attention.")}</strong>
           </div>`;
  const classCollator = new Intl.Collator(language === "vi" ? "vi" : "en", { sensitivity: "base" });
  const classItems = data.classes.slice()
    .sort((left, right) => classCollator.compare(String(left.name || ""), String(right.name || "")))
    .slice(0, 4);
  const classOverview = classItems.map(classItem => {
    const count = enrolledCount(classItem.id);
    const capacity = Number(classItem.capacity);
    const isFull = capacity > 0 && count >= capacity;
    const schedules = classScheduleUtils.sortSchedules(
      data.classSchedules.filter(schedule => schedule.class_id === classItem.id)
    );
    const scheduleList = schedules.length
      ? schedules.map(schedule => {
          const day = classScheduleUtils.WEEKDAY_CODES[schedule.weekday - 1];
          const startTime = classScheduleUtils.formatStoredTime(schedule.start_time);
          return `<span class="dashboard-schedule-chip">${escapeHtml(t(day))} ${startTime}–${endTime(startTime, schedule.duration_minutes)}</span>`;
        }).join("")
      : `<span class="dashboard-schedule-missing">${t("No saved sessions.")}</span>`;
    return `<article class="dashboard-class-item">
      <div class="dashboard-class-heading">
        <a href="#classes" class="dashboard-class-name">${escapeHtml(t(classItem.name))}</a>
        <span class="dashboard-class-status ${isFull ? "is-full" : "is-open"}">${isFull ? t("Full") : t("Open")}</span>
      </div>
      <p class="dashboard-class-capacity">${count} / ${escapeHtml(classItem.capacity)} ${t("students")}</p>
      <div class="dashboard-schedule-chips">${scheduleList}</div>
      <a href="#attendance" class="dashboard-attendance-link">${t("Manage absences")}</a>
    </article>`;
  }).join("");

  app.innerHTML = `
    <header class="dashboard-welcome">
      <div class="dashboard-welcome-copy">
        <p class="dashboard-date">${escapeHtml(dateLabel)}</p>
        <h1>${t("Hi Thien")}</h1>
        <p class="dashboard-tagline">${t("Ready for another day on court?")}</p>
      </div>
      <div class="dashboard-welcome-actions">
        <a class="dashboard-button dashboard-button-primary" href="#calendar">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M16 3v4M8 3v4M3 10h18"></path></svg>
          <span>${t("Open My Calendar")}</span>
        </a>
        <button class="dashboard-button dashboard-button-secondary" type="button" data-add-student>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M19 8v6M22 11h-6"></path></svg>
          <span>${t("Add student")}</span>
        </button>
      </div>
    </header>
    <div class="dashboard-grid">
      <section class="dashboard-card dashboard-today" aria-labelledby="dashboard-today-title">
        <div class="dashboard-card-heading">
          <h2 id="dashboard-today-title">${t("Today's schedule")}</h2>
          <span class="dashboard-remaining-count">${dailySchedule.remainingCount} ${t("Classes remaining")}</span>
        </div>
        ${courtHero}
        ${renderDayLine(dailySchedule.sessions)}
        ${scheduleContent}
      </section>
      <section class="dashboard-stats" aria-label="${t("Club summary")}">
        <a class="dashboard-stat-card" href="#students">
          <span class="dashboard-stat-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M20 8v6M23 11h-6"></path></svg>
          </span>
          <span class="dashboard-stat-label">${t("Active students")}</span>
          <strong>${activeStudents.length}</strong>
        </a>
        <a class="dashboard-stat-card" href="#classes" title="${t("Classes with active students")}">
          <span class="dashboard-stat-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 10h.01M15 10h.01M9 14h.01M15 14h.01"></path></svg>
          </span>
          <span class="dashboard-stat-label">${t("Active classes")}</span>
          <strong>${activeClasses}</strong>
          <small>${t("Classes with active students")}</small>
        </a>
        <a class="dashboard-stat-card dashboard-stat-fees" href="#fees">
          <span class="dashboard-stat-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 10h18M7 15h3"></path></svg>
          </span>
          <span class="dashboard-stat-label">${t("Outstanding fees")}</span>
          <strong>${escapeHtml(feeMetric)}</strong>
          <small>${feesLoaded && !feesLoadError ? `${outstandingFeesList.length} ${t("Fees to review")}` : ""}</small>
        </a>
        <a class="dashboard-stat-card" href="#classes">
          <span class="dashboard-stat-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2"></rect><path d="M8 2v4M16 2v4M3 9h18M8 13h3M8 17h7"></path></svg>
          </span>
          <span class="dashboard-stat-label">${t("Total classes")}</span>
          <strong>${data.classes.length}</strong>
        </a>
      </section>
      <section class="dashboard-card dashboard-attention" aria-labelledby="dashboard-attention-title">
        <div class="dashboard-card-heading">
          <h2 id="dashboard-attention-title">${t("Needs attention")}</h2>
        </div>
        ${attentionContent}
      </section>
      <section class="dashboard-card dashboard-class-overview" aria-labelledby="dashboard-classes-title">
        <div class="dashboard-card-heading">
          <h2 id="dashboard-classes-title">${t("Class overview")}</h2>
          <a href="#classes" class="dashboard-view-all">${t("View all classes")}</a>
        </div>
        ${classItems.length
          ? `<div class="dashboard-class-grid">${classOverview}</div>`
          : `<div class="dashboard-empty-state"><strong>${t("No classes yet.")}</strong></div>`}
      </section>
    </div>`;
}

function renderStudents(search = studentSearch, classFilter = studentClassFilter, statusFilter = studentStatusFilter) {
  studentSearch = search;
  studentClassFilter = classFilter;
  studentStatusFilter = statusFilter;
  const classFilterValues = new Set(data.classes.map(item => `class:${item.id}`));
  if (studentClassFilter && studentClassFilter !== UNASSIGNED_CLASS_FILTER && !classFilterValues.has(studentClassFilter)) {
    studentClassFilter = "";
  }
  if (!["", "Active", "Paused", "Inactive"].includes(studentStatusFilter)) studentStatusFilter = "";

  const normalized = studentSearch.trim().toLowerCase();
  const students = data.students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(normalized) ||
      (typeof student.phone === "string" && student.phone.toLowerCase().includes(normalized));
    const matchesClass = !studentClassFilter ||
      (studentClassFilter === UNASSIGNED_CLASS_FILTER
        ? !student.classId
        : studentClassFilter === `class:${student.classId}`);
    const matchesStatus = !studentStatusFilter || student.learningStatus === studentStatusFilter;
    return matchesSearch && matchesClass && matchesStatus;
  });
  const totalCount = data.students.length;
  const activeCount = data.students.filter(student => student.learningStatus === "Active").length;
  const pausedCount = data.students.filter(student => student.learningStatus === "Paused").length;
  const inactiveCount = data.students.filter(student => student.learningStatus === "Inactive").length;
  const classOptions = data.classes.map(item => {
    const filterValue = `class:${item.id}`;
    return `<option value="${escapeHtml(filterValue)}" ${filterValue === studentClassFilter ? "selected" : ""}>${escapeHtml(t(item.name))}</option>`;
  }).join("");
  const renderStudentActions = student => `<div class="actions student-actions">
    <button type="button" class="secondary" data-edit-student="${escapeHtml(student.id)}" aria-label="${t("Edit")} ${escapeHtml(student.name)}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"></path><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"></path></svg>
      <span>${t("Edit")}</span>
    </button>
    <button type="button" class="contrast" data-delete-student="${escapeHtml(student.id)}" aria-label="${t("Delete")} ${escapeHtml(student.name)}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18"></path><path d="M8 6V4h8v2"></path><path d="m19 6-1 14H6L5 6"></path><path d="M10 11v5M14 11v5"></path></svg>
      <span>${t("Delete")}</span>
    </button>
  </div>`;
  const rows = students.map(student => {
    const studentClass = getClass(student.classId);
    const phone = typeof student.phone === "string" ? student.phone : "";
    const learningStatus = ["Active", "Paused", "Inactive"].includes(student.learningStatus)
      ? student.learningStatus
      : "";
    const statusClass = learningStatus === "Active"
      ? "active"
      : learningStatus === "Paused"
        ? "paused"
        : learningStatus === "Inactive"
          ? "inactive"
          : "learning-unknown";
    const phoneCell = phone
      ? `<button type="button" class="phone-copy" data-copy-student="${escapeHtml(student.id)}" aria-label="${t("Copy phone number")}">${escapeHtml(phone)}</button>`
      : "-";
    return `<tr>
      <td><span class="student-name"><span class="avatar" aria-hidden="true">${escapeHtml(initials(student.name))}</span><strong>${escapeHtml(student.name)}</strong></span></td>
      <td>${phoneCell}</td>
      <td>${escapeHtml(studentClass ? t(studentClass.name) : t("Not enrolled"))}</td>
      <td><span class="status ${statusClass}">${t(learningStatus || "Not set")}</span></td>
      <td>${renderStudentActions(student)}</td>
    </tr>`;
  }).join("");
  const studentCards = students.map(student => {
    const studentClass = getClass(student.classId);
    const phone = typeof student.phone === "string" ? student.phone : "";
    const learningStatus = ["Active", "Paused", "Inactive"].includes(student.learningStatus)
      ? student.learningStatus
      : "";
    const statusClass = learningStatus === "Active"
      ? "active"
      : learningStatus === "Paused"
        ? "paused"
        : learningStatus === "Inactive"
          ? "inactive"
          : "learning-unknown";
    const phoneValue = phone
      ? `<button type="button" class="phone-copy" data-copy-student="${escapeHtml(student.id)}" aria-label="${t("Copy phone number")}: ${escapeHtml(student.name)}">${escapeHtml(phone)}</button>`
      : "-";
    return `<li class="student-card">
      <div class="student-card-heading">
        <span class="student-name"><span class="avatar" aria-hidden="true">${escapeHtml(initials(student.name))}</span><strong>${escapeHtml(student.name)}</strong></span>
        <span class="status ${statusClass}">${t(learningStatus || "Not set")}</span>
      </div>
      <dl class="student-card-details">
        <div><dt>${t("Enrolled class")}</dt><dd>${escapeHtml(studentClass ? t(studentClass.name) : t("Not enrolled"))}</dd></div>
        <div><dt>${t("Phone number")}</dt><dd>${phoneValue}</dd></div>
      </dl>
      ${renderStudentActions(student)}
    </li>`;
  }).join("");
  const emptyMessage = data.students.length ? t("No matching students found.") : t("No students found.");

  app.innerHTML = `
    <section class="page-heading student-page-heading">
      <div><h1>${t("Students")}</h1><p class="page-count">${totalCount} ${t("Students")}</p></div>
      <button type="button" class="student-add-button" data-add-student>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>
        <span>${t("Add student")}</span>
      </button>
    </section>
    <section class="student-stats" aria-label="${t("Student statistics")}">
      <div class="student-stat"><span>${t("Total students")}</span><strong>${totalCount}</strong></div>
      <div class="student-stat active"><span>${t("Active")}</span><strong>${activeCount}</strong></div>
      <div class="student-stat paused"><span>${t("Paused")}</span><strong>${pausedCount}</strong></div>
      <div class="student-stat inactive"><span>${t("Inactive")}</span><strong>${inactiveCount}</strong></div>
    </section>
    <div class="student-filters">
      <label class="student-search" for="student-search">${t("Search")}
        <input id="student-search" type="search" value="${escapeHtml(studentSearch)}" placeholder="${t("Name or phone")}">
      </label>
      <label for="student-class-filter">${t("Filter by class")}
        <select id="student-class-filter">
          <option value="" ${studentClassFilter === "" ? "selected" : ""}>${t("All classes")}</option>
          ${classOptions}
          <option value="${UNASSIGNED_CLASS_FILTER}" ${studentClassFilter === UNASSIGNED_CLASS_FILTER ? "selected" : ""}>${t("No class")}</option>
        </select>
      </label>
      <label for="student-status-filter">${t("Filter by learning status")}
        <select id="student-status-filter">
          <option value="" ${studentStatusFilter === "" ? "selected" : ""}>${t("All statuses")}</option>
          ${["Active", "Paused", "Inactive"].map(status =>
            `<option value="${status}" ${studentStatusFilter === status ? "selected" : ""}>${t(status)}</option>`
          ).join("")}
        </select>
      </label>
      <button type="button" class="secondary student-filter-reset" data-reset-student-filters>${t("Reset filters")}</button>
    </div>
    <section class="panel student-panel" aria-label="${t("Students")}">
      <div class="table-wrap student-table-wrap"><table class="student-table">
        <thead><tr><th>${t("Full name")}</th><th>${t("Phone number")}</th><th>${t("Enrolled class")}</th><th>${t("Learning status")}</th><th>${t("Actions")}</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="5" class="empty-state">${emptyMessage}</td></tr>`}</tbody>
      </table></div>
      <ul class="student-card-list">${studentCards || `<li class="empty-state">${emptyMessage}</li>`}</ul>
    </section>`;

  document.getElementById("student-search").addEventListener("input", event => {
    const cursorStart = event.target.selectionStart;
    const cursorEnd = event.target.selectionEnd;
    renderStudents(event.target.value, studentClassFilter, studentStatusFilter);
    const updatedSearch = document.getElementById("student-search");
    updatedSearch.focus();
    if (cursorStart !== null && cursorEnd !== null) updatedSearch.setSelectionRange(cursorStart, cursorEnd);
  });
  document.getElementById("student-class-filter").addEventListener("change", event =>
    renderStudents(studentSearch, event.target.value, studentStatusFilter)
  );
  document.getElementById("student-status-filter").addEventListener("change", event =>
    renderStudents(studentSearch, studentClassFilter, event.target.value)
  );
}

function openStudentDeleteDialog(studentId) {
  const student = getStudent(studentId);
  if (!student) return;

  pendingStudentDeleteId = student.id;
  document.getElementById("student-delete-name").textContent = student.name;
  document.getElementById("student-delete-dialog").showModal();
}

function renderClasses(search = classSearch, weekdayFilter = classWeekdayFilter) {
  classSearch = search;
  classWeekdayFilter = weekdayFilter;
  const classes = classScheduleUtils.filterClasses(
    data.classes,
    data.classSchedules,
    classSearch,
    classWeekdayFilter,
    item => `${item.name || ""} ${t(item.name)} ${item.coach || ""} ${t(item.coach)}`
  );
  const cards = classes.map(item => {
    const count = enrolledCount(item.id);
    const capacity = Number(item.capacity);
    const full = count >= capacity;
    const schedules = classScheduleUtils.sortSchedules(
      data.classSchedules.filter(schedule => schedule.class_id === item.id)
    );
    const scheduleList = schedules.length
      ? `<div class="class-schedule-chips">${schedules.map(schedule => {
          const day = language === "vi"
            ? (schedule.weekday === 7 ? "CN" : `T${schedule.weekday + 1}`)
            : classScheduleUtils.WEEKDAY_CODES[schedule.weekday - 1];
          const startTime = classScheduleUtils.formatStoredTime(schedule.start_time);
          const timeRange = `${startTime}–${endTime(startTime, schedule.duration_minutes)}`;
          return `<span class="class-schedule-chip"><strong>${escapeHtml(t(day))}</strong><span aria-hidden="true">·</span><time>${escapeHtml(timeRange)}</time></span>`;
        }).join("")}</div>`
      : `<p class="class-schedule-missing">${t("No saved sessions.")}</p>`;
    return `<article class="class-card">
      <header class="class-card-header">
        <button type="button" class="class-name-link" data-class-details="${escapeHtml(item.id)}" aria-label="${t("View class details")}: ${escapeHtml(t(item.name))}">${escapeHtml(t(item.name))}</button>
        <span class="class-capacity-status ${full ? "is-full" : "is-available"}">${full ? t("Full") : t("Available")}</span>
      </header>
      <p class="class-card-coach">${escapeHtml(t(item.coach))}</p>
      <div class="class-card-capacity">
        <div class="class-card-capacity-label"><strong>${count} / ${Number.isFinite(capacity) ? capacity : 0}</strong><span>${t("students")}</span></div>
        ${renderCapacity(count, capacity)}
      </div>
      <section class="class-card-schedule" aria-label="${t("Schedule")}">
        <h3>${t("Schedule")}</h3>
        ${scheduleList}
      </section>
      <div class="actions class-card-actions">
        <button type="button" class="secondary" data-edit-class="${escapeHtml(item.id)}" aria-label="${t("Edit")} ${escapeHtml(t(item.name))}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"></path><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"></path></svg>
          <span>${t("Edit")}</span>
        </button>
        <button type="button" class="contrast" data-delete-class="${escapeHtml(item.id)}" aria-label="${t("Delete")} ${escapeHtml(t(item.name))}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18"></path><path d="M8 6V4h8v2"></path><path d="m19 6-1 14H6L5 6"></path><path d="M10 11v5M14 11v5"></path></svg>
          <span>${t("Delete")}</span>
        </button>
      </div>
    </article>`;
  }).join("");
  const emptyMessage = data.classes.length ? t("No matching classes found.") : t("No classes yet.");

  app.innerHTML = `
    <section class="page-heading class-page-heading">
      <div><h1>${t("Classes")}</h1><p class="page-count">${data.classes.length} ${t("Classes")}</p></div>
      <button type="button" class="class-add-button" data-add-class>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>
        <span>${t("Add class")}</span>
      </button>
    </section>
    <div class="class-filters">
      <label class="class-search" for="class-search">${t("Search classes")}
        <input id="class-search" type="search" value="${escapeHtml(classSearch)}" placeholder="${t("Class name or coach")}">
      </label>
      <label for="class-weekday-filter">${t("Filter by weekday")}
        <select id="class-weekday-filter">
          <option value="" ${classWeekdayFilter === "" ? "selected" : ""}>${t("All days")}</option>
          ${classScheduleUtils.WEEKDAY_CODES.map((day, index) =>
            `<option value="${index + 1}" ${classWeekdayFilter === String(index + 1) ? "selected" : ""}>${t(day)}</option>`
          ).join("")}
        </select>
      </label>
      <button type="button" class="secondary class-filter-reset" data-reset-class-filters>${t("Reset class filters")}</button>
    </div>
    <section class="class-card-grid" aria-label="${t("Classes")}">
      ${cards || `<div class="empty-state class-empty-state">${emptyMessage}</div>`}
    </section>`;

  document.getElementById("class-search").addEventListener("input", event => {
    const cursorStart = event.target.selectionStart;
    const cursorEnd = event.target.selectionEnd;
    renderClasses(event.target.value, classWeekdayFilter);
    const updatedSearch = document.getElementById("class-search");
    updatedSearch.focus();
    if (cursorStart !== null && cursorEnd !== null) updatedSearch.setSelectionRange(cursorStart, cursorEnd);
  });
  document.getElementById("class-weekday-filter").addEventListener("change", event =>
    renderClasses(classSearch, event.target.value)
  );
  document.querySelector("[data-reset-class-filters]").addEventListener("click", () =>
    renderClasses("", "")
  );
}

function openClassDetailsDialog(classId) {
  const classItem = getClass(classId);
  if (!classItem) return;

  const dialog = document.getElementById("class-details-dialog");
  dialog.dataset.classId = classItem.id;
  const students = data.students.filter(student => student.classId === classItem.id);
  const schedules = classScheduleUtils.sortSchedules(
    data.classSchedules.filter(schedule => schedule.class_id === classItem.id)
  );
  const capacity = Number(classItem.capacity);
  const availableSpots = Math.max(0, capacity - students.length);
  const scheduleRows = schedules.map(schedule => {
    const day = classScheduleUtils.WEEKDAY_CODES[schedule.weekday - 1];
    const startTime = classScheduleUtils.formatStoredTime(schedule.start_time);
    const timeRange = `${startTime}–${endTime(startTime, schedule.duration_minutes)}`;
    return `<li>${escapeHtml(t(day))} ${escapeHtml(timeRange)} (${t(`${schedule.duration_minutes} minutes`)})</li>`;
  }).join("");
  const studentRows = students.map(student => {
    const learningStatus = ["Active", "Paused", "Inactive"].includes(student.learningStatus)
      ? student.learningStatus
      : "Not set";
    const statusClass = learningStatus === "Not set" ? "learning-unknown" : learningStatus.toLowerCase();
    return `<li class="class-detail-student">
      <strong>${escapeHtml(student.name)}</strong>
      <span class="status ${statusClass}">${t(learningStatus)}</span>
    </li>`;
  }).join("");

  document.getElementById("class-details-content").innerHTML = `
    <div class="class-detail-summary">
      <p><span>${t("Class")}</span><strong>${escapeHtml(t(classItem.name))}</strong></p>
      <p><span>${t("Coach")}</span><strong>${escapeHtml(t(classItem.coach))}</strong></p>
      <p><span>${t("Capacity")}</span><strong>${students.length} / ${Number.isFinite(capacity) ? capacity : 0}</strong></p>
      <p><span>${t("Available spots")}</span><strong>${availableSpots}</strong></p>
    </div>
    <section class="class-detail-section">
      <h3>${t("Class sessions")}</h3>
      ${scheduleRows
        ? `<ul class="class-detail-sessions">${scheduleRows}</ul>`
        : `<p class="class-schedule-missing">${t("No saved sessions.")}</p>`}
    </section>
    <section class="class-detail-section">
      <h3>${t("Students in class")}</h3>
      ${studentRows
        ? `<ul class="class-detail-students">${studentRows}</ul>`
        : `<p class="empty-state">${t("No students are enrolled in this class.")}</p>`}
    </section>`;
  if (!dialog.open) dialog.showModal();
}

function renderAttendance(
  selectedClassId = attendanceSelectedClassId,
  selectedDate = attendanceSelectedDate || todayISO()
) {
  selectedDate = selectedDate || todayISO();
  attendanceSelectedDate = selectedDate;
  attendanceSelectedClassId = selectedClassId || "";

  app.innerHTML = `
    ${renderAttendanceHeading()}
    <section class="panel"><p class="empty-state">${t("Loading absences from Supabase...")}</p></section>`;

  refreshAttendanceData().then(() => {
    if (location.hash.replace("#", "") !== "attendance") return;
    clearPersistentMessage("attendance");
    renderAttendanceView(selectedClassId, selectedDate);
  }).catch(error => {
    if (location.hash.replace("#", "") !== "attendance") return;
    const message = `${t("Could not load absences:")} ${errorText(error)}`;
    showPersistentMessage(message, "error", "attendance");
    app.innerHTML = `
      ${renderAttendanceHeading()}
      <section class="panel">
        <p class="empty-state">${escapeHtml(message)}</p>
        <div class="actions" style="justify-content:center;padding-bottom:1rem">
          <button type="button" data-retry-attendance data-class-id="${escapeHtml(selectedClassId)}" data-date="${escapeHtml(selectedDate)}">${t("Retry")}</button>
        </div>
      </section>`;
  });
}

function renderAttendanceHeading() {
  const selectedDate = attendanceSelectedDate || todayISO();
  const parsedDate = calendarUtils.parseDate(selectedDate);
  const dateLabel = parsedDate
    ? formatCalendarDate(parsedDate, language === "vi" ? "vi-VN" : "en-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Ho_Chi_Minh"
      })
    : selectedDate;
  return `
    <section class="page-heading attendance-page-heading">
      <div>
        <h1>${t("Attendance")}</h1>
        <p><time datetime="${escapeHtml(selectedDate)}">${escapeHtml(dateLabel)}</time></p>
      </div>
      <button type="button" class="secondary attendance-summary-button" data-open-absence-summary>
        <svg class="button-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3v18h18M7 14l4-4 4 3 6-7"></path><path d="M17 6h4v4"></path></svg>
        ${t("Absence summary")}
      </button>
    </section>`;
}

function renderAttendanceView(
  selectedClassId = attendanceSelectedClassId,
  selectedDate = attendanceSelectedDate || todayISO()
) {
  selectedDate = selectedDate || todayISO();
  const scheduledClasses = classScheduleUtils.getClassesScheduledOnDate(
    data.classes,
    data.classSchedules,
    selectedDate
  );
  if (!scheduledClasses.some(item => item.id === selectedClassId)) selectedClassId = "";
  attendanceSelectedDate = selectedDate;
  attendanceSelectedClassId = selectedClassId;
  const visibleClasses = selectedClassId
    ? scheduledClasses.filter(item => item.id === selectedClassId)
    : scheduledClasses;
  const classSections = visibleClasses.map(classItem => {
    const schedule = data.classSchedules.find(item =>
      item.class_id === classItem.id &&
      classScheduleUtils.isScheduledOnDate([item], classItem.id, selectedDate)
    );
    const startTime = classScheduleUtils.formatStoredTime(schedule.start_time);
    const timeRange = `${startTime}–${endTime(startTime, schedule.duration_minutes)}`;
    const students = data.students.filter(student => student.classId === classItem.id);
    const rows = students.map(student =>
      renderAttendanceStudentRow(student, classItem.id, selectedDate)
    ).join("");

    return `<section class="panel absence-class-panel">
      <div class="absence-class-heading">
        <div class="absence-class-title">
          <h2>${escapeHtml(t(classItem.name))}</h2>
          <span>${escapeHtml(timeRange)}</span>
        </div>
        <span class="absence-class-count">${students.length} ${t("students")}</span>
      </div>
      ${rows
        ? `<ul class="absence-list">${rows}</ul>`
        : `<p class="empty-state">${t("No students are enrolled in this class.")}</p>`}
    </section>`;
  }).join("");

  app.innerHTML = `
    ${renderAttendanceHeading()}
    <div class="toolbar attendance-filters">
      <label>${t("Date")}
        <input id="attendance-date" type="date" value="${escapeHtml(selectedDate)}">
      </label>
      <label>${t("Class")}
        <select id="attendance-class" ${scheduledClasses.length ? "" : "disabled"}>
          <option value="" ${selectedClassId ? "" : "selected"}>${t("All classes")}</option>
          ${scheduledClasses.map(item => `<option value="${escapeHtml(item.id)}" ${item.id === selectedClassId ? "selected" : ""}>${escapeHtml(t(item.name))}</option>`).join("")}
        </select>
      </label>
    </div>
    ${scheduledClasses.length
      ? `<div class="absence-class-list">${classSections}</div>`
      : `<p class="absence-schedule-note" role="status">${t("No classes on selected date.")}</p>`}`;

  document.getElementById("attendance-class")?.addEventListener("change", event =>
    renderAttendanceView(event.target.value, document.getElementById("attendance-date").value)
  );
  document.getElementById("attendance-date").addEventListener("change", event =>
    renderAttendanceView("", event.target.value)
  );
}

function renderAttendanceStudentRow(student, classId, selectedDate) {
  const record = attendanceUtils.findAttendanceRecord(
    data.attendance,
    classId,
    selectedDate,
    student.id
  );
  const isAbsent = record?.status === "Absent";
  const status = record?.status || "No absence recorded";
  const statusClass = isAbsent ? "absent" : record?.status === "Present" ? "present" : "not-marked";
  const action = isAbsent
    ? `<button type="button" class="secondary absence-action" data-absence-action="${escapeHtml(student.id)}" data-class-id="${escapeHtml(classId)}" data-date="${escapeHtml(selectedDate)}" aria-label="${t("Cancel record")} ${escapeHtml(student.name)}">${t("Cancel record")}</button>`
    : record
      ? `<button type="button" class="secondary absence-action" disabled>${t("Existing attendance record preserved")}</button>`
      : `<button type="button" class="absence-action" data-absence-action="${escapeHtml(student.id)}" data-class-id="${escapeHtml(classId)}" data-date="${escapeHtml(selectedDate)}" aria-label="${t("Record absence")} ${escapeHtml(student.name)}">${t("Record absence")}</button>`;
  return `<li class="absence-row" data-class-id="${escapeHtml(classId)}" data-student-id="${escapeHtml(student.id)}">
    <div class="absence-student">
      <strong>${escapeHtml(student.name)}</strong>
      <span class="status ${statusClass}">${escapeHtml(t(status))}</span>
    </div>
    ${action}
  </li>`;
}

const absencePending = new Set();
const absenceCooldown = new Map();

// Records (absent = true) or removes one absence. undo holds the record id involved in the
// action being reversed, so that Undo never touches anything saved since.
async function saveAbsence(button, target, absent, undo = null) {
  const { classId, studentId, date } = target;
  const key = `${classId}|${studentId}|${date}`;
  if (absencePending.has(key)) return;
  const existing = attendanceUtils.findAttendanceRecord(data.attendance, classId, date, studentId);
  const stale = absent
    ? Boolean(existing)
    : existing?.status !== "Absent" || (undo && existing.id !== undo.id);
  if (stale) {
    if (undo) showToast(t("Nothing to undo. The record has already changed."), "error");
    return;
  }
  if (absent && !classScheduleUtils.isScheduledOnDate(data.classSchedules, classId, date)) {
    showToast(t("Could not save absence because the class is not scheduled on this date."), "error");
    return;
  }

  const record = absent ? { id: undo?.id || uid("a"), classId, date, studentId, status: "Absent" } : existing;
  const redraw = () => redrawAttendanceStudentRow(classId, studentId, date);
  let saved = false;
  absencePending.add(key);
  try {
    saved = absent
      ? await runCoreMutation(
        button,
        "Could not save absence:",
        "Absence saved in Supabase.",
        async () => {
          const { data: schedules, error } = await supabaseClient
            .from("class_schedules")
            .select("id,class_id,weekday,start_time,duration_minutes")
            .eq("class_id", classId);
          if (error) throw error;
          if (!Array.isArray(schedules)) {
            throw new Error(t("Supabase returned an unexpected class schedule response."));
          }

          const currentSchedules = classScheduleUtils.validateStoredSchedules(
            schedules,
            new Set(data.classes.map(item => item.id))
          );
          data.classSchedules = [
            ...data.classSchedules.filter(item => item.class_id !== classId),
            ...currentSchedules
          ];
          if (!classScheduleUtils.isScheduledOnDate(currentSchedules, classId, date)) {
            throw new Error(t("Could not save absence because the class is not scheduled on this date."));
          }

          return {
            data: await attendanceUtils.insertAbsence(supabaseClient, record),
            error: null
          };
        },
        result => upsertLoadedRecord("attendance", result),
        refreshAttendanceData,
        redraw
      )
      : await runCoreMutation(
        button,
        "Could not cancel absence:",
        "Absence record removed from Supabase.",
        () => attendanceUtils.deleteAbsence(supabaseClient, record)
          .then(result => ({ data: result, error: null })),
        result => {
          data.attendance = data.attendance.filter(item => item.id !== result.id);
        },
        refreshAttendanceData,
        redraw
      );
  } finally {
    absencePending.delete(key);
    absenceCooldown.set(key, Date.now() + 700);
  }
  if (!saved || undo) return;

  const name = data.students.find(item => item.id === studentId)?.name || "";
  showToast(
    t(absent ? "Absence recorded for {name}." : "Absence removed for {name}.").replace("{name}", () => name),
    "success",
    { label: t("Undo"), run: undoButton => saveAbsence(undoButton, target, !absent, { id: record.id }) }
  );
}

function redrawAttendanceStudentRow(classId, studentId, selectedDate) {
  if (location.hash.replace("#", "") !== "attendance" ||
      document.getElementById("attendance-date")?.value !== selectedDate) return;
  const row = Array.from(app.querySelectorAll(".absence-row")).find(item =>
    item.dataset.classId === classId && item.dataset.studentId === studentId
  );
  const student = data.students.find(item => item.id === studentId);
  if (row && student) row.outerHTML = renderAttendanceStudentRow(student, classId, selectedDate);
}

function renderAbsenceSummary(filters = {}) {
  const now = new Date();
  const monthValue = filters.month === undefined
    ? String(now.getMonth() + 1)
    : String(filters.month);
  const yearValue = filters.year === undefined
    ? String(now.getFullYear())
    : String(filters.year);
  const month = Number(monthValue);
  const year = Number(yearValue);
  const classId = filters.classId || "";
  const requestVersion = ++absenceSummaryLoadVersion;
  clearPersistentMessage("absence-summary");
  const monthOptions = Array.from({ length: 12 }, (_, index) => {
    const optionMonth = index + 1;
    const label = new Intl.DateTimeFormat(language === "vi" ? "vi-VN" : "en-US", {
      month: "long",
      timeZone: "UTC"
    }).format(new Date(Date.UTC(2020, index, 15, 12)));
    const value = String(optionMonth).padStart(2, "0");
    return `<option value="${value}" ${optionMonth === month ? "selected" : ""}>${escapeHtml(label)}</option>`;
  }).join("");

  app.innerHTML = `
    <section class="page-heading absence-summary-heading">
      <div>
        <h1>${t("Monthly absence summary")}</h1>
        <p>${escapeHtml(
          Number.isInteger(month) && month >= 1 && month <= 12 &&
          Number.isInteger(year) && year >= 1 && year <= 9999
            ? formatMonthPeriod(`${year}-${String(month).padStart(2, "0")}`)
            : `${monthValue}/${yearValue}`
        )}</p>
      </div>
      <button type="button" class="secondary" data-back-attendance>${t("Back to absences")}</button>
    </section>
    <div class="toolbar absence-summary-filters">
      <label for="absence-summary-month">${t("Month")}
        <select id="absence-summary-month">${monthOptions}</select>
      </label>
      <label for="absence-summary-year">${t("Year")}
        <input id="absence-summary-year" type="number" min="1" max="9999" step="1" value="${escapeHtml(yearValue)}">
      </label>
      <label for="absence-summary-class">${t("Class")}
        <select id="absence-summary-class">
          <option value="" ${classId === "" ? "selected" : ""}>${t("All classes")}</option>
          ${data.classes.map(item =>
            `<option value="${escapeHtml(item.id)}" ${item.id === classId ? "selected" : ""}>${escapeHtml(t(item.name))}</option>`
          ).join("")}
        </select>
      </label>
    </div>
    <div id="absence-summary-results" aria-live="polite">
      <section class="panel"><p class="empty-state">${t("Loading absence summary...")}</p></section>
    </div>`;

  const readFilters = () => ({
    month: document.getElementById("absence-summary-month").value,
    year: document.getElementById("absence-summary-year").value,
    classId: document.getElementById("absence-summary-class").value
  });
  const onFilterChange = () => renderAbsenceSummary(readFilters());
  document.getElementById("absence-summary-month").addEventListener("change", onFilterChange);
  document.getElementById("absence-summary-year").addEventListener("change", onFilterChange);
  document.getElementById("absence-summary-class").addEventListener("change", onFilterChange);

  const results = document.getElementById("absence-summary-results");
  if (!Number.isInteger(year) || year < 1 || year > 9999) {
    results.innerHTML = `<p class="absence-summary-error" role="alert">${t("Enter a valid year between 1 and 9999.")}</p>`;
    return;
  }
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    results.innerHTML = `<p class="absence-summary-error" role="alert">${t("A valid month and year are required.")}</p>`;
    return;
  }

  attendanceUtils.fetchMonthlyAbsences(supabaseClient, { year, month, classId }).then(records => {
    if (requestVersion !== absenceSummaryLoadVersion ||
        location.hash.replace("#", "") !== "absence-summary") return;
    const summary = attendanceUtils.summarizeAbsences(records, data.students, data.classes);
    clearPersistentMessage("absence-summary");
    results.innerHTML = renderAbsenceSummaryResults(summary, classId === "");
  }).catch(error => {
    if (requestVersion !== absenceSummaryLoadVersion ||
        location.hash.replace("#", "") !== "absence-summary") return;
    const message = `${t("Could not load absence summary:")} ${errorText(error)}`;
    showPersistentMessage(message, "error", "absence-summary");
    results.innerHTML = `
      <section class="panel absence-summary-error">
        <p role="alert">${escapeHtml(message)}</p>
        <button type="button" class="secondary" data-retry-absence-summary
          data-month="${escapeHtml(monthValue)}"
          data-year="${escapeHtml(yearValue)}"
          data-class-id="${escapeHtml(classId)}">${t("Retry")}</button>
      </section>`;
  });
}

function renderAbsenceSummaryResults(summary, showClassName) {
  const rows = summary.groups.map(group => {
    const studentName = group.studentName ? t(group.studentName) : t("Unknown student");
    const className = group.className ? t(group.className) : t("Unknown class");
    const classLabel = showClassName
      ? `<span class="absence-summary-class">${t("Class")}: <strong>${escapeHtml(className)}</strong></span>`
      : "";
    const dayLabel = t(group.dates.length === 1 ? "Day absent" : "Days absent");
    const dates = group.dates.map(date =>
      `<li>${attendanceUtils.formatAbsenceDate(date)}</li>`
    ).join("");

    return `<li class="absence-summary-row">
      <div class="absence-summary-row-heading">
        <div class="absence-summary-person">
          ${classLabel}
          <strong>${escapeHtml(studentName)}</strong>
        </div>
        <span class="status absent">${group.dates.length} ${dayLabel}</span>
      </div>
      <div class="absence-summary-date-group">
        <span>${t("Absence dates")}</span>
        <ul class="absence-summary-dates">${dates}</ul>
      </div>
    </li>`;
  }).join("");

  return `
    <section class="absence-summary-stats" aria-label="${t("Monthly absence summary")}">
      <div class="metric-card"><span>${t("Students with absences")}</span><strong>${summary.totalStudents}</strong></div>
      <div class="metric-card"><span>${t("Total absence days")}</span><strong>${summary.totalAbsences}</strong></div>
    </section>
    <section class="panel">
      ${rows
        ? `<ul class="absence-summary-list">${rows}</ul>`
        : `<p class="empty-state">${t("No absences recorded for this month.")}</p>`}
    </section>`;
}

function getClassFeeType(classId) {
  return data.classFeePolicies.find(
    policy => String(policy.class_id) === String(classId)
  )?.fee_type || "";
}

function renderFeeBatchCalculator() {
  const classOptions = data.classes.map(classItem =>
    `<option value="${escapeHtml(classItem.id)}">${escapeHtml(classItem.name)}</option>`
  ).join("");
  return `
    <section class="panel fee-batch-panel" aria-labelledby="fee-batch-heading">
      <h2 id="fee-batch-heading">${t("Fee calculation")}</h2>
      <form id="fee-batch-form">
        <div class="grid fee-batch-controls">
          <label>${t("Calculation period")}
            <input name="period" type="month" value="${escapeHtml(getCurrentFeePeriod())}" required>
          </label>
          <label>${t("Class")}
            <select name="class_id" required>
              <option value="">${t("Choose a class")}</option>${classOptions}
            </select>
          </label>
          <label>${t("Calculation scope")}
            <select name="scope">
              <option value="class" selected>${t("Whole class")}</option>
              <option value="student">${t("One student")}</option>
            </select>
          </label>
          <label data-fee-batch-student hidden>${t("Choose a student")}
            <select name="student_id" disabled>
              <option value="">${t("Choose a student")}</option>
            </select>
          </label>
          <label>${t("Calculation mode")}
            <select name="calculation_mode">
              <option value="automatic" selected>${t("Automatic")}</option>
              <option value="manual">${t("Manual")}</option>
            </select>
          </label>
        </div>
        <p class="fee-batch-type" data-fee-batch-type>${t("Select fee type")}</p>
        <section class="fee-batch-rates" data-fee-batch-rates hidden>
          <div class="grid">
            <label data-fee-batch-rate="monthly_fixed">${t("Monthly fee")}
              <input name="monthly_amount" type="number" min="0" step="1" inputmode="numeric">
            </label>
            <label data-fee-batch-rate="per_session">${t("Coach rate")}
              <input name="coach_rate" type="number" min="0" step="1" inputmode="numeric">
            </label>
            <label data-fee-batch-rate="per_session">${t("Court rate")}
              <input name="court_rate" type="number" min="0" step="1" inputmode="numeric">
            </label>
          </div>
          <p class="fee-batch-suggestion" data-fee-batch-suggestion role="status" aria-live="polite"></p>
        </section>
        <section class="fee-batch-manual" data-fee-batch-manual hidden>
          <label>${t("Amount due (VND)")}
            <input name="manual_amount" type="number" min="0" step="1" inputmode="numeric">
          </label>
          <p data-fee-batch-manual-note>${t("This amount is used for each student. You can adjust individual amounts in the preview.")}</p>
        </section>
        <div class="actions fee-batch-actions">
          <button type="button" data-preview-fee-batch>${t("Preview fees")}</button>
          <button type="button" class="secondary" data-cancel-fee-batch>${t("Cancel")}</button>
        </div>
        <div id="fee-batch-preview" class="fee-batch-preview" aria-live="polite"></div>
      </form>
    </section>`;
}

function updateFeeBatchForm(form) {
  const classId = form.elements.class_id.value;
  const feeType = getClassFeeType(classId);
  const calculationMode = form.elements.calculation_mode.value;
  const scope = form.elements.scope.value;
  const manualSection = form.querySelector("[data-fee-batch-manual]");
  manualSection.hidden = calculationMode !== "manual";
  manualSection.querySelector("[data-fee-batch-manual-note]").hidden = scope !== "class";
  form.querySelector("[data-fee-batch-student]").hidden = scope !== "student";
  form.elements.student_id.disabled = scope !== "student";
  form.elements.student_id.required = scope === "student";

  const studentSelect = form.elements.student_id;
  const selectedStudentId = studentSelect.value;
  studentSelect.replaceChildren(new Option(t("Choose a student"), ""));
  data.students
    .filter(student =>
      String(student.classId) === String(classId) &&
      student.learningStatus === "Active"
    )
    .forEach(student => studentSelect.add(new Option(student.name, student.id)));
  if (Array.from(studentSelect.options).some(option => option.value === selectedStudentId)) {
    studentSelect.value = selectedStudentId;
  }

  form.querySelector("[data-fee-batch-type]").textContent =
    feeType ? `${t("Fee type")}: ${t(feeType)}` : t("Select fee type");
  const rates = form.querySelector("[data-fee-batch-rates]");
  rates.hidden = calculationMode !== "automatic";
  rates.querySelectorAll("[data-fee-batch-rate]").forEach(label => {
    const visible = calculationMode === "automatic" &&
      label.dataset.feeBatchRate === feeType;
    label.hidden = !visible;
    label.querySelector("input").required = visible;
  });
  form.querySelector("[data-preview-fee-batch]").disabled =
    !classId || !feeType || (scope === "student" && !form.elements.student_id.value);
}

function clearFeeBatchPreview(form) {
  form.querySelector("#fee-batch-preview").replaceChildren();
  delete form._feeBatchSource;
  form._feeBatchModeOverrides = {};
  form._feeBatchManualAmounts = {};
  form._feeBatchSaveResults = {};
}

function updateFeeBatchSaveButton(form) {
  const button = form.querySelector("[data-save-fee-batch]");
  if (!button) return;
  const rows = form._feeBatchSource ? readFeeBatchPreviewRows(form) : [];
  const valid = rows.length > 0 && rows.every(row =>
    row.locked || row.status === "Paid" ||
    (row.status !== "error" && !row.needsManualAmount &&
      typeof row.amountDue === "number" &&
      Number.isSafeInteger(row.amountDue) && row.amountDue >= 0)
  );
  const pendingRows = feeUtils.getPendingFeePreviewRows(rows, form._feeBatchSaveResults || {});
  button.disabled = Boolean(form._feeBatchSaving) || !valid || pendingRows.length === 0;
  button.textContent = t(form._feeBatchSaving ? "Saving" : "Confirm save");
}

function renderFeeBatchPreview(form) {
  const source = form._feeBatchSource;
  if (!source) return;
  const rows = readFeeBatchPreviewRows(form);
  const saveResults = form._feeBatchSaveResults || {};
  const body = rows.map(row => {
    const student = data.students.find(candidate => candidate.id === row.studentId);
    const name = escapeHtml(student?.name || row.studentId);
    const alreadySaved = saveResults[row.studentId]?.status === "saved";
    const modeMarkup = row.locked
      ? `<span class="status paid">${t("Paid")}</span>`
      : `<select data-fee-preview-mode="${escapeHtml(row.studentId)}"
          aria-label="${escapeHtml(`${t("Mode")}: ${student?.name || row.studentId}`)}"
          ${source.calculationMode === "manual" || alreadySaved || form._feeBatchSaving ? "disabled" : ""}>
          <option value="automatic" ${row.mode === "automatic" ? "selected" : ""}>${t("Automatic")}</option>
          <option value="manual" ${row.mode === "manual" ? "selected" : ""}>${t("Manual")}</option>
        </select>`;
    const manualAmount = !row.locked && row.mode === "manual"
      ? `<input class="fee-batch-manual-amount" type="number" min="0" step="1"
          inputmode="numeric" data-fee-manual-amount="${escapeHtml(row.studentId)}"
          aria-label="${escapeHtml(`${t("Enter final amount")}: ${student?.name || row.studentId}`)}"
          placeholder="${t("Enter final amount")}"
          ${alreadySaved || form._feeBatchSaving ? "disabled" : ""}
          value="${row.amountDue === null || row.amountDue === undefined ? "" : escapeHtml(String(row.amountDue))}">`
      : "";
    const amountDue = row.needsManualAmount
      ? t("Enter final amount")
      : Number.isFinite(Number(row.amountDue))
        ? formatFeeAmount(row.amountDue)
        : "—";
    const status = row.status === "error"
      ? `<span class="fee-preview-error">${escapeHtml(errorText(row.error))}</span>`
      : row.status === "Paid"
        ? `<span class="status paid">${t("Paid")}</span>`
        : `<span class="status ${String(row.status || "Due").toLowerCase()}">${t(row.status || "Due")}</span>`;
    return `<tr class="${row.locked ? "fee-row-paid" : ""}">
      <td data-label="${t("Student")}"><strong>${name}</strong></td>
      <td data-label="${t("Mode")}">${modeMarkup}</td>
      <td data-label="${t("Scheduled sessions")}">${row.sessionCount !== null && row.sessionCount !== undefined && Number.isFinite(Number(row.sessionCount)) ? row.sessionCount : "—"}</td>
      <td data-label="${t("Base fee")}">${row.baseAmount === null || row.baseAmount === undefined ? "—" : formatFeeAmount(row.baseAmount)}</td>
      <td data-label="${t("Credit brought forward")}">${row.mode === "manual" ? t("Not applied in Manual") : Number.isFinite(Number(row.creditBroughtForward)) ? formatFeeAmount(row.creditBroughtForward) : "—"}</td>
      <td data-label="${t("Refund this month")}">${row.mode === "manual" ? t("Not calculated in Manual") : row.creditGenerated === undefined ? "—" : formatFeeAmount(row.creditGenerated)}</td>
      <td data-label="${t("Amount due")}">${manualAmount}${manualAmount ? "" : escapeHtml(amountDue)}</td>
      <td data-label="${t("Status")}">${status}</td>
    </tr>${row.error ? `<tr class="fee-row-error"><td colspan="8">${escapeHtml(errorText(row.error))}</td></tr>` : ""}`;
  }).join("");
  const unsettled = rows.filter(row => row.unsettledCredit?.amount > 0).map(row => {
    const student = data.students.find(candidate => candidate.id === row.studentId);
    return `<li>${escapeHtml(student?.name || row.studentId)}: ${escapeHtml(formatFeeAmount(row.unsettledCredit.amount))}
      (${escapeHtml(formatFeePeriod(row.unsettledCredit.period))})</li>`;
  }).join("");
  form.querySelector("#fee-batch-preview").innerHTML = `
    <h3>${t("Fee preview")}</h3>
    ${unsettled ? `<div class="fee-preview-warning">
      <p>${t("Prior carried credits are not applied in this preview:")}</p><ul>${unsettled}</ul>
    </div>` : ""}
    <div class="fee-batch-table-wrap">
      <table class="fee-batch-preview-table">
        <thead><tr>
          <th>${t("Student")}</th><th>${t("Mode")}</th>
          <th>${t("Scheduled sessions")}</th><th>${t("Base fee")}</th>
          <th>${t("Credit brought forward")}</th><th>${t("Refund this month")}</th>
          <th>${t("Amount due")}</th><th>${t("Status")}</th>
        </tr></thead><tbody>${body}</tbody>
      </table>
    </div>
    ${rows.some(row => saveResults[row.studentId])
      ? `<section class="fee-save-results" aria-live="polite">
          <h4>${t("Save results")}</h4>
          <ul>${rows.filter(row => saveResults[row.studentId]).map(row => {
            const student = data.students.find(candidate => candidate.id === row.studentId);
            const result = saveResults[row.studentId];
            const status = result.status === "saved" ? t("Saved")
              : result.status === "paid" ? t("Skipped - Paid") : t("Failed");
            const message = result.error
              ? ` — ${escapeHtml(t(result.error))}`
              : result.status === "saved" ? ` — ${t("Already saved; will not be retried.")}` : "";
            return `<li><strong>${escapeHtml(student?.name || row.studentId)}</strong>: ${status}${message}</li>`;
          }).join("")}</ul>
        </section>`
      : ""}
    <div class="actions fee-batch-save-actions">
      <button type="button" data-save-fee-batch>${t("Confirm save")}</button>
    </div>`;
  updateFeeBatchSaveButton(form);
}

function readFeeBatchPreviewRows(form) {
  return feeUtils.buildFeePreviews({
    ...form._feeBatchSource,
    manualAmounts: form._feeBatchManualAmounts || {},
    modeOverrides: form._feeBatchModeOverrides || {}
  });
}

function refreshFeeBatchPreviewFromRows(form) {
  const modes = {};
  const amounts = {};
  form.querySelectorAll("[data-fee-preview-mode]").forEach(select => {
    modes[select.dataset.feePreviewMode] = select.value;
  });
  form.querySelectorAll("[data-fee-manual-amount]").forEach(input => {
    amounts[input.dataset.feeManualAmount] = input.value;
  });
  form._feeBatchModeOverrides = modes;
  form._feeBatchManualAmounts = amounts;
  renderFeeBatchPreview(form);
}

function stableFeeSnapshot(value) {
  if (Array.isArray(value)) {
    return `[${value.map(stableFeeSnapshot).join(",")}]`;
  }
  if (value && typeof value === "object") {
    return `{${Object.keys(value).sort().map(key =>
      `${JSON.stringify(key)}:${stableFeeSnapshot(value[key])}`
    ).join(",")}}`;
  }
  return JSON.stringify(value);
}

function feeHistorySnapshot(fees, studentId) {
  const fields = [
    "id", "studentId", "period", "amount", "status", "class_id",
    "calculation_mode", "fee_type", "session_count", "coach_rate",
    "court_rate", "base_amount", "credit_brought_forward", "credit_applied",
    "credit_generated", "credit_carried_forward", "calculation_details"
  ];
  return stableFeeSnapshot(fees
    .filter(fee => fee.studentId === studentId)
    .slice()
    .sort((left, right) =>
      left.period.localeCompare(right.period) || String(left.id).localeCompare(String(right.id))
    )
    .map(fee => fields.map(field => fee[field])));
}

function scheduleBatchSnapshot(schedules) {
  return stableFeeSnapshot(schedules
    .map(schedule => [
      schedule.id,
      schedule.class_id,
      schedule.weekday,
      schedule.start_time,
      schedule.duration_minutes
    ])
    .sort((left, right) =>
      Number(left[2]) - Number(right[2]) || String(left[0]).localeCompare(String(right[0]))
    ));
}

function attendanceBatchSnapshot(records, studentIds) {
  const selectedIds = new Set(studentIds);
  return stableFeeSnapshot(records
    .filter(record => selectedIds.has(record.studentId))
    .map(record => [record.id, record.classId, record.studentId, record.date, record.status])
    .sort((left, right) =>
      String(left[3]).localeCompare(String(right[3])) ||
      String(left[2]).localeCompare(String(right[2])) ||
      String(left[0]).localeCompare(String(right[0]))
    ));
}

function feePreviewStaleError() {
  const error = new Error(t("Fee data changed since preview. Calculate again before saving."));
  error.code = "FEE_PREVIEW_STALE";
  return error;
}

async function verifyFeeBatchPreview(form, pendingRows) {
  const source = form._feeBatchSource;
  const [classResult, students, roster, feeRecords, policies, storedSchedules, attendance] =
    await Promise.all([
      supabaseClient.from("classes").select("id").eq("id", source.classId).maybeSingle(),
      dataUtils.fetchTableRows(supabaseClient, "students", STUDENT_COLUMNS),
      feeUtils.fetchClassStudentIds(supabaseClient, source.classId),
      feeUtils.fetchFeeRecords(supabaseClient),
      feeUtils.fetchClassFeePolicies(supabaseClient),
      source.calculationMode === "automatic"
        ? feeUtils.fetchClassSchedules(supabaseClient, source.classId)
        : Promise.resolve([]),
      source.feeType === "per_session" && source.calculationMode === "automatic"
        ? attendanceUtils.fetchMonthlyAbsences(supabaseClient, {
            year: Number(source.period.slice(0, 4)),
            month: Number(source.period.slice(5, 7)),
            classId: source.classId
          })
        : Promise.resolve([])
    ]);

  if (classResult.error) throw new Error(`classes: ${classResult.error.message}`);
  if (!classResult.data) {
    throw feePreviewStaleError();
  }
  validateFeeSnapshot(students, feeRecords);

  const currentFeeType = policies.find(policy =>
    String(policy.class_id) === String(source.classId)
  )?.fee_type;
  if (currentFeeType !== source.feeType) throw feePreviewStaleError();

  const currentRoster = roster.slice().sort();
  const previewRoster = source.studentIds.slice().sort();
  if (source.scope === "class"
      ? stableFeeSnapshot(currentRoster) !== stableFeeSnapshot(previewRoster)
      : !currentRoster.includes(source.studentIds[0])) {
    throw feePreviewStaleError();
  }

  if (source.calculationMode === "automatic") {
    const schedules = classScheduleUtils.validateStoredSchedules(
      storedSchedules,
      new Set([source.classId])
    );
    if (scheduleBatchSnapshot(schedules) !== scheduleBatchSnapshot(source.schedules)) {
      throw feePreviewStaleError();
    }
  }
  if (source.feeType === "per_session" && source.calculationMode === "automatic" &&
      attendanceBatchSnapshot(
        attendance,
        pendingRows.filter(row => row.mode === "automatic").map(row => row.studentId)
      ) !== attendanceBatchSnapshot(
        source.attendance,
        pendingRows.filter(row => row.mode === "automatic").map(row => row.studentId)
      )) {
    throw feePreviewStaleError();
  }
  for (const row of pendingRows) {
    if (feeHistorySnapshot(feeRecords, row.studentId) !==
        feeHistorySnapshot(source.feeRecords, row.studentId)) {
      throw feePreviewStaleError();
    }
  }
}

function setFeeBatchSaving(form, saving) {
  form._feeBatchSaving = saving;
  form.querySelectorAll("input, select, button").forEach(control => {
    if (saving) {
      control.dataset.feeBatchWasDisabled = String(control.disabled);
      control.disabled = true;
    } else if (control.dataset.feeBatchWasDisabled !== undefined) {
      control.disabled = control.dataset.feeBatchWasDisabled === "true";
      delete control.dataset.feeBatchWasDisabled;
    }
  });
  updateFeeBatchSaveButton(form);
}

async function saveFeeBatchPreview(button) {
  const form = button.closest("#fee-batch-form");
  if (!form || form._feeBatchSaving || !form._feeBatchSource) return;
  const rows = readFeeBatchPreviewRows(form);
  const saveResults = form._feeBatchSaveResults || (form._feeBatchSaveResults = {});
  const pendingRows = feeUtils.getPendingFeePreviewRows(rows, saveResults);
  if (!pendingRows.length || rows.some(row =>
    row.status === "error" || row.needsManualAmount ||
    (!row.locked && (!Number.isSafeInteger(row.amountDue) || row.amountDue < 0))
  )) return;

  setFeeBatchSaving(form, true);
  let savedThisRun = 0;
  try {
    await verifyFeeBatchPreview(form, pendingRows);
    const unpaidRows = pendingRows.filter(row =>
      !row.locked && row.status !== "Paid" && row.existingFee &&
      row.existingFee.status !== "Paid"
    );
    if (unpaidRows.length &&
        !window.confirm(t("Confirm replacing existing unpaid fees?"))) return;

    const unsettledRows = pendingRows.filter(row =>
      !row.locked && row.mode === "automatic" && row.unsettledCredit?.amount > 0
    );
    if (unsettledRows.length &&
        !window.confirm(t("Unsettled carried credits require confirmation before they can be reset. Continue?"))) {
      return;
    }

    const outcomes = await feeUtils.saveFeePreviewRows(supabaseClient, pendingRows, {
      classId: form._feeBatchSource.classId,
      period: form._feeBatchSource.period,
      feeType: form._feeBatchSource.feeType,
      coachRate: form._feeBatchSource.coachRate,
      courtRate: form._feeBatchSource.courtRate,
      confirmExisting: unpaidRows.length > 0,
      confirmCreditReset: unsettledRows.length > 0,
      createFeeId: () => uid("f")
    });
    outcomes.forEach(outcome => {
      form._feeBatchSaveResults[outcome.studentId] = outcome;
    });
    savedThisRun = outcomes.filter(outcome => outcome.status === "saved").length;
    renderFeeBatchPreview(form);

    let refreshError = null;
    if (savedThisRun > 0) {
      try {
        const requestVersion = ++feesLoadVersion;
        await refreshFeeData(requestVersion);
        clearPersistentMessage("fees");
        updateFeeRecordRows();
      } catch (error) {
        refreshError = error;
      }
    }

    const completeResults = Object.values(form._feeBatchSaveResults);
    const counts = {
      saved: completeResults.filter(result => result.status === "saved").length,
      failed: completeResults.filter(result => result.status === "failed").length,
      paid: completeResults.filter(result => result.status === "paid").length
    };
    if (refreshError) {
      showToast(
        `${t("Fee data saved, but the latest list could not be refreshed:")} ${refreshError.message || String(refreshError)}`,
        "error"
      );
    } else {
      showToast(
        formatFeeMessage("Saved {saved}; failed {failed}; unchanged Paid {paid}.", counts),
        counts.failed ? "error" : "success"
      );
    }
  } catch (error) {
    if (error.code === "FEE_PREVIEW_STALE") {
      clearFeeBatchPreview(form);
      form.querySelector("#fee-batch-preview").innerHTML =
        `<p class="fee-preview-error" role="alert">${escapeHtml(errorText(error))}</p>`;
      showToast(errorText(error), "error");
    } else {
      showToast(
        `${t("Could not verify fee data before saving:")} ${errorText(error)}`,
        "error"
      );
    }
  } finally {
    setFeeBatchSaving(form, false);
    if (form._feeBatchSource) renderFeeBatchPreview(form);
  }
}

async function calculateFeeBatchPreview(button) {
  const form = button.closest("#fee-batch-form");
  const preview = form.querySelector("#fee-batch-preview");
  clearFeeBatchPreview(form);
  button.disabled = true;
  preview.textContent = t("Loading...");
  try {
    const classId = form.elements.class_id.value;
    const period = form.elements.period.value;
    const scope = form.elements.scope.value;
    const calculationMode = form.elements.calculation_mode.value;
    const feeType = getClassFeeType(classId);
    if (!isValidFeePeriod(period)) throw new Error(t("Fee period must use YYYY-MM format."));
    if (!data.classes.some(classItem => String(classItem.id) === String(classId))) {
      throw new Error(t("Please choose a class."));
    }
    if (!feeUtils.FEE_TYPES.includes(feeType)) throw new Error(t("Select fee type"));

    const [storedSchedules, attendance, roster, feeRecords] = await Promise.all([
      calculationMode === "automatic"
        ? feeUtils.fetchClassSchedules(supabaseClient, classId)
        : Promise.resolve([]),
      feeType === "per_session" && calculationMode === "automatic"
        ? attendanceUtils.fetchMonthlyAbsences(supabaseClient, {
            year: Number(period.slice(0, 4)),
            month: Number(period.slice(5, 7)),
            classId
          })
        : Promise.resolve([]),
      feeUtils.fetchClassStudentIds(supabaseClient, classId),
      feeUtils.fetchFeeRecords(supabaseClient)
    ]);
    const studentIds = scope === "student"
      ? [form.elements.student_id.value]
      : roster;
    if (!studentIds.length || studentIds.some(id => !roster.includes(id))) {
      throw new Error(t("The selected student is not enrolled in this class."));
    }
    validateFeeSnapshot(data.students, feeRecords);
    const schedules = calculationMode === "automatic"
      ? classScheduleUtils.validateStoredSchedules(storedSchedules, new Set([classId]))
      : [];
    const manualAmount = form.elements.manual_amount.value;
    data.fees = feeRecords;
    form._feeBatchSource = {
      attendance,
      attendanceComplete: feeType === "per_session" && calculationMode === "automatic",
      calculationMode,
      classId,
      feeRecords,
      feeType,
      scope,
      monthlyAmount: form.elements.monthly_amount.value,
      coachRate: form.elements.coach_rate.value,
      courtRate: form.elements.court_rate.value,
      period,
      schedules,
      schedulesComplete: calculationMode === "automatic",
      studentIds
    };
    form._feeBatchModeOverrides = {};
    form._feeBatchManualAmounts = calculationMode === "manual" && manualAmount !== ""
      ? Object.fromEntries(studentIds.map(studentId => [studentId, manualAmount]))
      : {};
    preview.replaceChildren();
    renderFeeBatchPreview(form);
  } catch (error) {
    preview.innerHTML = `<p class="fee-preview-error" role="alert">${escapeHtml(
      `${t("Could not calculate automatic fee:")} ${errorText(error)}`
    )}</p>`;
  } finally {
    button.disabled = false;
    updateFeeBatchForm(form);
  }
}

function suggestAutomaticFeeRates(form) {
  const message = form.querySelector("[data-fee-batch-suggestion]");
  const classId = form.elements.class_id.value;
  const period = form.elements.period.value;
  const feeType = getClassFeeType(classId);
  form.elements.monthly_amount.value = "";
  form.elements.coach_rate.value = "";
  form.elements.court_rate.value = "";
  message.textContent = "";
  if (!classId || !isValidFeePeriod(period) || !feeUtils.FEE_TYPES.includes(feeType)) {
    return;
  }

  let suggestion;
  try {
    suggestion = feeUtils.findLatestAutomaticRates(data.fees, classId, feeType, period);
  } catch (error) {
    message.textContent = errorText(error);
    return;
  }
  if (suggestion.status === "none") {
    message.textContent = t("No prior Automatic fee exists for this class before the selected period. Enter a rate manually.");
    return;
  }
  const previousPeriod = formatFeePeriod(suggestion.period);
  if (suggestion.status === "ambiguous") {
    message.textContent = formatFeeMessage(
      "Automatic rates from {period} differ between students. Enter a suitable rate manually.",
      { period: previousPeriod }
    );
    return;
  }
  if (suggestion.status === "invalid") {
    message.textContent = formatFeeMessage(
      "Automatic rates from {period} are incomplete. Enter rates manually.",
      { period: previousPeriod }
    );
    return;
  }
  if (feeType === "monthly_fixed") {
    form.elements.monthly_amount.value = String(suggestion.monthlyAmount);
  } else {
    form.elements.coach_rate.value = String(suggestion.coachRate);
    form.elements.court_rate.value = String(suggestion.courtRate);
  }
  message.textContent = formatFeeMessage("Suggested rates from {period}.", {
    period: previousPeriod
  });
}

function renderFeeRecordRows() {
  return data.fees.slice()
    .sort((left, right) => right.period.localeCompare(left.period))
    .map(fee => {
      const student = getStudent(fee.studentId);
      const studentName = student?.name || fee.studentId;
      const calculationMode = fee.calculation_mode === "automatic"
        ? t("Automatic")
        : fee.calculation_mode === "manual"
          ? t("Manual")
          : "";
      const paymentAction = fee.status === "Due" || fee.status === "Overdue"
        ? `<button type="button" class="secondary" data-confirm-fee-paid="${escapeHtml(fee.id)}" aria-label="${t("Confirm received")}: ${escapeHtml(studentName)}">${t("Confirm received")}</button>`
        : "";
      return `<tr data-fee-row="${escapeHtml(fee.id)}" class="fee-row-${escapeHtml(fee.status.toLowerCase())}">
        <td data-label="${t("Student")}">
          <strong>${escapeHtml(studentName)}</strong>
          ${calculationMode ? `<span class="fee-mode-badge ${fee.calculation_mode === "automatic" ? "is-automatic" : "is-manual"}">${calculationMode}</span>` : ""}
        </td>
        <td data-label="${t("Period")}">${escapeHtml(formatFeePeriod(fee.period))}</td>
        <td data-label="${t("Amount")}" class="fee-amount-cell">${escapeHtml(formatFeeAmount(fee.amount))}</td>
        <td data-label="${t("Status")}"><span class="status ${fee.status.toLowerCase()}">${t(fee.status)}</span></td>
        <td data-label="${t("Actions")}"><div class="actions fee-row-actions">
          <button type="button" class="secondary" data-fee-details="${escapeHtml(fee.id)}" aria-label="${t("View details")}: ${escapeHtml(studentName)}">${t("View details")}</button>
          ${paymentAction}
        </div></td>
      </tr>`;
    }).join("");
}

function renderFeePeriodOptions() {
  const periods = new Set([getCurrentFeePeriod()]);
  if (isValidFeePeriod(feePeriodFilter)) periods.add(feePeriodFilter);
  data.fees.forEach(fee => {
    if (isValidFeePeriod(fee.period)) periods.add(fee.period);
  });
  return `<option value="" ${feePeriodFilter === "" ? "selected" : ""}>${t("All time")}</option>${
    Array.from(periods).sort((left, right) => right.localeCompare(left)).map(period =>
      `<option value="${period}" ${period === feePeriodFilter ? "selected" : ""}>${escapeHtml(formatFeePeriod(period))}</option>`
    ).join("")
  }`;
}

function updateFeeRecordRows() {
  const body = document.getElementById("fee-records-body");
  if (!body) return;
  const periodFilter = document.getElementById("fee-period-filter");
  if (periodFilter) {
    feePeriodFilter = periodFilter.value;
    periodFilter.innerHTML = renderFeePeriodOptions();
    periodFilter.value = feePeriodFilter;
  }
  const rows = renderFeeRecordRows();
  body.innerHTML = `${rows}<tr id="fee-empty-row" ${rows ? "hidden" : ""}><td colspan="5" class="empty-state">${rows ? t("No fee records match these filters.") : t("No fee records yet.")}</td></tr>`;
  applyFeeListFilters();
}

async function confirmFeePaymentFromList(button) {
  const fee = data.fees.find(item => item.id === button.dataset.confirmFeePaid);
  if (!fee) {
    showToast(t("Fee record no longer exists."), "error");
    return;
  }
  try {
    const result = await feeUtils.confirmFeePayment(supabaseClient, fee, () => {
      const confirmed = window.confirm(t("Confirm this fee has been paid?"));
      if (confirmed) button.disabled = true;
      return confirmed;
    });
    if (result.status === "cancelled") return;
    if (result.status === "already-paid") {
      updateFeeRecordRows();
      return;
    }

    fee.status = "Paid";
    updateFeeRecordRows();
    showToast(t("Payment marked as Paid."), "success");
  } catch (error) {
    showToast(
      `${t("Could not confirm payment:")} ${errorText(error)}`,
      "error"
    );
  } finally {
    button.disabled = false;
  }
}

async function loadCurrentFeeForMutation(feeId) {
  const feeRecords = await feeUtils.fetchFeeRecords(supabaseClient);
  validateFeeSnapshot(data.students, feeRecords);
  const matches = feeRecords.filter(fee => fee.id === feeId);
  if (matches.length !== 1) throw new Error(t("Fee data changed. Reload the fee and try again."));
  const original = data.fees.find(fee => fee.id === feeId);
  if (!original || stableFeeSnapshot(matches[0]) !== stableFeeSnapshot(original)) {
    throw new Error(t("Fee data changed. Reload the fee and try again."));
  }

  const settlements = await feeUtils.fetchFeeCreditSettlements(
    supabaseClient,
    matches[0].studentId,
    matches[0].period
  );
  return { fee: matches[0], feeRecords, settlements };
}

function assertFeeMutationSafe(feeRecords, settlements, fee) {
  const blockers = feeUtils.getFeeMutationBlockers(feeRecords, settlements, fee);
  if (blockers.length) {
    throw new Error([
      t("This Automatic fee affects a later fee period or credit settlement. It cannot be changed or deleted safely."),
      ...blockers.map(message => t(message))
    ].join(" "));
  }
}

async function saveFeeEdit(form) {
  const feeId = form.dataset.feeEditForm;
  const original = data.fees.find(fee => fee.id === feeId);
  if (!original) throw new Error(t("Fee data changed. Reload the fee and try again."));
  const rawAmount = form.elements.amount.value;
  if (rawAmount === "") throw new Error(t("Fee amount is required."));
  const amount = Number(rawAmount);
  if (!Number.isSafeInteger(amount) || amount < 0) {
    throw new Error(t("Fee amount must be a non-negative whole number of VND."));
  }
  const status = form.elements.status.value;
  const amountChanged = amount !== Number(original.amount);
  if (!amountChanged && status === original.status) return;

  if (original.status === "Paid" && !window.confirm(t("Confirm editing a Paid fee?"))) return;

  const button = form.querySelector("[data-fee-edit-save]");
  button.disabled = true;
  button.setAttribute("aria-busy", "true");
  try {
    const { fee, feeRecords, settlements } = await loadCurrentFeeForMutation(feeId);
    if (amountChanged && fee.calculation_mode === "automatic") {
      assertFeeMutationSafe(feeRecords, settlements, fee);
    }
    const changes = { amount, status };
    if (amountChanged && fee.calculation_mode === "automatic") {
      changes.calculation_mode = "manual";
      changes.clearAutomaticDetails = true;
    }
    const updated = await feeUtils.updateFeeRecord(supabaseClient, fee, changes);
    const index = data.fees.findIndex(item => item.id === feeId);
    if (index === -1) data.fees.push(updated);
    else data.fees[index] = updated;
    updateFeeRecordRows();
    document.getElementById("fee-details-content").innerHTML = renderFeeDetailContent(updated);
    showToast(t("Fee updated."), "success");
  } finally {
    button.disabled = false;
    button.removeAttribute("aria-busy");
  }
}

async function deleteFeeFromDetails(feeId) {
  const original = data.fees.find(fee => fee.id === feeId);
  if (!original) throw new Error(t("Fee data changed. Reload the fee and try again."));
  const student = data.students.find(item => item.id === original.studentId);
  const confirmation = formatFeeMessage(
    "Delete fee for {student}, period {period}, amount {amount}?",
    {
      student: student?.name || original.studentId,
      period: formatFeePeriod(original.period),
      amount: formatFeeAmount(original.amount)
    }
  );
  if (!window.confirm(confirmation)) return;
  if (original.status === "Paid" &&
      !window.confirm(t("Confirm deleting a Paid fee?"))) return;

  const { fee, feeRecords, settlements } = await loadCurrentFeeForMutation(feeId);
  if (fee.calculation_mode === "automatic") {
    assertFeeMutationSafe(feeRecords, settlements, fee);
  }
  await feeUtils.deleteFeeRecord(supabaseClient, fee);
  data.fees = data.fees.filter(item => item.id !== feeId);
  updateFeeRecordRows();
  document.getElementById("fee-details-dialog").close();
  showToast(t("Fee deleted."), "success");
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
    clearPersistentMessage("fees");
    renderFeesView();
  }).catch(error => {
    if (requestVersion !== feesLoadVersion || location.hash.replace("#", "") !== "fees") return;
    const message = `${t("Could not load fees:")} ${errorText(error)}`;
    showPersistentMessage(message, "error", "fees");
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

function renderFeesView() {
  const rows = renderFeeRecordRows();
  const isNewMonth = todayISO().endsWith("-01");

  app.innerHTML = `
    <section class="page-heading">
      <div><h1>${t("Fees")}</h1><p>${t("Review monthly payments")}</p></div>
      <div class="actions fee-page-actions">
        <button type="button" data-open-fee-calculator>${t("Calculate this month's fees")}</button>
      </div>
    </section>
    ${isNewMonth ? `<p class="fee-period-reminder" role="status">${t("A new fee period is available. Calculate it when you are ready.")}</p>` : ""}
    ${feeCalculatorOpen ? renderFeeBatchCalculator() : ""}
    <section class="fee-summary-grid" aria-label="${t("Fee totals")}" aria-live="polite">
      <article class="fee-summary-card fee-summary-total">
        <span>${t("Total to collect")}</span>
        <strong id="fee-stat-total">${formatFeeAmount(0)}</strong>
      </article>
      <article class="fee-summary-card fee-summary-collected">
        <span>${t("Collected")}</span>
        <strong id="fee-stat-collected">${formatFeeAmount(0)}</strong>
      </article>
      <article class="fee-summary-card fee-summary-outstanding">
        <span>${t("Uncollected")}</span>
        <strong id="fee-stat-uncollected">${formatFeeAmount(0)}</strong>
      </article>
    </section>
    <section class="panel fee-filter-panel" aria-label="${t("Filter fee records")}">
      <h2>${t("Filter fee records")}</h2>
      <div class="fee-filters">
        <label>${t("Payment month")}
          <select id="fee-period-filter">${renderFeePeriodOptions()}</select>
        </label>
        <label>${t("Class")}
          <select id="fee-class-filter">
            <option value="">${t("All classes")}</option>
            ${data.classes.map(classItem =>
              `<option value="${escapeHtml(classItem.id)}" ${String(classItem.id) === feeClassFilter ? "selected" : ""}>${escapeHtml(classItem.name)}</option>`
            ).join("")}
          </select>
        </label>
        <label>${t("Status")}
          <select id="fee-status-filter">
            <option value="">${t("All statuses")}</option>
            <option value="paid" ${feeStatusFilter === "paid" ? "selected" : ""}>${t("Paid")}</option>
            <option value="unpaid" ${feeStatusFilter === "unpaid" ? "selected" : ""}>${t("Unpaid")}</option>
          </select>
        </label>
        <button type="button" class="secondary fee-filter-reset" data-reset-fee-filters>${t("Reset filters")}</button>
      </div>
    </section>
    <section class="panel fee-records-panel">
      <div class="fee-records-heading"><h2>${t("Fee records")}</h2></div>
      <div class="table-wrap fee-records-wrap"><table class="fee-records-table">
        <thead><tr><th scope="col">${t("Student")}</th><th scope="col">${t("Period")}</th><th scope="col">${t("Amount")}</th><th scope="col">${t("Status")}</th><th scope="col">${t("Actions")}</th></tr></thead>
        <tbody id="fee-records-body">${rows}<tr id="fee-empty-row" ${rows ? "hidden" : ""}><td colspan="5" class="empty-state">${rows ? t("No fee records match these filters.") : t("No fee records yet.")}</td></tr></tbody>
      </table></div>
    </section>
    <dialog id="fee-details-dialog" aria-label="${t("Fee details")}">
      <article class="fee-details-article">
        <header><strong>${t("Fee details")}</strong></header>
        <div id="fee-details-content"></div>
        <footer><button type="button" class="secondary" data-close-dialog>${t("Close")}</button></footer>
      </article>
    </dialog>`;
  const feeBatchForm = document.getElementById("fee-batch-form");
  if (feeBatchForm) updateFeeBatchForm(feeBatchForm);
  applyFeeListFilters();
}

function renderExpenseForm() {
  const editing = expenseRecords.find(record => record.id === expenseEditingId) || null;
  const period = editing?.period || expensePeriod;
  return `
    <section class="panel expense-form-panel">
      <h2>${t(editing ? "Edit expense" : "Add expense")}</h2>
      <form id="expense-form" data-expense-id="${escapeHtml(editing?.id || "")}">
        <div class="grid expense-form-grid">
          <label>${t("Month")}
            <input name="period" type="month" required value="${escapeHtml(period)}">
          </label>
          <label>${t("Expense type")}
            <select name="category" required>
              ${expenseUtils.CATEGORIES.map(category =>
                `<option value="${category}" ${category === (editing?.category || "court") ? "selected" : ""}>${t({
                  court: "Court",
                  shuttle: "Shuttlecocks",
                  equipment: "Equipment",
                  other: "Other"
                }[category])}</option>`
              ).join("")}
            </select>
          </label>
          <label>${t("Amount")}
            <input name="amount" type="number" min="0" step="1" inputmode="numeric" required
              value="${editing ? escapeHtml(String(editing.amount)) : ""}">
          </label>
          <label>${t("Optional note")}
            <input name="note" type="text" maxlength="500" value="${escapeHtml(editing?.note || "")}">
          </label>
        </div>
        <div class="actions expense-form-actions">
          <button type="submit">${t(editing ? "Save changes" : "Save expense")}</button>
          ${editing ? `<button type="button" class="secondary" data-cancel-expense-edit>${t("Cancel edit")}</button>` : ""}
        </div>
      </form>
    </section>`;
}

function renderExpensesView() {
  const summary = expenseUtils.summarizeMonth(data.fees, expenseRecords, expensePeriod);
  const rows = expenseRecords.slice()
    .sort((left, right) => left.id.localeCompare(right.id))
    .map(expense => `
      <tr data-expense-row="${escapeHtml(expense.id)}">
        <td data-label="${t("Expense type")}">${t({
          court: "Court",
          shuttle: "Shuttlecocks",
          equipment: "Equipment",
          other: "Other"
        }[expense.category])}</td>
        <td data-label="${t("Note")}">${expense.note ? escapeHtml(expense.note) : "—"}</td>
        <td data-label="${t("Amount")}">${formatFeeAmount(expense.amount)}</td>
        <td data-label="${t("Actions")}"><div class="actions expense-row-actions">
          <button type="button" class="secondary" data-edit-expense="${escapeHtml(expense.id)}">${t("Edit")}</button>
          <button type="button" class="contrast" data-delete-expense="${escapeHtml(expense.id)}">${t("Delete")}</button>
        </div></td>
      </tr>`).join("");
  app.innerHTML = `
    <section class="page-heading expense-page-heading">
      <div><h1>${t("Income and expenses")}</h1><p>${t("Expense management")}</p></div>
      <label class="expense-period-control">${t("Month")}
        <input id="expense-period-filter" type="month" required value="${escapeHtml(expensePeriod)}">
      </label>
    </section>
    <section class="metric-grid expense-statistics" aria-label="${t("Income and expenses")}">
      <div class="metric-card expense-summary-card expense-income-card"><span>${t("Total fees collected")}</span><strong>${formatFeeAmount(summary.income)}</strong></div>
      <div class="metric-card expense-summary-card expense-recorded-card${summary.hasExpenses ? "" : " is-empty"}"><span>${t("Total recorded expenses")}</span><strong>${summary.hasExpenses ? formatFeeAmount(summary.expenses) : t("No expenses recorded")}</strong></div>
      <div class="metric-card expense-summary-card expense-difference-card${summary.hasExpenses ? "" : " is-empty"}"><span>${t("Difference (income - recorded expenses)")}</span><strong>${summary.hasExpenses ? formatFeeAmount(summary.difference) : t("No expenses recorded")}</strong></div>
    </section>
    <p class="expense-disclaimer" role="note">${t("Difference reflects recorded expenses only; it is not actual profit.")}</p>
    <div class="expense-workspace-grid">
      ${renderExpenseForm()}
      <section class="panel expense-records-panel">
        <div class="expense-records-heading">
          <div><h2>${t("Expenses")}</h2><p>${escapeHtml(formatFeePeriod(expensePeriod))}</p></div>
          <span class="expense-data-indicator${summary.hasExpenses ? "" : " is-empty"}">${t(summary.hasExpenses ? "Total recorded expenses" : "No expenses recorded")}</span>
        </div>
        ${rows
          ? `<div class="table-wrap">
              <table class="expense-table">
                <thead><tr><th scope="col">${t("Expense type")}</th><th scope="col">${t("Note")}</th><th scope="col">${t("Amount")}</th><th scope="col">${t("Actions")}</th></tr></thead>
                <tbody>${rows}</tbody>
              </table>
            </div>`
          : `<div class="expense-empty-state"><strong>${t("No expenses this month.")}</strong><p>${t("No expenses recorded")}</p></div>`}
      </section>
    </div>`;
}

function renderExpenses() {
  const requestVersion = ++expensesLoadVersion;
  const feeRequestVersion = ++feesLoadVersion;
  app.innerHTML = `
    <section class="page-heading"><div><h1>${t("Income and expenses")}</h1></div></section>
    <section class="panel"><p class="empty-state">${t("Loading expenses...")}</p></section>`;
  Promise.all([
    expenseUtils.fetchExpenses(supabaseClient, expensePeriod),
    refreshFeeData(feeRequestVersion)
  ]).then(([expenses]) => {
    if (requestVersion !== expensesLoadVersion ||
        location.hash.replace("#", "") !== "expenses") return;
    expenseRecords = expenses;
    expenseEditingId = "";
    clearPersistentMessage("expenses");
    renderExpensesView();
  }).catch(error => {
    if (requestVersion !== expensesLoadVersion ||
        location.hash.replace("#", "") !== "expenses") return;
    const message = `${t("Could not load expenses:")} ${errorText(error)}`;
    app.innerHTML = `
      <section class="page-heading"><div><h1>${t("Income and expenses")}</h1></div></section>
      <section class="panel">
        <p class="empty-state">${escapeHtml(message)}</p>
        <div class="actions expense-error-actions">
          <button type="button" data-retry-expenses>${t("Retry")}</button>
        </div>
      </section>`;
    showToast(message, "error");
  });
}

async function submitExpenseForm(form) {
  const button = form.querySelector('button[type="submit"]');
  if (!form.reportValidity() || button.disabled) return;
  button.disabled = true;
  button.setAttribute("aria-busy", "true");
  const expense = {
    id: form.dataset.expenseId || uid("e"),
    period: form.elements.period.value,
    category: form.elements.category.value,
    amount: form.elements.amount.value,
    note: form.elements.note.value
  };
  try {
    const saved = form.dataset.expenseId
      ? await expenseUtils.updateExpense(supabaseClient, expense)
      : await expenseUtils.insertExpense(supabaseClient, expense);
    expenseRecords = expenseRecords.filter(item => item.id !== saved.id);
    if (saved.period === expensePeriod) expenseRecords.push(saved);
    expenseEditingId = "";
    renderExpensesView();
    showToast(t(form.dataset.expenseId ? "Expense updated." : "Expense saved."), "success");
  } catch (error) {
    showToast(`${t("Could not save expense:")} ${errorText(error)}`, "error");
  } finally {
    button.disabled = false;
    button.removeAttribute("aria-busy");
  }
}

async function deleteExpenseFromList(button) {
  const expense = expenseRecords.find(item => item.id === button.dataset.deleteExpense);
  if (!expense || button.disabled) return;
  if (!window.confirm(t("Delete this expense?"))) return;
  button.disabled = true;
  try {
    await expenseUtils.deleteExpense(supabaseClient, expense.id);
    expenseRecords = expenseRecords.filter(item => item.id !== expense.id);
    if (expenseEditingId === expense.id) expenseEditingId = "";
    renderExpensesView();
    showToast(t("Expense deleted."), "success");
  } catch (error) {
    showToast(`${t("Could not delete expense:")} ${errorText(error)}`, "error");
    button.disabled = false;
  }
}

document.addEventListener("click", async event => {
  const sidebarToggle = event.target.closest("[data-sidebar-toggle]");
  if (sidebarToggle) {
    const collapsed = document.body.classList.toggle("sidebar-collapsed");
    sidebarToggle.setAttribute("aria-expanded", String(!collapsed));
    sidebarToggle.dataset.i18nAriaLabel = collapsed ? "Expand sidebar" : "Collapse sidebar";
    sidebarToggle.setAttribute("aria-label", t(sidebarToggle.dataset.i18nAriaLabel));
    return;
  }

  const mobileMoreToggle = event.target.closest("[data-mobile-more-toggle]");
  if (mobileMoreToggle) {
    setMobileMoreOpen(document.getElementById("mobile-more-menu").hidden);
    return;
  }
  if (event.target.closest("#mobile-more-menu a")) {
    setMobileMoreOpen(false);
  }

  if (event.target.closest("[data-retry-expenses]")) {
    renderExpenses();
    return;
  }
  const editExpenseButton = event.target.closest("[data-edit-expense]");
  if (editExpenseButton) {
    expenseEditingId = editExpenseButton.dataset.editExpense;
    renderExpensesView();
    return;
  }
  if (event.target.closest("[data-cancel-expense-edit]")) {
    expenseEditingId = "";
    renderExpensesView();
    return;
  }
  const deleteExpenseButton = event.target.closest("[data-delete-expense]");
  if (deleteExpenseButton) {
    await deleteExpenseFromList(deleteExpenseButton);
    return;
  }
  const openFeeCalculatorButton = event.target.closest("[data-open-fee-calculator]");
  if (openFeeCalculatorButton) {
    feeCalculatorOpen = true;
    renderFeesView();
    return;
  }
  const previewFeeBatchButton = event.target.closest("[data-preview-fee-batch]");
  if (previewFeeBatchButton) {
    await calculateFeeBatchPreview(previewFeeBatchButton);
    return;
  }
  const saveFeeBatchButton = event.target.closest("[data-save-fee-batch]");
  if (saveFeeBatchButton) {
    await saveFeeBatchPreview(saveFeeBatchButton);
    return;
  }
  if (event.target.closest("[data-cancel-fee-batch]")) {
    feeCalculatorOpen = false;
    renderFeesView();
    return;
  }

  const settingsSignOut = event.target.closest("[data-settings-signout]");
  if (settingsSignOut) {
    closeSettingsMenu();
    await signOutSupabase();
    return;
  }

  if (event.target.closest("[data-back-overview]")) {
    location.hash = "#overview";
    return;
  }

  if (event.target.closest("[data-open-absence-summary]")) {
    location.hash = "#absence-summary";
    return;
  }
  if (event.target.closest("[data-back-attendance]")) {
    location.hash = "#attendance";
    return;
  }
  const retryAbsenceSummaryButton = event.target.closest("[data-retry-absence-summary]");
  if (retryAbsenceSummaryButton) {
    renderAbsenceSummary({
      month: retryAbsenceSummaryButton.dataset.month,
      year: retryAbsenceSummaryButton.dataset.year,
      classId: retryAbsenceSummaryButton.dataset.classId
    });
    return;
  }

  const absenceButton = event.target.closest("[data-absence-action]");
  if (absenceButton) {
    const { classId, date, absenceAction: studentId } = absenceButton.dataset;
    // A second tap lands on the redrawn button and would silently reverse the first one.
    if (Date.now() < (absenceCooldown.get(`${classId}|${studentId}|${date}`) || 0)) return;
    const existing = attendanceUtils.findAttendanceRecord(data.attendance, classId, date, studentId);
    await saveAbsence(absenceButton, { classId, studentId, date }, existing?.status !== "Absent");
    return;
  }

  const backupButton = event.target.closest("[data-create-backup]");
  if (backupButton) {
    await createAndDownloadBackup(backupButton);
    return;
  }

  const copyPhoneButton = event.target.closest("[data-copy-student]");
  if (copyPhoneButton) {
    await copyStudentPhone(copyPhoneButton);
    return;
  }

  if (event.target.closest("[data-reset-student-filters]")) {
    renderStudents("", "", "");
    return;
  }

  if (event.target.closest("[data-cancel-student-delete]")) {
    document.getElementById("student-delete-dialog").close();
    return;
  }

  const confirmStudentDeleteButton = event.target.closest("[data-confirm-student-delete]");
  if (confirmStudentDeleteButton) {
    const dialog = document.getElementById("student-delete-dialog");
    const student = getStudent(pendingStudentDeleteId);
    if (!student) {
      showToast(t("Student to delete no longer exists."), "error");
      dialog.close();
      return;
    }
    if (studentDeleteInProgress) return;

    studentDeleteInProgress = true;
    const cancelButton = dialog.querySelector("[data-cancel-student-delete]");
    if (cancelButton) cancelButton.disabled = true;
    try {
      await runCoreMutation(
        confirmStudentDeleteButton,
        "Could not delete student:",
        "Deleted successfully from Supabase.",
        () => supabaseClient.from("students").delete().eq("id", student.id).select("id").single(),
        () => {
          data.students = data.students.filter(item => item.id !== student.id);
          data.attendance = [];
        }
      );
      dialog.close();
    } finally {
      studentDeleteInProgress = false;
      if (cancelButton) cancelButton.disabled = false;
    }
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
  if (event.target.closest("[data-reset-fee-filters]")) {
    feePeriodFilter = getCurrentFeePeriod();
    feeClassFilter = "";
    feeStatusFilter = "";
    document.getElementById("fee-period-filter").value = feePeriodFilter;
    document.getElementById("fee-class-filter").value = "";
    document.getElementById("fee-status-filter").value = "";
    applyFeeListFilters();
    return;
  }
  const confirmPaidButton = event.target.closest("[data-confirm-fee-paid]");
  if (confirmPaidButton) {
    if (confirmPaidButton.disabled) return;
    await confirmFeePaymentFromList(confirmPaidButton);
    return;
  }
  const feeDetailsButton = event.target.closest("[data-fee-details]");
  if (feeDetailsButton) {
    const fee = data.fees.find(item => item.id === feeDetailsButton.dataset.feeDetails);
    if (!fee) {
      showToast(t("Fee to edit no longer exists."), "error");
      renderFeesView();
      return;
    }
    document.getElementById("fee-details-content").innerHTML = renderFeeDetailContent(fee);
    document.getElementById("fee-details-dialog").showModal();
    return;
  }
  const feeEditButton = event.target.closest("[data-fee-edit]");
  if (feeEditButton) {
    const fee = data.fees.find(item => item.id === feeEditButton.dataset.feeEdit);
    if (!fee) {
      showToast(t("Fee data changed. Reload the fee and try again."), "error");
      return;
    }
    document.getElementById("fee-details-content").innerHTML = renderFeeEditForm(fee);
    return;
  }
  const feeEditCancelButton = event.target.closest("[data-fee-edit-cancel]");
  if (feeEditCancelButton) {
    const fee = data.fees.find(item => item.id === feeEditCancelButton.dataset.feeEditCancel);
    if (fee) {
      document.getElementById("fee-details-content").innerHTML = renderFeeDetailContent(fee);
    }
    return;
  }
  const feeEditSaveButton = event.target.closest("[data-fee-edit-save]");
  if (feeEditSaveButton) {
    const form = feeEditSaveButton.closest("[data-fee-edit-form]");
    if (!form || feeEditSaveButton.disabled) return;
    if (!form.reportValidity()) return;
    try {
      await saveFeeEdit(form);
    } catch (error) {
      showToast(`${t("Could not update fee:")} ${errorText(error)}`, "error");
    }
    return;
  }
  const feeDeleteButton = event.target.closest("[data-fee-delete]");
  if (feeDeleteButton) {
    if (feeDeleteButton.disabled) return;
    feeDeleteButton.disabled = true;
    try {
      await deleteFeeFromDetails(feeDeleteButton.dataset.feeDelete);
    } catch (error) {
      showToast(`${t("Could not delete fee:")} ${errorText(error)}`, "error");
    } finally {
      feeDeleteButton.disabled = false;
    }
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
    openStudentDeleteDialog(deleteStudentButton.dataset.deleteStudent);
    return;
  }

  const classDetailsButton = event.target.closest("[data-class-details]");
  if (classDetailsButton) {
    openClassDetailsDialog(classDetailsButton.dataset.classDetails);
    return;
  }

  const calendarClassButton = event.target.closest("[data-calendar-class]");
  if (calendarClassButton) {
    openClassDetailsDialog(calendarClassButton.dataset.calendarClass);
    return;
  }

  if (event.target.closest("[data-calendar-retry]")) {
    await renderCalendar();
    return;
  }
  if (event.target.closest("[data-calendar-add]")) {
    openPersonalCalendarDialog();
    return;
  }
  if (event.target.closest("[data-calendar-work]")) {
    openPersonalCalendarDialog({
      title: t("Work"),
      eventType: "work",
      recurrenceRule: "weekly",
      weekdays: [1, 2, 3, 4, 5],
      startTime: "08:00",
      endTime: "17:00"
    });
    return;
  }
  const calendarModeButton = event.target.closest("[data-calendar-mode]");
  if (calendarModeButton) {
    calendarMode = calendarModeButton.dataset.calendarMode;
    calendarTransition = "fade";
    renderCalendarView();
    return;
  }
  if (event.target.closest("[data-calendar-previous]")) {
    calendarTransition = "back";
    calendarAnchorDate = calendarUtils.addDays(
      calendarAnchorDate || calendarUtils.todayInTimeZone(),
      calendarMode === "week" ? -7 : -1
    );
    renderCalendarView();
    return;
  }
  if (event.target.closest("[data-calendar-next]")) {
    calendarTransition = "forward";
    calendarAnchorDate = calendarUtils.addDays(
      calendarAnchorDate || calendarUtils.todayInTimeZone(),
      calendarMode === "week" ? 7 : 1
    );
    renderCalendarView();
    return;
  }
  const calendarJumpButton = event.target.closest("[data-calendar-jump]");
  if (calendarJumpButton) {
    calendarTransition = "fade";
    calendarAnchorDate = calendarJumpButton.dataset.calendarJump;
    renderCalendarView();
    return;
  }
  if (event.target.closest("[data-calendar-today]")) {
    calendarAnchorDate = calendarUtils.todayInTimeZone();
    renderCalendarView();
    return;
  }
  const calendarEventButton = event.target.closest("[data-calendar-event]");
  if (calendarEventButton) {
    openCalendarEventDetails(calendarEventButton.dataset.calendarEvent);
    return;
  }
  const calendarEmptyButton = event.target.closest("[data-calendar-empty]");
  if (calendarEmptyButton) {
    openPersonalCalendarDialog({
      date: calendarEmptyButton.dataset.calendarEmpty,
      startTime: calendarEmptyButton.dataset.calendarTime,
      endTime: calendarUtils.minutesToTime(calendarUtils.timeToMinutes(calendarEmptyButton.dataset.calendarTime) + 60)
    });
    return;
  }
  const calendarScopeButton = event.target.closest("[data-calendar-scope]");
  if (calendarScopeButton) {
    const eventId = calendarScopeButton.closest("#calendar-scope-dialog").dataset.calendarEventId;
    const calendarEvent = calendarEventMap.get(eventId);
    if (!calendarEvent) return;
    const scope = calendarScopeButton.dataset.calendarScope;
    document.getElementById("calendar-scope-dialog").close();
    if (scope === "one") {
      openPersonalCalendarDialog({ mode: "one", event: calendarEvent });
    } else if (scope === "future") {
      openPersonalCalendarDialog({ mode: "split", event: calendarEvent });
    } else if (scope === "stop") {
      try {
        await stopCalendarOccurrence(eventId);
      } catch (error) {
        reportCalendarError("Could not stop repeating schedule:", error);
      }
    } else if (scope === "all" && confirm(t("Edit the entire series? Existing exceptions will be checked before saving."))) {
      openPersonalCalendarDialog({ mode: "series", series: calendarEvent.series });
    }
    return;
  }
  const calendarDetailEdit = event.target.closest("[data-calendar-detail-edit]");
  if (calendarDetailEdit) {
    const calendarEvent = calendarEventMap.get(calendarDetailEdit.dataset.calendarDetailEdit);
    if (!calendarEvent) return;
    document.getElementById("calendar-event-dialog").close();
    if (calendarEvent.series?.recurrence_rule === "weekly") {
      openCalendarScopeDialog(calendarDetailEdit.dataset.calendarDetailEdit);
    } else {
      openPersonalCalendarDialog({ mode: "edit", event: calendarEvent });
    }
    return;
  }
  const calendarDetailCancel = event.target.closest("[data-calendar-detail-cancel]");
  if (calendarDetailCancel) {
    document.getElementById("calendar-event-dialog").close();
    try {
      await cancelCalendarOccurrence(calendarDetailCancel.dataset.calendarDetailCancel);
    } catch (error) {
      reportCalendarError("Could not cancel this day:", error);
    }
    return;
  }
  const calendarDetailRestore = event.target.closest("[data-calendar-detail-restore]");
  if (calendarDetailRestore) {
    document.getElementById("calendar-event-dialog").close();
    try {
      await restoreCalendarException(calendarDetailRestore.dataset.calendarDetailRestore);
    } catch (error) {
      reportCalendarError("Could not restore exception:", error);
    }
    return;
  }
  const calendarDetailDelete = event.target.closest("[data-calendar-detail-delete]");
  if (calendarDetailDelete) {
    document.getElementById("calendar-event-dialog").close();
    try {
      await deleteCalendarSeries(calendarDetailDelete.dataset.calendarDetailDelete);
    } catch (error) {
      reportCalendarError("Could not delete schedule:", error);
    }
    return;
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

const studentDeleteDialog = document.getElementById("student-delete-dialog");
studentDeleteDialog.addEventListener("cancel", event => {
  if (studentDeleteInProgress) event.preventDefault();
});
studentDeleteDialog.addEventListener("close", () => {
  pendingStudentDeleteId = "";
});

async function createAndDownloadBackup(button) {
  const status = app.querySelector("[data-backup-status]");
  if (!currentSupabaseSession || !supabaseClient) {
    status.hidden = true;
    showPersistentMessage(t("Please sign in again before creating a backup."), "error", "auth");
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
      .filter(tableName => !payload.missingTables.includes(tableName))
      .map(tableName => `${tableName}: ${payload.counts[tableName]}`)
      .join(", ");
    status.hidden = true;
    status.textContent = "";
    status.className = "backup-status";
    clearPersistentMessage("backup");
    showToast(`${t("Backup saved.")} ${fileName} — ${countSummary}`, "success");
    if (payload.missingTables.length) {
      showPersistentMessage(
        `${t("Backup saved, but these tables do not exist in Supabase and are not in the file:")} ${payload.missingTables.join(", ")}`,
        "warning",
        "backup"
      );
    }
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
    status.hidden = true;
    status.textContent = "";
    status.className = "backup-status";
    const message = getBackupFailureMessage(diagnostics);
    if (diagnostics && (diagnostics.category === "permission" || diagnostics.category === "network")) {
      showPersistentMessage(message, "error", "backup");
    } else {
      showToast(message, "error");
    }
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
  if (diagnostics && diagnostics.category === "integrity") {
    return t("The backup could not be created because a class schedule has no matching class. Check the class data and try again.");
  }
  if (diagnostics && diagnostics.category === "integrity") {
    return `${t("The backup could not be created because related records do not match. Table:")} ${diagnostics.tableName}`;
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
  form.elements.phone.value = typeof student?.phone === "string" ? student.phone : "";
  form.elements.learningStatus.value = student?.learningStatus || "Active";
  populateClassOptions(student?.classId || "");
  const dialog = document.getElementById("student-dialog");
  dialog.showModal();
  form.elements.name.focus();
}

async function copyStudentPhone(button) {
  const student = getStudent(button.dataset.copyStudent);
  const phone = typeof student?.phone === "string" ? student.phone : "";
  if (!phone) {
    showToast(t("Could not copy phone number."), "error");
    return;
  }

  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(phone);
    } else if (!copyTextWithLegacyApi(phone)) {
      throw new Error("Clipboard API is unavailable.");
    }
    showToast(t("Phone number copied!"), "success");
  } catch {
    showToast(t("Could not copy phone number. Check clipboard permissions and try again."), "error");
  }
}

function copyTextWithLegacyApi(text) {
  if (typeof document.execCommand !== "function") return false;

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.setAttribute("aria-hidden", "true");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  try {
    document.body.append(textarea);
    textarea.focus();
    textarea.select();
    return document.execCommand("copy");
  } finally {
    textarea.remove();
  }
}

const classForm = document.getElementById("class-form");

function readClassScheduleRows(form) {
  return Array.from(form.querySelectorAll(".class-schedule-row"), row => ({
    weekday: row.querySelector('[data-schedule-field="weekday"]').value,
    start_time: row.querySelector('[data-schedule-field="start_time"]').value,
    duration_minutes: row.querySelector('[data-schedule-field="duration_minutes"]').value
  }));
}

function updateClassScheduleControls() {
  const rows = Array.from(classForm.querySelectorAll(".class-schedule-row"));
  const weekdaySelects = rows.map(row => row.querySelector('[data-schedule-field="weekday"]'));

  weekdaySelects.forEach((select, index) => {
    Array.from(select.options).forEach(option => {
      option.disabled = weekdaySelects.some((other, otherIndex) =>
        otherIndex !== index && other.value === option.value
      );
    });
    select.dataset.previousValue = select.value;
    rows[index].querySelector("[data-remove-class-schedule]").disabled = rows.length <= 1;
  });

  const addButton = classForm.querySelector("[data-add-class-schedule]");
  addButton.disabled = rows.length >= classScheduleUtils.WEEKDAY_CODES.length;
}

function renderClassScheduleInputs(schedules) {
  const container = classForm.querySelector("#class-schedule-list");
  if (!schedules.length) {
    container.innerHTML = `<p class="class-schedule-empty">${t("No saved sessions.")}</p>`;
    updateClassScheduleControls();
    return;
  }

  container.innerHTML = schedules.map((schedule, index) => {
    const weekday = Number(schedule.weekday);
    const startTime = classScheduleUtils.formatStoredTime(schedule.start_time);
    const duration = Number(schedule.duration_minutes);
    const weekdayOptions = classScheduleUtils.WEEKDAY_CODES.map((day, dayIndex) =>
      `<option value="${dayIndex + 1}" ${dayIndex + 1 === weekday ? "selected" : ""}>${t(day)}</option>`
    ).join("");
    const durationOptions = [60, 90, 120].map(minutes =>
      `<option value="${minutes}" ${minutes === duration ? "selected" : ""}>${t(`${minutes} minutes`)}</option>`
    ).join("");

    return `<div class="class-schedule-row" role="group" aria-label="${t("Session")} ${index + 1}">
      <label>${t("Weekday")}
        <select data-schedule-field="weekday" aria-label="${t("Weekday")} ${index + 1}">
          ${weekdayOptions}
        </select>
      </label>
      <label>${t("Start time")}
        <input type="time" required value="${escapeHtml(startTime)}" data-schedule-field="start_time" aria-label="${t("Start time")} ${index + 1}">
      </label>
      <label>${t("Duration")}
        <select data-schedule-field="duration_minutes" aria-label="${t("Duration")} ${index + 1}">
          ${durationOptions}
        </select>
      </label>
      <button type="button" class="secondary class-schedule-remove" data-remove-class-schedule aria-label="${t("Remove session")} ${index + 1}">${t("Remove session")}</button>
    </div>`;
  }).join("");

  updateClassScheduleControls();
}

classForm.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add-class-schedule]");
  if (addButton) {
    const schedules = readClassScheduleRows(classForm);
    if (schedules.length >= classScheduleUtils.WEEKDAY_CODES.length) return;

    const usedWeekdays = new Set(schedules.map(schedule => Number(schedule.weekday)));
    const nextWeekday = classScheduleUtils.WEEKDAY_CODES.findIndex(
      (_, index) => !usedWeekdays.has(index + 1)
    ) + 1;
    schedules.push({
      weekday: nextWeekday,
      start_time: "18:00",
      duration_minutes: 60
    });
    renderClassScheduleInputs(schedules);
    return;
  }

  const removeButton = event.target.closest("[data-remove-class-schedule]");
  if (!removeButton || removeButton.disabled) return;
  const rows = readClassScheduleRows(classForm);
  const rowIndex = Array.from(classForm.querySelectorAll(".class-schedule-row"))
    .indexOf(removeButton.closest(".class-schedule-row"));
  if (rows.length <= 1 || rowIndex < 0) return;
  rows.splice(rowIndex, 1);
  renderClassScheduleInputs(rows);
});

classForm.addEventListener("change", event => {
  if (!event.target.matches('[data-schedule-field="weekday"]')) return;

  const select = event.target;
  const duplicate = Array.from(classForm.querySelectorAll('[data-schedule-field="weekday"]'))
    .some(other => other !== select && other.value === select.value);
  if (duplicate) {
    select.value = select.dataset.previousValue;
    showToast(t("A class can only have one session per weekday."), "error");
  }
  updateClassScheduleControls();
});

function openClassDialog(id = "") {
  const classItem = id ? getClass(id) : null;
  const title = document.getElementById("class-dialog-title");
  title.dataset.i18n = classItem ? "Edit class" : "Add class";
  title.textContent = t(title.dataset.i18n);
  classForm.reset();
  classForm.elements.id.value = classItem?.id || "";
  classForm.elements.name.value = classItem?.name || "";
  classForm.elements.coach.value = classItem?.coach || "";
  classForm.elements.capacity.value = classItem?.capacity || 12;
  const feeConfiguration = data.classFeePolicies.find(
    item => String(item.class_id) === String(classItem?.id)
  );
  classForm.elements.fee_type.value = feeConfiguration?.fee_type || "monthly_fixed";
  classForm.dataset.isNewClass = String(!classItem);

  const schedules = classItem
    ? classScheduleUtils.sortSchedules(
        data.classSchedules.filter(schedule => schedule.class_id === classItem.id)
      )
    : [{ weekday: 1, start_time: "18:00", duration_minutes: 60 }];
  renderClassScheduleInputs(schedules);
  document.getElementById("class-dialog").showModal();
  classForm.elements.name.focus();
}

document.addEventListener("submit", async event => {
  if (event.target.matches("[data-fee-edit-form]")) event.preventDefault();
  if (event.target.matches("#expense-form")) {
    event.preventDefault();
    await submitExpenseForm(event.target);
  }
  if (event.target.matches("#personal-calendar-form")) {
    event.preventDefault();
    try {
      await savePersonalCalendarForm(event.target);
    } catch (error) {
      reportCalendarError("Could not save schedule:", error);
    }
  }
});

document.addEventListener("change", event => {
  if (event.target.matches("#calendar-date-picker")) {
    calendarAnchorDate = event.target.value;
    renderCalendarView();
    return;
  }
  if (event.target.matches("#calendar-free-toggle")) {
    calendarShowFree = event.target.checked;
    renderCalendarView();
    return;
  }
  if (event.target.matches("#personal-calendar-form [name='recurrence_rule'], #personal-calendar-form [name='recurrence_end_mode']")) {
    setPersonalRecurrenceVisibility(event.target.form);
    return;
  }
  if (event.target.matches("#expense-period-filter")) {
    expensePeriod = event.target.value;
    expenseEditingId = "";
    renderExpenses();
    return;
  }
  if (event.target.matches("#fee-period-filter, #fee-class-filter, #fee-status-filter")) {
    feePeriodFilter = document.getElementById("fee-period-filter").value;
    feeClassFilter = document.getElementById("fee-class-filter").value;
    feeStatusFilter = document.getElementById("fee-status-filter").value;
    applyFeeListFilters();
    return;
  }

  const feeBatchForm = event.target.closest("#fee-batch-form");
  if (feeBatchForm) {
    if (event.target.matches("[data-fee-preview-mode]")) {
      refreshFeeBatchPreviewFromRows(feeBatchForm);
      return;
    }
    if (["class_id", "period", "scope", "student_id", "calculation_mode"].includes(event.target.name)) {
      clearFeeBatchPreview(feeBatchForm);
      if (["class_id", "period", "scope", "student_id"].includes(event.target.name)) {
        feeBatchForm.elements.manual_amount.value = "";
      }
      updateFeeBatchForm(feeBatchForm);
      if (event.target.name === "class_id" || event.target.name === "period") {
        suggestAutomaticFeeRates(feeBatchForm);
      }
      return;
    }
  }

});

document.addEventListener("input", event => {
  const feeBatchForm = event.target.closest("#fee-batch-form");
  if (feeBatchForm) {
    if (event.target.matches("[data-fee-manual-amount]")) {
      feeBatchForm._feeBatchManualAmounts = feeBatchForm._feeBatchManualAmounts || {};
      feeBatchForm._feeBatchManualAmounts[event.target.dataset.feeManualAmount] = event.target.value;
      updateFeeBatchSaveButton(feeBatchForm);
      return;
    }
    if (["monthly_amount", "coach_rate", "court_rate", "manual_amount"].includes(event.target.name)) {
      clearFeeBatchPreview(feeBatchForm);
      updateFeeBatchForm(feeBatchForm);
      return;
    }
  }

});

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
    phone: form.elements.phone.value,
    classId: form.elements.classId.value,
    learningStatus: form.elements.learningStatus.value
  };
  if (!record.name) return;
  const editing = Boolean(form.elements.id.value);
  const button = form.querySelector('button[type="submit"]');
  const saved = await runCoreMutation(
    button,
    "Could not save student:",
    "Saved successfully in Supabase.",
    () => editing
      ? supabaseClient.from("students").update(record).eq("id", record.id).select(STUDENT_COLUMNS).single()
      : supabaseClient.from("students").insert(record).select(STUDENT_COLUMNS).single(),
    result => upsertLoadedRecord("students", result)
  );
  if (saved) document.getElementById("student-dialog").close();
});

classForm.addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  let schedules;
  try {
    schedules = classScheduleUtils.normalizeScheduleList(readClassScheduleRows(form));
  } catch (error) {
    showToast(errorText(error), "error");
    return;
  }

  const isNew = form.dataset.isNewClass === "true";
  const record = {
    id: form.elements.id.value || uid("c"),
    name: form.elements.name.value.trim(),
    coach: form.elements.coach.value.trim(),
    capacity: Number(form.elements.capacity.value)
  };
  if (!record.name || !record.coach || record.capacity < 1) return;
  form.elements.id.value = record.id;
  const button = form.querySelector('button[type="submit"]');
  const saved = await runCoreMutation(
    button,
    "Could not save class:",
    "Saved successfully in Supabase.",
    () => supabaseClient.rpc("save_class_with_fee_type", {
      p_class_id: record.id,
      p_name: record.name,
      p_coach: record.coach,
      p_capacity: record.capacity,
      p_fee_type: form.elements.fee_type.value,
      p_schedules: schedules,
      p_is_new: isNew
    }),
    result => {
      if (!result || typeof result !== "object" || result.id !== record.id) {
        throw new Error(t("Supabase returned an invalid class response."));
      }
      upsertLoadedRecord("classes", result);
      data.classFeePolicies = data.classFeePolicies.filter(
        item => String(item.class_id) !== String(record.id)
      );
      data.classFeePolicies.push({
        class_id: record.id,
        fee_type: form.elements.fee_type.value
      });
    }
  );
  if (saved) document.getElementById("class-dialog").close();
});

document.getElementById("language-toggle").addEventListener("click", () => {
  language = language === "en" ? "vi" : "en";
  applyTranslations();
  if (currentSupabaseSession && location.hash.replace("#", "") === "overview") {
    renderOverviewContent();
  }
  if (currentSupabaseSession && location.hash.replace("#", "") === "classes") {
    renderClasses();
    const classDetailsDialog = document.getElementById("class-details-dialog");
    if (classDetailsDialog.open) openClassDetailsDialog(classDetailsDialog.dataset.classId);
  }
  if (currentSupabaseSession && location.hash.replace("#", "") === "attendance") {
    renderAttendanceView(
      document.getElementById("attendance-class")?.value || "",
      document.getElementById("attendance-date")?.value || todayISO()
    );
  }
  if (document.getElementById("class-dialog").open) {
    renderClassScheduleInputs(readClassScheduleRows(classForm));
  }
  try {
    localStorage.setItem(LANGUAGE_KEY, language);
  } catch (error) {
    console.warn("Could not save the language preference.", error);
    alert(t("Could not save your language choice."));
  }
  navigate();
});

const settingsMenu = document.getElementById("settings-menu");
settingsMenu.addEventListener("click", event => {
  const menuLink = event.target.closest("a");
  if (!menuLink) return;
  if (menuLink.hash === "#calendar") {
    calendarAnchorDate = calendarUtils.todayInTimeZone();
  }
  closeSettingsMenu();
});

document.addEventListener("click", event => {
  const settingsButton = document.getElementById("settings-toggle");
  if (settingsMenu.hidden || settingsMenu.contains(event.target) || settingsButton.contains(event.target)) return;
  closeSettingsMenu();
});

document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  if (!document.getElementById("mobile-more-menu").hidden) {
    event.preventDefault();
    setMobileMoreOpen(false, true);
    return;
  }
  if (settingsMenu.hidden) return;
  event.preventDefault();
  closeSettingsMenu(true);
});

document.addEventListener("click", event => {
  const moreMenu = document.getElementById("mobile-more-menu");
  const moreButton = document.querySelector("[data-mobile-more-toggle]");
  if (moreMenu.hidden || moreMenu.contains(event.target) || moreButton.contains(event.target)) return;
  setMobileMoreOpen(false);
});

window.addEventListener("resize", positionSettingsMenu);
window.addEventListener("scroll", () => {
  if (!settingsMenu.hidden) closeSettingsMenu();
}, { passive: true });

document.getElementById("settings-toggle").addEventListener("click", () => {
  if (!currentSupabaseSession) return;
  setSettingsMenuOpen(settingsMenu.hidden);
});

applyTranslations();
navigate();
initializeSupabaseAuth();
