const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');
const USAGE = 'Cách dùng: node todo.js <add "<tên>" [--due YYYY-MM-DD] | list | done <số> | rename <số> "<tên mới>" | delete <số>>';

function fail(message) {
  console.error(message);
  process.exit(1);
}

function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    return { nextId: 1, todos: [] };
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  const parsed = JSON.parse(raw);
  if (Array.isArray(parsed)) {
    const maxId = parsed.reduce((max, t) => Math.max(max, Number(t.id) || 0), 0);
    return { nextId: maxId + 1, todos: parsed };
  }
  const todos = Array.isArray(parsed.todos) ? parsed.todos : [];
  const maxId = todos.reduce((max, t) => Math.max(max, Number(t.id) || 0), 0);
  const nextId = Number.isInteger(parsed.nextId) && parsed.nextId > maxId ? parsed.nextId : maxId + 1;
  return { nextId, todos };
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function parseId(raw) {
  if (typeof raw !== 'string' || !/^[1-9]\d*$/.test(raw)) {
    return null;
  }
  return Number(raw);
}

function isValidDate(str) {
  if (typeof str !== 'string') return false;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str);
  if (!m) return false;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const d = new Date(Date.UTC(year, month - 1, day));
  return d.getUTCFullYear() === year && d.getUTCMonth() === month - 1 && d.getUTCDate() === day;
}

function cmdAdd(args) {
  if (args.length === 0) {
    fail('Lỗi: tên việc không được rỗng.');
  }
  const title = args[0].trim();
  if (!title) {
    fail('Lỗi: tên việc không được rỗng.');
  }
  let due = null;
  if (args.length > 1) {
    if (args[1] !== '--due') {
      fail('Lỗi: tham số không hợp lệ.');
    }
    if (args.length < 3 || !args[2]) {
      fail('Lỗi: thiếu ngày hạn sau --due.');
    }
    if (!isValidDate(args[2])) {
      fail('Lỗi: ngày hạn không hợp lệ (cần đúng dạng YYYY-MM-DD và là ngày có thật).');
    }
    due = args[2];
  }
  const data = loadData();
  const task = due ? { id: data.nextId, title, done: false, due } : { id: data.nextId, title, done: false };
  data.todos.push(task);
  data.nextId += 1;
  saveData(data);
  console.log(`Đã thêm #${task.id}: ${task.title}`);
}

function cmdList() {
  const data = loadData();
  if (data.todos.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  const sorted = [...data.todos].sort((a, b) => a.id - b.id);
  for (const task of sorted) {
    const mark = task.done ? 'x' : ' ';
    const duePart = task.due ? ` (hạn ${task.due})` : '';
    console.log(`#${task.id} [${mark}] ${task.title}${duePart}`);
  }
}

function cmdDone(args) {
  const id = parseId(args[0]);
  if (id === null) {
    fail('Lỗi: số việc không hợp lệ.');
  }
  const data = loadData();
  const task = data.todos.find(t => t.id === id);
  if (!task) {
    fail(`Lỗi: không tìm thấy việc #${id}.`);
  }
  task.done = true;
  saveData(data);
  console.log(`Đã xong #${task.id}: ${task.title}`);
}

function cmdRename(args) {
  const id = parseId(args[0]);
  if (id === null) {
    fail('Lỗi: số việc không hợp lệ.');
  }
  if (args.length < 2 || typeof args[1] !== 'string' || !args[1].trim()) {
    fail('Lỗi: tên mới không được rỗng.');
  }
  const newTitle = args[1].trim();
  const data = loadData();
  const task = data.todos.find(t => t.id === id);
  if (!task) {
    fail(`Lỗi: không tìm thấy việc #${id}.`);
  }
  task.title = newTitle;
  saveData(data);
  console.log(`Đã đổi tên #${task.id}: ${task.title}`);
}

function cmdDelete(args) {
  const id = parseId(args[0]);
  if (id === null) {
    fail('Lỗi: số việc không hợp lệ.');
  }
  const data = loadData();
  const idx = data.todos.findIndex(t => t.id === id);
  if (idx === -1) {
    fail(`Lỗi: không tìm thấy việc #${id}.`);
  }
  const [removed] = data.todos.splice(idx, 1);
  saveData(data);
  console.log(`Đã xóa #${removed.id}: ${removed.title}`);
}

function main() {
  const [command, ...args] = process.argv.slice(2);
  switch (command) {
    case 'add':
      cmdAdd(args);
      break;
    case 'list':
      cmdList();
      break;
    case 'done':
      cmdDone(args);
      break;
    case 'rename':
      cmdRename(args);
      break;
    case 'delete':
      cmdDelete(args);
      break;
    default:
      fail(`Lỗi: lệnh không hợp lệ. ${USAGE}`);
  }
}

main();
