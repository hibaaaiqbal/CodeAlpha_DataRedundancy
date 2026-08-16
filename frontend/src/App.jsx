import { useEffect, useState } from "react";
import "./App.css";
import StatsCards from "./components/StatsCards";
import UserTable from "./components/UserTable";
import DuplicateSection from "./components/DuplicateSection";
import AddUserForm from "./components/AddUserForm";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [duplicates, setDuplicates] = useState([]);

  // Fetch all dashboard data
  const fetchDashboardData = async () => {
    try {
      const [statsResponse, usersResponse, duplicatesResponse] =
        await Promise.all([
          fetch(`${API_URL}/stats`),
          fetch(API_URL),
          fetch(`${API_URL}/duplicates`),
        ]);

      const statsData = await statsResponse.json();
      const usersData = await usersResponse.json();
      const duplicatesData = await duplicatesResponse.json();

      setStats(statsData);
      setUsers(usersData.users);
      setDuplicates(duplicatesData.duplicates);
    } catch (error) {
      console.log("Error fetching dashboard data:", error);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Delete a normal user
  const deleteUser = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (data.success) {
        fetchDashboardData();
      }
    } catch (error) {
      console.log("Error deleting user:", error);
    }
  };

  // Resolve a duplicate
  const resolveDuplicate = async (id) => {
    try {
      const response = await fetch(`${API_URL}/resolve/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (data.success) {
        fetchDashboardData();
      }
    } catch (error) {
      console.log("Error resolving duplicate:", error);
    }
  };

  return (
    <div className="app">
      <h1>Data Redundancy Dashboard</h1>

      <p className="subtitle">
        Monitor and manage redundant data in your database
      </p>
      <AddUserForm onUserAdded={fetchDashboardData} />
      
      {stats && <StatsCards stats={stats} />}

      <UserTable users={users} deleteUser={deleteUser} />

      <DuplicateSection
        duplicates={duplicates}
        resolveDuplicate={resolveDuplicate}
      />
    </div>
  );
}

export default App;