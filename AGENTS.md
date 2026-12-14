# Quy ước phát triển ứng dụng đặt phòng

## Quy tắc giao diện

1. **Màu thương hiệu**: Màu chính của công ty là đỏ `#b3121b`. Sử dụng màu này cho:
   - Nút chính (primary buttons)
   - Mục đang chọn trong navigation
   - Các điểm nhấn quan trọng

2. **Định dạng ngày tháng**: Ngày hiển thị cho người dùng phải có dạng `dd/mm/yyyy` (ví dụ: 14/12/2026). Trong database vẫn lưu dạng ISO `yyyy-mm-dd`.

3. **Bố cục danh sách**: Mọi danh sách (phòng, lịch đặt) phải trình bày bằng thẻ (card layout), không dùng bảng. Điều này giúp hiển thị tốt trên điện thoại.

4. **Xác nhận hủy**: Trước khi hủy lịch phải hiển thị dialog xác nhận để tránh nhầm lẫn. Nút "Hủy lịch" đổi thành "Chắc chắn hủy" và thêm nút "Giữ lại".

5. **Thông báo**: Tất cả thông báo cho người dùng phải bằng tiếng Việt.

## Quy tắc dữ liệu

6. **Xử lý hủy lịch**: Khi hủy lịch, thay đổi `status` thành `cancelled` thay vì xóa dòng. Điều này giúp thống kê số lịch bị hủy vào cuối tháng.

7. **Quản lý phòng**: Phòng họp do bộ phận hành chính quản lý. Ứng dụng này chỉ hiển thị và đặt phòng, không có chức năng thêm, sửa, xóa phòng.

8. **Người dùng**: Chỉ có một người dùng thử là "Nam". Chưa cần triển khai tính năng đăng nhập.

9. **Dữ liệu mẫu**: Không chép tên, ảnh hay dữ liệu giả từ mockup vào ứng dụng. Chỉ sử dụng dữ liệu thực từ database.

## Quy tắc kỹ thuật

10. **API endpoints**:
    - GET `/api/rooms` - Lấy danh sách phòng
    - GET `/api/bookings?owner=Nam` - Lấy lịch của người dùng
    - GET `/api/bookings?roomId=X` - Lấy lịch theo phòng
    - POST `/api/bookings` - Tạo lịch mới
    - PATCH `/api/bookings/:id/cancel` - Hủy lịch (đổi status)
    - PATCH `/api/bookings/:id/reschedule` - Đổi giờ

11. **Kiểm tra xung đột**: Khi đặt hoặc đổi giờ lịch, phải kiểm tra xung đột với các lịch khác trong cùng phòng và cùng khung giờ.

12. **Ngôn ngữ**: Mọi text hiển thị trong UI phải bằng tiếng Việt.
