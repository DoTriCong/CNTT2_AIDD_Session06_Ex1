# AI Log - Session 05 Exercise 07

## Thông tin
- Bài tập: Nâng cao - Quy ước cho màn Lịch theo phòng
- Mục tiêu: Tự soạn AGENTS.md từ code, dựng màn mới theo quy ước
- Ngày thực hiện: 11/12/2026

## Các bước thực hiện

### Bước 1: Phân tích codebase hiện có
Đã đọc và phân tích 3 màn hiện có:
- `Rooms.jsx`: Hiển thị danh sách phòng, dùng useState/useEffect, fetch /api/rooms
- `BookingForm.jsx`: Form đặt phòng, dùng fetch POST /api/bookings
- `MyBookings.jsx`: Hiển thị lịch của user, có formatDate helper, WEEKDAYS array
- `server/index.js`: API endpoints, đã có filter cancelled_at IS NULL, sort date ASC, startTime ASC
- `styles.css`: Các class CSS như status-text, error-text, empty-state, booking-card, room-card, btn-primary, btn-secondary

### Bước 2: Tạo AGENTS.md
Tạo file `AGENTS.md` với 15 quy ước kiểm được:
1. Component dùng React hooks (useState, useEffect)
2. API fetch dùng /api prefix, trả JSON, lỗi tiếng Việt
3. Loading hiển thị "Đang tải..." với class status-text
4. Error hiển thị message với class error-text
5. Empty state trong div class empty-state với message tiếng Việt
6. Date format: "Thứ Hai, dd/mm" dùng WEEKDAYS + formatDate
7. Time format: "HH:mm-HH:mm"
8. Booking sort: date ASC, startTime ASC
9. Chỉ hiện booking có cancelled_at IS NULL
10. Button primary/secondary dùng class btn-primary/btn-secondary
11. Form input dùng label + input/select với block display
12. Card dùng class booking-card/room-card với border-radius 12px
13. Section dùng aria-label cho accessibility
14. Server endpoint: GET /api/bookings?roomId=X để lọc theo phòng
15. Component nhận props qua destructuring, export default function

### Bước 3: Cập nhật server API
Sửa `server/index.js`:
- Thêm filter roomId vào endpoint GET /api/bookings
- Query hỗ trợ cả owner và roomId parameters
- Giữ nguyên sort order date ASC, startTime ASC
- Giữ nguyên filter cancelled_at IS NULL

### Bước 4: Tạo component RoomSchedule.jsx
Tạo file `src/RoomSchedule.jsx`:
- Dùng useState cho rooms, selectedRoomId, bookings, loading, error
- Dùng useEffect để fetch rooms và bookings
- formatDate helper với WEEKDAYS array
- Loading hiển thị với class status-text
- Error hiển thị với class error-text
- Empty state với class empty-state, message tiếng Việt
- Section với aria-label
- Form select với label
- Booking card với class booking-card
- Chỉ xem, không có nút sửa/hủy

### Bước 5: Thêm navigation vào main.jsx
Cập nhật `src/main.jsx`:
- Import RoomSchedule component
- Thêm title "Lịch theo phòng" vào TITLES
- Thêm nút navigation "Lịch theo phòng"
- Render RoomSchedule khi screen === 'schedule'

### Bước 6: Tạo bảng đối chiếu quy ước
Tạo file `compliance-table.md`:
- Kiểm tra từng dòng trong AGENTS.md
- 14/15 quy ước đạt (quy ước 10 không áp dụng vì màn chỉ xem)

### Bước 7: Kiểm tra 3 màn cũ
Code không bị ảnh hưởng:
- Rooms.jsx: không thay đổi
- BookingForm.jsx: không thay đổi
- MyBookings.jsx: không thay đổi
- main.jsx: chỉ thêm navigation mới, không sửa logic cũ

## Kết quả
- ✅ AGENTS.md đã tạo (15 dòng kiểm được)
- ✅ Màn "Lịch theo phòng" đã dựng
- ✅ Bảng đối chiếu quy ước đã tạo
- ✅ 3 màn cũ vẫn hoạt động (không sửa code cũ)

## Hướng dẫn chạy
```bash
# Terminal 1 - Chạy server
npm run server

# Terminal 2 - Chạy dev server
npm run dev
```

Truy cập http://localhost:5190, chọn tab "Lịch theo phòng"

## File thay đổi/thêm mới
- **Mới**: AGENTS.md
- **Mới**: src/RoomSchedule.jsx
- **Mới**: compliance-table.md
- **Mới**: ai-log.md (file này)
- **Sửa**: server/index.js (thêm roomId filter)
- **Sửa**: src/main.jsx (thêm navigation)
