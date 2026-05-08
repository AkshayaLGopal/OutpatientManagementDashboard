import express from 'express';
import cors from 'cors';
import { executeQuery, DEPARTMENT_PERFORMANCE_QUERY, DOCTOR_EFFICIENCY_QUERY, PATIENT_PATTERNS_QUERY, MONTHLY_TRENDS_QUERY } from './src/queries.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// API endpoints
app.get('/api/department-performance', (req, res) => {
  executeQuery(DEPARTMENT_PERFORMANCE_QUERY, (err, rows) => {
    if (err) {
      console.error('Department performance query error:', err);
      res.status(500).json({ error: 'Database query failed' });
    } else {
      res.json(rows);
    }
  });
});

app.get('/api/doctor-efficiency', (req, res) => {
  executeQuery(DOCTOR_EFFICIENCY_QUERY, (err, rows) => {
    if (err) {
      console.error('Doctor efficiency query error:', err);
      res.status(500).json({ error: 'Database query failed' });
    } else {
      res.json(rows);
    }
  });
});

app.get('/api/patient-patterns', (req, res) => {
  executeQuery(PATIENT_PATTERNS_QUERY, (err, rows) => {
    if (err) {
      console.error('Patient patterns query error:', err);
      res.status(500).json({ error: 'Database query failed' });
    } else {
      res.json(rows);
    }
  });
});

app.get('/api/monthly-trends', (req, res) => {
  executeQuery(MONTHLY_TRENDS_QUERY, (err, rows) => {
    if (err) {
      console.error('Monthly trends query error:', err);
      res.status(500).json({ error: 'Database query failed' });
    } else {
      res.json(rows);
    }
  });
});

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});