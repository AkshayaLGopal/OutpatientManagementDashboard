import sqlite3 from 'sqlite3';

// Create database
const db = new sqlite3.Database('./hospital.db', (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database.');
  }
});

// Create tables
db.serialize(() => {
  // Departments table
  db.run(`CREATE TABLE IF NOT EXISTS Departments (
    department_id INTEGER PRIMARY KEY AUTOINCREMENT,
    department_name TEXT NOT NULL
  )`);

  // Patients table
  db.run(`CREATE TABLE IF NOT EXISTS Patients (
    patient_id INTEGER PRIMARY KEY AUTOINCREMENT,
    patient_name TEXT NOT NULL,
    date_of_birth DATE,
    phone_number TEXT,
    email TEXT,
    gender TEXT
  )`);

  // Doctors table
  db.run(`CREATE TABLE IF NOT EXISTS Doctors (
    doctor_id INTEGER PRIMARY KEY AUTOINCREMENT,
    doctor_name TEXT NOT NULL,
    speciality TEXT,
    department_id INTEGER,
    FOREIGN KEY (department_id)
        REFERENCES Departments(department_id)
  )`);

  // Rooms table
  db.run(`CREATE TABLE IF NOT EXISTS Rooms (
    room_id INTEGER PRIMARY KEY AUTOINCREMENT,
    room_number TEXT,
    department_id INTEGER,
    FOREIGN KEY (department_id)
        REFERENCES Departments(department_id)
  )`);

  // Appointments table
  db.run(`CREATE TABLE IF NOT EXISTS Appointments (
    appointment_id INTEGER PRIMARY KEY AUTOINCREMENT,
    patient_id INTEGER,
    doctor_id INTEGER,
    room_id INTEGER,
    appointment_datetime DATETIME,
    status TEXT,
    wait_time INTEGER,
    FOREIGN KEY (patient_id)
        REFERENCES Patients(patient_id),
    FOREIGN KEY (doctor_id)
        REFERENCES Doctors(doctor_id),
    FOREIGN KEY (room_id)
        REFERENCES Rooms(room_id)
  )`);

  // Treatments table
  db.run(`CREATE TABLE IF NOT EXISTS Treatments (
    treatment_id INTEGER PRIMARY KEY AUTOINCREMENT,
    appointment_id INTEGER,
    treatment_description TEXT,
    FOREIGN KEY (appointment_id)
        REFERENCES Appointments(appointment_id)
  )`);

  // Doctor_Schedule table
  db.run(`CREATE TABLE IF NOT EXISTS Doctor_Schedule (
    schedule_id INTEGER PRIMARY KEY AUTOINCREMENT,
    doctor_id INTEGER,
    available_date DATE,
    available_time_slot TEXT,
    FOREIGN KEY (doctor_id)
        REFERENCES Doctors(doctor_id)
  )`);

  // Insert sample data
  const departments = [
    'Cardiology',
    'Neurology',
    'Orthopaedics',
    'Dermatology',
    'Paediatrics',
    'Oncology'
  ];

  const doctors = [
    { name: 'Dr. Wilson', speciality: 'Cardiologist', dept: 1 },
    { name: 'Dr. Brown', speciality: 'Neurologist', dept: 2 },
    { name: 'Dr. Lee', speciality: 'Orthopaedic Surgeon', dept: 3 },
    { name: 'Dr. Patel', speciality: 'Dermatologist', dept: 4 },
    { name: 'Dr. Green', speciality: 'Paediatrician', dept: 5 },
    { name: 'Dr. Clark', speciality: 'Oncologist', dept: 6 },
    { name: 'Dr. Turner', speciality: 'Cardiologist', dept: 1 },
    { name: 'Dr. Hall', speciality: 'Neurologist', dept: 2 },
    { name: 'Dr. Lewis', speciality: 'Orthopaedic Specialist', dept: 3 },
    { name: 'Dr. Walker', speciality: 'Paediatrician', dept: 5 }
  ];

  const rooms = [
    { number: 'C101', dept: 1 },
    { number: 'C102', dept: 1 },
    { number: 'N201', dept: 2 },
    { number: 'N202', dept: 2 },
    { number: 'O301', dept: 3 },
    { number: 'O302', dept: 3 },
    { number: 'D401', dept: 4 },
    { number: 'P501', dept: 5 },
    { number: 'P502', dept: 5 },
    { number: 'ON601', dept: 6 }
  ];

  const patients = [
    { name: 'Sarah Ahmed', dob: '1998-05-14', phone: '07123456789', email: 'sarah@email.com', gender: 'Female' },
    { name: 'Daniel Smith', dob: '1985-11-03', phone: '07987654321', email: 'daniel@email.com', gender: 'Male' },
    { name: 'Aisha Khan', dob: '1992-08-22', phone: '07111111111', email: 'aisha@email.com', gender: 'Female' },
    { name: 'Liam Johnson', dob: '1978-04-10', phone: '07222222222', email: 'liam@email.com', gender: 'Male' },
    { name: 'Emma Davis', dob: '2001-12-01', phone: '07333333333', email: 'emma@email.com', gender: 'Female' },
    { name: 'Noah Taylor', dob: '1990-03-17', phone: '07444444444', email: 'noah@email.com', gender: 'Male' },
    { name: 'Olivia Moore', dob: '1988-06-25', phone: '07555555555', email: 'olivia@email.com', gender: 'Female' },
    { name: 'William Harris', dob: '1975-09-09', phone: '07666666666', email: 'william@email.com', gender: 'Male' },
    { name: 'Sophia Martin', dob: '1996-01-15', phone: '07777777777', email: 'sophia@email.com', gender: 'Female' },
    { name: 'James Thompson', dob: '1982-11-28', phone: '07888888888', email: 'james@email.com', gender: 'Male' },
    { name: 'Isabella White', dob: '1994-02-05', phone: '07999999999', email: 'isabella@email.com', gender: 'Female' },
    { name: 'Benjamin Young', dob: '1987-07-13', phone: '07000000000', email: 'ben@email.com', gender: 'Male' }
  ];

  const appointments = [
    { patient_id: 1, doctor_id: 1, room_id: 1, datetime: '2026-04-15 09:30:00', status: 'Attended', wait_time: 12 },
    { patient_id: 2, doctor_id: 2, room_id: 3, datetime: '2026-04-15 10:00:00', status: 'Missed', wait_time: 0 },
    { patient_id: 3, doctor_id: 3, room_id: 5, datetime: '2026-04-15 11:00:00', status: 'Attended', wait_time: 25 },
    { patient_id: 4, doctor_id: 4, room_id: 7, datetime: '2026-04-16 09:15:00', status: 'Cancelled', wait_time: 0 },
    { patient_id: 5, doctor_id: 5, room_id: 8, datetime: '2026-04-16 10:45:00', status: 'Attended', wait_time: 8 },
    { patient_id: 6, doctor_id: 6, room_id: 10, datetime: '2026-04-16 13:00:00', status: 'Attended', wait_time: 17 },
    { patient_id: 7, doctor_id: 7, room_id: 2, datetime: '2026-04-17 09:00:00', status: 'Attended', wait_time: 30 },
    { patient_id: 8, doctor_id: 8, room_id: 4, datetime: '2026-04-17 11:30:00', status: 'Missed', wait_time: 0 },
    { patient_id: 9, doctor_id: 9, room_id: 6, datetime: '2026-04-17 14:00:00', status: 'Attended', wait_time: 14 },
    { patient_id: 10, doctor_id: 10, room_id: 9, datetime: '2026-04-18 09:45:00', status: 'Attended', wait_time: 9 },
    { patient_id: 11, doctor_id: 1, room_id: 1, datetime: '2026-04-18 10:15:00', status: 'Attended', wait_time: 21 },
    { patient_id: 12, doctor_id: 2, room_id: 3, datetime: '2026-04-18 15:00:00', status: 'Cancelled', wait_time: 0 },
    { patient_id: 1, doctor_id: 3, room_id: 5, datetime: '2026-04-19 08:30:00', status: 'Attended', wait_time: 18 },
    { patient_id: 2, doctor_id: 4, room_id: 7, datetime: '2026-04-19 09:30:00', status: 'Attended', wait_time: 11 },
    { patient_id: 3, doctor_id: 5, room_id: 8, datetime: '2026-04-19 10:00:00', status: 'Missed', wait_time: 0 },
    { patient_id: 4, doctor_id: 6, room_id: 10, datetime: '2026-04-19 11:00:00', status: 'Attended', wait_time: 26 },
    { patient_id: 5, doctor_id: 7, room_id: 2, datetime: '2026-04-20 09:00:00', status: 'Attended', wait_time: 15 },
    { patient_id: 6, doctor_id: 8, room_id: 4, datetime: '2026-04-20 10:00:00', status: 'Attended', wait_time: 13 },
    { patient_id: 7, doctor_id: 9, room_id: 6, datetime: '2026-04-20 13:30:00', status: 'Cancelled', wait_time: 0 },
    { patient_id: 8, doctor_id: 10, room_id: 9, datetime: '2026-04-20 14:00:00', status: 'Attended', wait_time: 7 }
  ];

  const treatments = [
    { appointment_id: 1, description: 'ECG monitoring' },
    { appointment_id: 3, description: 'Knee examination' },
    { appointment_id: 5, description: 'Routine child assessment' },
    { appointment_id: 6, description: 'Chemotherapy consultation' },
    { appointment_id: 7, description: 'Cardiac stress test' },
    { appointment_id: 9, description: 'Joint mobility assessment' },
    { appointment_id: 10, description: 'Vaccination' },
    { appointment_id: 11, description: 'Blood pressure assessment' },
    { appointment_id: 14, description: 'Skin condition diagnosis' },
    { appointment_id: 16, description: 'Cancer treatment review' }
  ];

  const schedules = [
    { doctor_id: 1, date: '2026-04-15', slot: '09:00-12:00' },
    { doctor_id: 2, date: '2026-04-15', slot: '10:00-14:00' },
    { doctor_id: 3, date: '2026-04-16', slot: '09:00-13:00' },
    { doctor_id: 4, date: '2026-04-16', slot: '08:00-12:00' },
    { doctor_id: 5, date: '2026-04-17', slot: '09:00-15:00' },
    { doctor_id: 6, date: '2026-04-17', slot: '11:00-16:00' },
    { doctor_id: 7, date: '2026-04-18', slot: '09:00-12:00' },
    { doctor_id: 8, date: '2026-04-18', slot: '10:00-14:00' },
    { doctor_id: 9, date: '2026-04-19', slot: '08:00-13:00' },
    { doctor_id: 10, date: '2026-04-20', slot: '09:00-15:00' }
  ];

  // Insert departments
  const deptStmt = db.prepare('INSERT INTO Departments (department_name) VALUES (?)');
  departments.forEach(dept => {
    deptStmt.run(dept);
  });
  deptStmt.finalize();

  // Insert doctors
  const docStmt = db.prepare('INSERT INTO Doctors (doctor_name, speciality, department_id) VALUES (?, ?, ?)');
  doctors.forEach(doc => {
    docStmt.run(doc.name, doc.speciality, doc.dept);
  });
  docStmt.finalize();

  // Insert rooms
  const roomStmt = db.prepare('INSERT INTO Rooms (room_number, department_id) VALUES (?, ?)');
  rooms.forEach(room => {
    roomStmt.run(room.number, room.dept);
  });
  roomStmt.finalize();

  // Insert patients
  const patStmt = db.prepare('INSERT INTO Patients (patient_name, date_of_birth, phone_number, email, gender) VALUES (?, ?, ?, ?, ?)');
  patients.forEach(pat => {
    patStmt.run(pat.name, pat.dob, pat.phone, pat.email, pat.gender);
  });
  patStmt.finalize();

  // Insert appointments
  const appStmt = db.prepare('INSERT INTO Appointments (patient_id, doctor_id, room_id, appointment_datetime, status, wait_time) VALUES (?, ?, ?, ?, ?, ?)');
  appointments.forEach(app => {
    appStmt.run(app.patient_id, app.doctor_id, app.room_id, app.datetime, app.status, app.wait_time);
  });
  appStmt.finalize();

  // Insert treatments
  const treatStmt = db.prepare('INSERT INTO Treatments (appointment_id, treatment_description) VALUES (?, ?)');
  treatments.forEach(treat => {
    treatStmt.run(treat.appointment_id, treat.description);
  });
  treatStmt.finalize();

  // Insert doctor schedules
  const schedStmt = db.prepare('INSERT INTO Doctor_Schedule (doctor_id, available_date, available_time_slot) VALUES (?, ?, ?)');
  schedules.forEach(sched => {
    schedStmt.run(sched.doctor_id, sched.date, sched.slot);
  });
  schedStmt.finalize();

  console.log('Database setup completed successfully!');
  console.log('Tables created: departments, doctors, patients, appointments');
  console.log('Sample data inserted for all tables');

  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err.message);
    } else {
      console.log('Database connection closed.');
    }
  });
});