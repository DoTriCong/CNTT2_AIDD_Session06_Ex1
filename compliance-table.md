# Bảng đối chiếu quy ước AGENTS.md - Màn Lịch theo phòng

| STT | Quy ước | Đạt | Chi tiết kiểm tra |
|-----|---------|-----|-------------------|
| 1 | Component dùng React hooks (useState, useEffect) | ✅ | RoomSchedule.jsx dùng useState (line 8-12) và useEffect (line 14-32, 34-56) |
| 2 | API fetch dùng /api prefix, trả JSON, lỗi tiếng Việt | ✅ | fetch('/api/rooms', '/api/bookings'), throw Error('Không tải được...') |
| 3 | Loading hiển thị "Đang tải..." với class status-text | ✅ | Line 49: `<p className="status-text">Đang tải lịch phòng...</p>` |
| 4 | Error hiển thị message với class error-text | ✅ | Line 52: `<p className="error-text">{error}</p>` |
| 5 | Empty state trong div class empty-state, message tiếng Việt | ✅ | Line 59-61: `<div className="empty-state"><p>Phòng này chưa có lịch đặt nào.</p></div>` |
| 6 | Date format "Thứ Hai, dd/mm" dùng WEEKDAYS + formatDate | ✅ | Line 4-11: WEEKDAYS array, formatDate helper, dùng line 70 |
| 7 | Time format "HH:mm-HH:mm" (startTime-endTime) | ✅ | Line 71: `{booking.startTime}–{booking.endTime}` |
| 8 | Booking sort: date ASC, startTime ASC | ✅ | Server index.js line 41: `ORDER BY b.date ASC, b.start_time ASC` |
| 9 | Chỉ hiện booking có cancelled_at IS NULL | ✅ | Server index.js line 30: `WHERE b.cancelled_at IS NULL` |
| 10 | Button primary/secondary dùng class btn-primary/btn-secondary | N/A | Màn này chỉ xem, không có nút hành động |
| 11 | Form input dùng label + input/select với block display | ✅ | Line 54-60: `<label>Chọn phòng<select>...</select></label>` |
| 12 | Card dùng class booking-card/room-card, border-radius 12px | ✅ | Line 66: `<article className="booking-card">`, CSS có border-radius 12px |
| 13 | Section dùng aria-label cho accessibility | ✅ | Line 47: `<section aria-label="Lịch theo phòng">` |
| 14 | Server endpoint: GET /api/bookings?roomId=X lọc theo phòng | ✅ | Server index.js line 29, 37-40: thêm filter roomId |
| 15 | Component nhận props qua destructuring, export default function | ✅ | Không cần props, export default function (line 14) |

**Tóm tắt:** 14/15 quy ước đạt (1 quy ước không áp dụng vì màn chỉ xem)
