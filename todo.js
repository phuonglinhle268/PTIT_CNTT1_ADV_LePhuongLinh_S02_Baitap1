const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');
const USAGE = 'Cách dùng: node todo.js <add "<tên>" | list | done <số> | rename <số> "<tên mới>">';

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

function cmdAdd(args) {
  if (args.length === 0) {
    fail('Lỗi: tên việc không được rỗng.');
  }
  const title = args[0].trim();
  if (!title) {
    fail('Lỗi: tên việc không được rỗng.');
  }
  const data = loadData();
  const task = { id: data.nextId, title, done: false };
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
    console.log(`#${task.id} [${mark}] ${task.title}`);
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
    default:
      fail(`Lỗi: lệnh không hợp lệ. ${USAGE}`);
  }
}

main();
