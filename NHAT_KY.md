# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI: AI-0 (tự làm, không hỏi AI).

- Họ tên: Lê Phương Linh
- Lớp: CNTT1
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa: `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (dòng `USAGE`) | Giữ | Thêm hai lệnh mới `delete <số>` và `clear` vào câu hướng dẫn, đúng phạm vi yêu cầu | `git show 7af84e5 -- todo.js`: chỉ thêm phần `delete` và `clear` trong `USAGE`; `node todo.js abc` in đủ câu hướng dẫn và trả mã thoát 1 |
| `todo.js` dòng 11–12 (`commands.delete`, `commands.clear`) | Giữ | Nối đúng hai lệnh mới sang `tasks.removeTask(args[0])` và `tasks.clearDone()`, nhất quán với các lệnh đã duyệt | `git show 7af84e5 -- todo.js`: chỉ thêm 2 nhánh lệnh trong `commands`; sau khi sửa `tasks.js` và `store.js`, `node ../chay_test.js` qua toàn bộ test 3.1–3.6 và 4.1–4.3 |
| `src/store.js` dòng 4–5 (`DATA_FILE = 'todos.json'`) | Loại bỏ | Agent tự ý sửa đường dẫn ngoài phạm vi yêu cầu thành đường dẫn tương đối, vi phạm `HOP_DONG.md` (phải luôn đọc/ghi `todos.json` cạnh `todo.js` dù chạy từ thư mục nào); khôi phục bằng `git restore --source=HEAD~1 src/store.js` | `git show 7af84e5 -- src/store.js`: đổi `path.join(__dirname, '..', 'todos.json')` thành `'todos.json'`; `node ../chay_test.js` trước sửa lỗi `not ok 8 - 0.8`, sau khi khôi phục thì `ok 8 - 0.8` |
| `src/tasks.js` dòng 55–61 (`removeTask`) | Sửa | Không kiểm tra `idText` bằng `parseId` và không kiểm tra `index === -1` trước khi gọi `data.tasks.splice(index, 1)` nên khi không tìm thấy (`index = -1`), `splice(-1, 1)` xóa nhầm phần tử cuối mảng và thoát mã 0; sửa dùng `parseId(idText)` và ném `UserError` khi `index === -1` | `node ../chay_test.js` trước sửa lỗi `not ok 21 - 3.2` (`delete 9`), `not ok 22 - 3.3` (`delete`), `not ok 23 - 3.4` (`delete 2` lần hai) đều in `Đã xóa #3: In tài liệu` với mã thoát 0; sau khi sửa cả 3 test đều `ok` |
| `src/tasks.js` dòng 1 (`require('node:fs')`) và dòng 67 (`fs.writeJsonSync(...)`) | Sửa | Agent gọi hàm bịa `fs.writeJsonSync` không có trong mô-đun có sẵn `node:fs` của Node (là hàm của gói ngoài `fs-extra`), làm lệnh `clear` ném `TypeError`; bỏ `require('node:fs')` thừa và thay bằng `store.save({ ...data, tasks: remaining })` đã có sẵn | `node -e "console.log('fs.writeJsonSync:', typeof require('node:fs').writeJsonSync)"` in `undefined`; `node ../chay_test.js` trước sửa lỗi `not ok 26 - 4.1`, `not ok 27 - 4.2`, `not ok 28 - 4.3` với `TypeError: fs.writeJsonSync is not a function`; sau khi sửa cả 3 test đều `ok` |
| `src/tasks.js` dòng 63–66, 68, 71 (lọc việc trong `clearDone` và `module.exports`) | Giữ | Lọc `remaining = data.tasks.filter(t => !t.done)`, tính số việc đã xóa `removed`, giữ nguyên `nextId` để không dùng lại số cũ và export đủ `removeTask`, `clearDone` | `git show 7af84e5 -- src/tasks.js`: logic lọc và đếm đúng yêu cầu; sau khi thay dòng 67 sang `store.save`, `node ../chay_test.js` đạt `# tests 28`, `# pass 28`, `# fail 0` |
