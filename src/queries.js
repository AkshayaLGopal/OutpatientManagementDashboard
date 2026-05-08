import sqlite3 from 'sqlite3';

// SQL Queries for Business Intelligence Dashboard

// Query 1: Department Performance Analysis
// Shows appointment volumes, average wait times, and completion rates by department
export const DEPARTMENT_PERFORMANCE_QUERY = `
SELECT
  d.department_name,
  COUNT(a.appointment_id) as total_appointments,
  ROUND(AVG(a.wait_time), 1) as avg_wait_time_minutes,
  COUNT(CASE WHEN a.status = 'Attended' THEN 1 END) as completed_appointments,
  COUNT(CASE WHEN a.status = 'Missed' THEN 1 END) as no_show_appointments,
  ROUND(
    (COUNT(CASE WHEN a.status = 'Attended' THEN 1 END) * 100.0) / COUNT(a.appointment_id),
    1
  ) as completion_rate_percent,
  ROUND(
    (COUNT(CASE WHEN a.status = 'Missed' THEN 1 END) * 100.0) / COUNT(a.appointment_id),
    1
  ) as no_show_rate_percent
FROM Departments d
LEFT JOIN Appointments a ON d.department_id = a.room_id
GROUP BY d.department_id, d.department_name
ORDER BY total_appointments DESC
`;

// Query 2: Doctor Workload and Efficiency Analysis
// Shows doctor performance metrics including appointment load and average consultation times
export const DOCTOR_EFFICIENCY_QUERY = `
SELECT
  doc.doctor_name,
  doc.speciality,
  d.department_name,
  COUNT(a.appointment_id) as total_appointments,
  COUNT(CASE WHEN a.status = 'Attended' THEN 1 END) as completed_appointments,
  ROUND(AVG(a.wait_time), 1) as avg_wait_time_minutes,
  ROUND(
    (COUNT(CASE WHEN a.status = 'Attended' THEN 1 END) * 100.0) / COUNT(a.appointment_id),
    1
  ) as completion_rate_percent
FROM Doctors doc
JOIN Departments d ON doc.department_id = d.department_id
LEFT JOIN Appointments a ON doc.doctor_id = a.doctor_id
GROUP BY doc.doctor_id, doc.doctor_name, doc.speciality, d.department_name
ORDER BY total_appointments DESC
`;

// Query 3: Patient Appointment Patterns and No-Show Analysis
// Analyzes patient behavior patterns and identifies high-risk no-show patients
export const PATIENT_PATTERNS_QUERY = `
SELECT
  p.patient_name,
  p.date_of_birth,
  COUNT(a.appointment_id) as total_appointments,
  COUNT(CASE WHEN a.status = 'Attended' THEN 1 END) as completed_appointments,
  COUNT(CASE WHEN a.status = 'Missed' THEN 1 END) as no_show_appointments,
  COUNT(CASE WHEN a.status = 'Cancelled' THEN 1 END) as cancelled_appointments,
  ROUND(
    (COUNT(CASE WHEN a.status = 'Missed' THEN 1 END) * 100.0) / COUNT(a.appointment_id),
    1
  ) as no_show_rate_percent,
  ROUND(AVG(a.wait_time), 1) as avg_wait_time_experienced,
  MAX(date(a.appointment_datetime)) as last_appointment_date,
  CASE
    WHEN COUNT(CASE WHEN a.status = 'Missed' THEN 1 END) >= 2 THEN 'High Risk'
    WHEN COUNT(CASE WHEN a.status = 'Missed' THEN 1 END) = 1 THEN 'Medium Risk'
    ELSE 'Low Risk'
  END as no_show_risk_level
FROM Patients p
LEFT JOIN Appointments a ON p.patient_id = a.patient_id
GROUP BY p.patient_id, p.patient_name, p.date_of_birth
HAVING total_appointments > 0
ORDER BY no_show_rate_percent DESC, total_appointments DESC
`;

// Query 4: Monthly Appointment Trends
// Shows appointment trends over time for capacity planning
export const MONTHLY_TRENDS_QUERY = `
SELECT
  strftime('%Y-%m', appointment_datetime) as month_year,
  COUNT(*) as total_appointments,
  COUNT(CASE WHEN status = 'Attended' THEN 1 END) as completed_appointments,
  COUNT(CASE WHEN status = 'Missed' THEN 1 END) as no_show_appointments,
  ROUND(AVG(wait_time), 1) as avg_wait_time,
  COUNT(DISTINCT patient_id) as unique_patients
FROM Appointments
WHERE appointment_datetime >= date('now', '-6 months')
GROUP BY strftime('%Y-%m', appointment_datetime)
ORDER BY month_year DESC
`;

// Query 5: Room Utilization Analysis
// Shows how effectively rooms are being used across departments
export const ROOM_UTILIZATION_QUERY = `
SELECT
  r.room_number,
  d.department_name,
  COUNT(a.appointment_id) as total_appointments,
  COUNT(CASE WHEN a.status = 'Attended' THEN 1 END) as completed_appointments,
  ROUND(AVG(a.wait_time), 1) as avg_wait_time,
  ROUND(
    (COUNT(a.appointment_id) * 100.0) / (SELECT COUNT(*) FROM Appointments),
    1
  ) as utilization_percentage
FROM Rooms r
JOIN Departments d ON r.department_id = d.department_id
LEFT JOIN Appointments a ON r.room_id = a.room_id
GROUP BY r.room_id, r.room_number, d.department_name
ORDER BY total_appointments DESC
`;

// Query 6: Treatment Analysis by Department
// Shows what types of treatments are performed in each department
export const TREATMENT_ANALYSIS_QUERY = `
SELECT
  d.department_name,
  t.treatment_description,
  COUNT(t.treatment_id) as treatment_count,
  COUNT(DISTINCT a.patient_id) as unique_patients_treated
FROM Departments d
JOIN Rooms r ON d.department_id = r.department_id
JOIN Appointments a ON r.room_id = a.room_id
JOIN Treatments t ON a.appointment_id = t.appointment_id
WHERE a.status = 'Attended'
GROUP BY d.department_id, d.department_name, t.treatment_description
ORDER BY d.department_name, treatment_count DESC
`;

// Database connection helper
export function getDatabaseConnection() {
  return new sqlite3.Database('./hospital.db', sqlite3.OPEN_READONLY);
}

// Execute query helper
export function executeQuery(query, callback) {
  const db = getDatabaseConnection();

  db.all(query, [], (err, rows) => {
    if (err) {
      console.error('Query execution error:', err);
      callback(err, null);
    } else {
      callback(null, rows);
    }
    db.close();
  });
}