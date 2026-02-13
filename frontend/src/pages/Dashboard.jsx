import React, { useEffect, useState } from "react";
import { apiRequest } from "../api/api";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { Line, Bar } from "react-chartjs-2";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [salesChart, setSalesChart] = useState(null);
  const [transactionsChart, setTransactionsChart] = useState(null);
  const [loading, setLoading] = useState(true);

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const token = localStorage.getItem("access");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const headers = {
          Authorization: `Bearer ${token}`
        };

        const statsData = await apiRequest("/stats/", { headers });
        const salesData = await apiRequest("/sales_chart/", { headers });
        const transactionsData = await apiRequest("/transactions_chart/", { headers });

        setStats(statsData);
        setSalesChart(salesData);
        setTransactionsChart(transactionsData);

      } catch (error) {
        toast.error("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [token]);

  if (loading) {
    return (
      <div className="text-center p-5">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  if (!stats || !salesChart || !transactionsChart) return null;

  const salesChartConfig = {
    labels: salesChart.labels,
    datasets: [
      {
        label: "Sales ($)",
        data: salesChart.data,
        borderColor: "#6366f1",
        backgroundColor: "rgba(99,102,241,0.15)",
        tension: 0.4,
        fill: true
      }
    ]
  };

  const transactionsChartConfig = {
    labels: transactionsChart.labels,
    datasets: [
      {
        label: "Transactions",
        data: transactionsChart.data,
        backgroundColor: "rgba(16,185,129,0.6)",
        borderRadius: 6
      }
    ]
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", padding: "40px" }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="fw-bold mb-5">Dashboard</h2>

        {/* KPI CARDS */}
        <div className="row mb-5">
          {[
            {
              title: "Total Sales",
              value: stats.total_sales,
              prefix: "$",
              color: "#6366f1"
            },
            {
              title: "Transactions",
              value: stats.total_transactions,
              prefix: "",
              color: "#10b981"
            },
            {
              title: "Active Cashiers",
              value: stats.active_cashiers,
              prefix: "",
              color: "#f59e0b"
            }
          ].map((card, index) => (
            <div className="col-md-4" key={index}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="p-4 rounded-4 shadow-sm bg-white"
                style={{
                  borderLeft: `5px solid ${card.color}`
                }}
              >
                <h6 style={{ color: card.color }}>{card.title}</h6>
                <h2 className="fw-bold">
                  {card.prefix}
                  <CountUp
                    end={card.value}
                    duration={1.5}
                    decimals={card.prefix ? 2 : 0}
                  />
                </h2>
              </motion.div>
            </div>
          ))}
        </div>

        {/* CHARTS */}
        <div className="row mb-5">
          <div className="col-md-6">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-4 shadow-sm bg-white"
            >
              <h5 className="fw-semibold mb-3">Sales Over Time</h5>
              <Line data={salesChartConfig} />
            </motion.div>
          </div>

          <div className="col-md-6">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-4 shadow-sm bg-white"
            >
              <h5 className="fw-semibold mb-3">Transactions Over Time</h5>
              <Bar data={transactionsChartConfig} />
            </motion.div>
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div>
          <h5 className="fw-semibold mb-3">Quick Actions</h5>
          <div className="d-flex gap-3 flex-wrap">
            <motion.div whileHover={{ scale: 1.05 }}>
              <Link to="/pos" className="btn btn-primary rounded-pill px-4">
                Open POS
              </Link>
            </motion.div>

            {currentUser?.role === "admin" && (
              <motion.div whileHover={{ scale: 1.05 }}>
                <Link to="/admin" className="btn btn-dark rounded-pill px-4">
                  Admin Panel
                </Link>
              </motion.div>
            )}

            <motion.div whileHover={{ scale: 1.05 }}>
              <Link to="/reports" className="btn btn-success rounded-pill px-4">
                View Reports
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
