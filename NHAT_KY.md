# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Lê Phương Linh
- Lớp: CNTT1
- Bản Claude Code (`claude --version`): Không dùng trực tiếp (thực hiện qua AI coding agent)
- Chế độ đã dùng: Hỏi trước (Manual)
- Ngày làm: 08/12/2026

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng: `todo.js` cài đủ `add`, `list`, `done`, từ chối tên rỗng/khoảng trắng, lưu `todos.json` cạnh `todo.js` | `node ../starter/kiem_thu/chay.js 0`: `# tests 8`, `# pass 8`, `# fail 0`; thử tay `node todo.js done 9` trả mã thoát 1 | Giữ: đúng toàn bộ `HOP_DONG.md` và không có tệp hay gói ngoài phạm vi |
| 1 | Không thấy chỗ hỏng: lệnh `rename` đổi đúng tiêu đề cả việc chưa xong lẫn đã xong, giữ nguyên trạng thái `[x]`, từ chối tên rỗng/khoảng trắng và số không tồn tại | `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0`; `git diff --stat`: chỉ đổi `todo.js` (+23/-1) | Giữ: đúng phạm vi, toàn bộ 8 test lần 0 và 4 test lần 1 đều qua |
| 2 | Không thấy chỗ hỏng: hỗ trợ `--due YYYY-MM-DD`, kiểm ngày lịch có thật bằng `Date.UTC`, lưu trực tiếp chuỗi ngày nên đúng ở cả 3 múi giờ, `done` và `rename` giữ nguyên hạn | `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 19`, `# fail 0`; thử tay `node todo.js add "Ngày lỗi" --due 2026-02-30` trả mã thoát 1 | Giữ: đúng phạm vi, toàn bộ 19/19 test lần 0 đến 2 đều qua |
| 3 | Không thấy chỗ hỏng: lệnh `delete` xóa đúng theo số, không đổi số các việc còn lại, không tái sử dụng số đã xóa nhờ lưu `nextId`, từ chối số không hợp lệ hoặc xóa lặp | `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0`; thử tay `node todo.js delete 2` lần 2 trả mã thoát 1, xóa `#3` rồi thêm mới nhận `#4` | Giữ: đúng phạm vi, toàn bộ 25/25 test của cả 4 lần đều qua |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 (`todo.js`) | 8 / 8 | 8 / 8 | 1 | 0 |
| 1 | 1 (`todo.js`) | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | 1 (`todo.js`) | 19 / 19 | 19 / 19 | 1 | 0 |
| 3 | 1 (`todo.js`) | 25 / 25 | 25 / 25 | 1 | 0 |
