import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  LineChart,
  Line,
  Legend,
} from 'recharts';
import { useDashboardData } from './dataService.js';

function Card({ children, title }) {
  return (
    <div
      style={{
        background: 'white',
        borderRadius: '16px',
        padding: '20px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        marginBottom: '20px',
      }}
    >
      {title && <h3 style={{ marginBottom: '15px', color: '#374151' }}>{title}</h3>}
      {children}
    </div>
  );
}

function LoadingSpinner() {
  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <div style={{
        border: '4px solid #f3f3f3',
        borderTop: '4px solid #2563eb',
        borderRadius: '50%',
        width: '40px',
        height: '40px',
        animation: 'spin 1s linear infinite',
        margin: '0 auto 20px'
      }}></div>
      <p>Loading dashboard data...</p>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

function ErrorMessage({ error }) {
  return (
    <div style={{
      background: '#fee2e2',
      border: '1px solid #fecaca',
      borderRadius: '8px',
      padding: '20px',
      margin: '20px',
      color: '#dc2626'
    }}>
      <h3>Error Loading Dashboard</h3>
      <p>{error.message}</p>
      <p>Please ensure the database is properly set up and try refreshing the page.</p>
    </div>
  );
}

export default function App() {
  const { data, loading, error } = useDashboardData();

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  if (!data) return <div>No data available</div>;

  // Prepare data for visualizations
  const departmentWaitTimeData = data.departmentPerformance.map(dept => ({
    department: dept.department_name,
    waitTime: dept.avg_wait_time_minutes || 0,
    appointments: dept.total_appointments
  }));

  const appointmentStatusData = [
    { status: 'Completed', value: data.departmentPerformance.reduce((sum, dept) => sum + dept.completed_appointments, 0) },
    { status: 'No Show', value: data.departmentPerformance.reduce((sum, dept) => sum + dept.no_show_appointments, 0) },
    { status: 'Scheduled', value: data.departmentPerformance.reduce((sum, dept) => sum + (dept.total_appointments - dept.completed_appointments - dept.no_show_appointments), 0) }
  ];

  const doctorWorkloadData = data.doctorEfficiency.slice(0, 8).map(doctor => ({
    doctor: doctor.doctor_name.split(' ')[1], // Just last name for cleaner display
    appointments: doctor.total_appointments,
    completionRate: doctor.completion_rate_percent || 0
  }));

  const monthlyTrendsData = data.monthlyTrends.map(trend => ({
    month: trend.month_year,
    appointments: trend.total_appointments,
    avgWaitTime: trend.avg_wait_time || 0
  }));

  const COLORS = ['#2563eb', '#dc2626', '#f59e0b'];

  // Calculate summary metrics
  const totalAppointments = data.departmentPerformance.reduce((sum, dept) => sum + dept.total_appointments, 0);
  const avgWaitTime = data.departmentPerformance.reduce((sum, dept) => sum + (dept.avg_wait_time_minutes || 0) * dept.total_appointments, 0) / totalAppointments;
  const noShowRate = data.departmentPerformance.reduce((sum, dept) => sum + dept.no_show_rate_percent * dept.total_appointments, 0) / totalAppointments;

  return (
    <div style={{ padding: '30px', backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '36px', marginBottom: '10px', color: '#1f2937' }}>
          Hospital Outpatient Management Dashboard
        </h1>
        <p style={{ color: '#6b7280', marginBottom: '30px', fontSize: '18px' }}>
          Real-time Business Intelligence for Healthcare Operations
        </p>

        {/* Key Performance Indicators */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
          marginBottom: '30px',
        }}>
          <Card>
            <h3 style={{ color: '#2563eb', marginBottom: '8px' }}>Total Appointments</h3>
            <h1 style={{ fontSize: '32px', margin: '0' }}>{totalAppointments}</h1>
            <p style={{ color: '#6b7280', marginTop: '5px' }}>Across all departments</p>
          </Card>

          <Card>
            <h3 style={{ color: '#dc2626', marginBottom: '8px' }}>Average Wait Time</h3>
            <h1 style={{ fontSize: '32px', margin: '0' }}>{avgWaitTime.toFixed(1)} mins</h1>
            <p style={{ color: '#6b7280', marginTop: '5px' }}>Patient waiting time</p>
          </Card>

          <Card>
            <h3 style={{ color: '#f59e0b', marginBottom: '8px' }}>No-Show Rate</h3>
            <h1 style={{ fontSize: '32px', margin: '0' }}>{noShowRate.toFixed(1)}%</h1>
            <p style={{ color: '#6b7280', marginTop: '5px' }}>Missed appointments</p>
          </Card>

          <Card>
            <h3 style={{ color: '#16a34a', marginBottom: '8px' }}>Active Departments</h3>
            <h1 style={{ fontSize: '32px', margin: '0' }}>{data.departmentPerformance.length}</h1>
            <p style={{ color: '#6b7280', marginTop: '5px' }}>Hospital departments</p>
          </Card>
        </div>

        {/* Charts Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
          gap: '30px',
          marginBottom: '30px',
        }}>
          <Card title="Average Wait Time by Department">
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={departmentWaitTimeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="department" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip formatter={(value) => [`${value} mins`, 'Wait Time']} />
                <Bar dataKey="waitTime" fill="#2563eb" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card title="Appointment Status Distribution">
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={appointmentStatusData}
                  dataKey="value"
                  nameKey="status"
                  outerRadius={120}
                  label={({ status, percent }) => `${status}: ${(percent * 100).toFixed(1)}%`}
                >
                  {appointmentStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          <Card title="Doctor Workload Analysis">
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={doctorWorkloadData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="doctor" />
                <YAxis />
                <Tooltip formatter={(value, name) => [name === 'appointments' ? value : `${value}%`, name === 'appointments' ? 'Appointments' : 'Completion Rate']} />
                <Bar dataKey="appointments" fill="#16a34a" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card title="Monthly Appointment Trends">
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={monthlyTrendsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="appointments" stroke="#2563eb" strokeWidth={2} name="Total Appointments" />
                <Line type="monotone" dataKey="avgWaitTime" stroke="#dc2626" strokeWidth={2} name="Avg Wait Time (mins)" />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Data Tables */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '30px',
        }}>
          <Card title="Department Performance Details">
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f3f4f6' }}>
                    <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e5e7eb' }}>Department</th>
                    <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #e5e7eb' }}>Appointments</th>
                    <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #e5e7eb' }}>Avg Wait (min)</th>
                    <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #e5e7eb' }}>Completion %</th>
                  </tr>
                </thead>
                <tbody>
                  {data.departmentPerformance.map((dept, index) => (
                    <tr key={index} style={{ borderBottom: '1px solid #e5e7eb' }}>
                      <td style={{ padding: '12px' }}>{dept.department_name}</td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>{dept.total_appointments}</td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>{dept.avg_wait_time_minutes?.toFixed(1) || 'N/A'}</td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>{dept.completion_rate_percent?.toFixed(1) || 0}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card title="High-Risk No-Show Patients">
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f3f4f6' }}>
                    <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e5e7eb' }}>Patient</th>
                    <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #e5e7eb' }}>Total Appts</th>
                    <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #e5e7eb' }}>No-Show %</th>
                    <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #e5e7eb' }}>Risk Level</th>
                  </tr>
                </thead>
                <tbody>
                  {data.patientPatterns.slice(0, 10).map((patient, index) => (
                    <tr key={index} style={{ borderBottom: '1px solid #e5e7eb' }}>
                      <td style={{ padding: '12px' }}>{patient.patient_name}</td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>{patient.total_appointments}</td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>{patient.no_show_rate_percent?.toFixed(1) || 0}%</td>
                      <td style={{
                        padding: '12px',
                        textAlign: 'center',
                        color: patient.no_show_risk_level === 'High Risk' ? '#dc2626' :
                               patient.no_show_risk_level === 'Medium Risk' ? '#f59e0b' : '#16a34a',
                        fontWeight: 'bold'
                      }}>
                        {patient.no_show_risk_level}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}