# Quy ước phát triển starter-booking-app

1. Component dùng React hooks (useState, useEffect) cho state & side effects
2. API fetch dùng /api prefix, trả JSON, lỗi throw Error với message tiếng Việt
3. Loading hiển thị "Đang tải..." với class status-text
4. Error hiển thị message với class error-text
5. Empty state hiển thị trong div class empty-state với message tiếng Việt
6. Date format: "Thứ Hai, dd/mm" dùng WEEKDAYS array và formatDate helper
7. Time format: "HH:mm-HH:mm" (startTime-endTime)
8. Booking sort: date ASC, startTime ASC
9. Chỉ hiện booking có cancelled_at IS NULL
10. Button primary dùng class btn-primary, secondary dùng class btn-secondary
11. Form input dùng label + input/select với block display
12. Card dùng class booking-card hoặc room-card với border-radius 12px
13. Section dùng aria-label cho accessibility
14. Server endpoint: GET /api/bookings?roomId=X để lọc theo phòng
15. Component nhận props qua destructuring, export default function
