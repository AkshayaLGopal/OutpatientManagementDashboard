import React from 'react';

// Data service for fetching dashboard data from API
export class DashboardDataService {
  static API_BASE = 'http://localhost:3001/api';

  static async getDepartmentPerformance() {
    const response = await fetch(`${this.API_BASE}/department-performance`);
    if (!response.ok) {
      throw new Error('Failed to fetch department performance data');
    }
    return response.json();
  }

  static async getDoctorEfficiency() {
    const response = await fetch(`${this.API_BASE}/doctor-efficiency`);
    if (!response.ok) {
      throw new Error('Failed to fetch doctor efficiency data');
    }
    return response.json();
  }

  static async getPatientPatterns() {
    const response = await fetch(`${this.API_BASE}/patient-patterns`);
    if (!response.ok) {
      throw new Error('Failed to fetch patient patterns data');
    }
    return response.json();
  }

  static async getMonthlyTrends() {
    const response = await fetch(`${this.API_BASE}/monthly-trends`);
    if (!response.ok) {
      throw new Error('Failed to fetch monthly trends data');
    }
    return response.json();
  }

  // Get all dashboard data in parallel
  static async getAllDashboardData() {
    try {
      const [departmentData, doctorData, patientData, monthlyData] = await Promise.all([
        this.getDepartmentPerformance(),
        this.getDoctorEfficiency(),
        this.getPatientPatterns(),
        this.getMonthlyTrends()
      ]);

      return {
        departmentPerformance: departmentData,
        doctorEfficiency: doctorData,
        patientPatterns: patientData,
        monthlyTrends: monthlyData
      };
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      throw error;
    }
  }
}

// React hook for dashboard data
export function useDashboardData() {
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    DashboardDataService.getAllDashboardData()
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
}