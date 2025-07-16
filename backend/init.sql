-- Таблица школ
CREATE TABLE IF NOT EXISTS school (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  address TEXT
);

-- Классы
CREATE TABLE IF NOT EXISTS class_entity (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  schoolId INTEGER,
  FOREIGN KEY (schoolId) REFERENCES school(id)
);

-- Пользователи
CREATE TABLE IF NOT EXISTS user (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL,
  fullName TEXT,
  email TEXT,
  classEntityId INTEGER,
  parentId INTEGER,
  birthDate DATE,
  settings TEXT,
  FOREIGN KEY (classEntityId) REFERENCES class_entity(id),
  FOREIGN KEY (parentId) REFERENCES user(id)
);

-- Коды регистрации
CREATE TABLE IF NOT EXISTS registration_code (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL,
  classEntityId INTEGER,
  schoolId INTEGER,
  isUsed BOOLEAN DEFAULT 0,
  FOREIGN KEY (classEntityId) REFERENCES class_entity(id),
  FOREIGN KEY (schoolId) REFERENCES school(id)
);

-- Домашние задания
CREATE TABLE IF NOT EXISTS homework (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  classId INTEGER,
  subject TEXT NOT NULL,
  dueDate DATE,
  title TEXT NOT NULL,
  description TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  authorId INTEGER,
  FOREIGN KEY (classId) REFERENCES class_entity(id),
  FOREIGN KEY (authorId) REFERENCES user(id)
);

-- Оценки
CREATE TABLE IF NOT EXISTS grade (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  studentId INTEGER,
  subject TEXT NOT NULL,
  value TEXT NOT NULL,
  date DATE,
  teacherId INTEGER,
  FOREIGN KEY (studentId) REFERENCES user(id),
  FOREIGN KEY (teacherId) REFERENCES user(id)
);

-- Расписание
CREATE TABLE IF NOT EXISTS schedule (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  classId INTEGER,
  subject TEXT NOT NULL,
  dayOfWeek INTEGER NOT NULL,
  lessonNumber INTEGER NOT NULL,
  teacherId INTEGER,
  FOREIGN KEY (classId) REFERENCES class_entity(id),
  FOREIGN KEY (teacherId) REFERENCES user(id)
);

-- Сообщения
CREATE TABLE IF NOT EXISTS message (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  senderId INTEGER,
  recipientId INTEGER,
  text TEXT NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (senderId) REFERENCES user(id),
  FOREIGN KEY (recipientId) REFERENCES user(id)
);

-- Новости
CREATE TABLE IF NOT EXISTS news (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  text TEXT NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  authorId INTEGER NOT NULL,
  schoolId INTEGER,
  classEntityId INTEGER,
  FOREIGN KEY (authorId) REFERENCES user(id),
  FOREIGN KEY (schoolId) REFERENCES school(id),
  FOREIGN KEY (classEntityId) REFERENCES class_entity(id)
); 