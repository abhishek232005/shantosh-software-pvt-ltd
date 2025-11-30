import React, { useEffect, useState } from "react";
import API from "../services/api"
import Topbar from "../compontent/Topbar";
import Sidebar from "../compontent/Sidebar";
import "../pages/Dashboard.css";
import { toast } from "react-toastify";
// import Dashboard from './Dashboard';

 function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inprogress: 0,
    resolved: 0,
  });

  useEffect(() => {
    const load = async () => {
      try {
        const res = await API.get("/stats");
        setStats(res.data);
        toast.success(res?.data?.success)
      } catch (err) {
        console.error(err);
        
      }
    };
    load();
  }, []);

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-main">
        <Topbar title="Dashboard" />

        <main className="dashboard-content">
          <div className="stats-grid">

            <div className="stat-card total">
              <p>Total Contacts</p>
              <h2>{stats.total}</h2>
            </div>

            <div className="stat-card pending">
              <p>Pending</p>
              <h2>{stats.pending}</h2>
            </div>

            <div className="stat-card progress">
              <p>In Progress</p>
              <h2>{stats.inprogress}</h2>
            </div>

            <div className="stat-card resolved">
              <p>Resolved</p>
              <h2>{stats.resolved}</h2>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}


export default Dashboard