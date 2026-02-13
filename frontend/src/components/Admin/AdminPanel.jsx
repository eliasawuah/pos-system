import React, { useEffect, useState } from 'react';
import { apiRequest } from '../../api/api';
import { Navigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Line, Bar } from 'react-chartjs-2';
import { motion, AnimatePresence } from 'framer-motion';
import CountUp from 'react-countup';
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
} from 'chart.js';

import UserTable from './UserTable';
import ProductTable from './ProductTable';
import TransactionTable from './TransactionTable';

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

const AdminPanel = () => {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  if (!currentUser || currentUser.role !== 'admin') {
    return <Navigate to="/" />;
  }

  const [activeTab, setActiveTab] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);

  const [stats, setStats] = useState({
    total_sales: 0,
    total_transactions: 0,
    active_cashiers: 0
  });

  const [salesChart, setSalesChart] = useState({ labels: [], data: [] });
  const [transactionsChart, setTransactionsChart] = useState({ labels: [], data: [] });

  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const statsRes = await apiRequest('/dashboard/stats/');
      const salesRes = await apiRequest('/dashboard/sales_chart/');
      const transactionsRes = await apiRequest('/dashboard/transactions_chart/');

      setStats(statsRes);
      setSalesChart(salesRes);
      setTransactionsChart(transactionsRes);

    } catch (err) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const salesChartConfig = {
    labels: salesChart.labels,
    datasets: [{
      label: 'Sales ($)',
      data: salesChart.data,
      borderColor: '#6366f1',
      backgroundColor: 'rgba(99,102,241,0.15)',
      tension: 0.4,
      fill: true
    }]
  };

  const transactionsChartConfig = {
    labels: transactionsChart.labels,
    datasets: [{
      label: 'Transactions',
      data: transactionsChart.data,
      backgroundColor: 'rgba(16,185,129,0.6)',
      borderRadius: 8
    }]
  };

  return (
    <div className="d-flex" style={{ minHeight: "100vh", background: "#0f172a" }}>

      {/* Sidebar */}
      <motion.div
        animate={{ width: collapsed ? 80 : 240 }}
        transition={{ duration: 0.3 }}
        className="text-white p-3"
        style={{ background: "linear-gradient(180deg,#1e293b,#0f172a)" }}
      >
        <div className="d-flex justify-content-between align-items-center mb-4">
          {!collapsed && <h5 className="fw-bold">POS Admin</h5>}
          <button
            className="btn btn-sm btn-outline-light"
            onClick={() => setCollapsed(!collapsed)}
          >
            ☰
          </button>
        </div>

        {["dashboard", "users", "products", "transactions"].map(tab => (
          <motion.button
            key={tab}
            whileHover={{ scale: 1.05 }}
            className={`btn w-100 mb-2 ${activeTab === tab ? 'btn-primary' : 'btn-outline-light'}`}
            onClick={() => setActiveTab(tab)}
          >
            {!collapsed && tab.charAt(0).toUpperCase() + tab.slice(1)}
          </motion.button>
        ))}
      </motion.div>

      {/* Main Content */}
      <div className="flex-grow-1 p-5 text-white">

        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="mb-4 fw-bold">Dashboard Overview</h2>

              {loading ? (
                <p>Loading dashboard...</p>
              ) : (
                <>
                  {/* KPI Cards */}
                  <div className="row mb-5">
                    {[
                      { label: "Total Sales", value: stats.total_sales, prefix: "$", color: "#6366f1" },
                      { label: "Transactions", value: stats.total_transactions, prefix: "", color: "#22c55e" },
                      { label: "Active Cashiers", value: stats.active_cashiers, prefix: "", color: "#f59e0b" }
                    ].map((card, index) => (
                      <div className="col-md-4" key={index}>
                        <motion.div
                          whileHover={{ y: -5 }}
                          className="p-4 rounded-4 shadow-lg"
                          style={{
                            background: "rgba(255,255,255,0.05)",
                            backdropFilter: "blur(10px)",
                            borderLeft: `5px solid ${card.color}`
                          }}
                        >
                          <h6 style={{ color: card.color }}>{card.label}</h6>
                          <h2 className="fw-bold">
                            {card.prefix}
                            <CountUp end={card.value} duration={1.5} decimals={card.prefix ? 2 : 0} />
                          </h2>
                        </motion.div>
                      </div>
                    ))}
                  </div>

                  {/* Charts Row */}
                  <div className="row">
                    <div className="col-md-6 mb-4">
                      <motion.div
                        whileHover={{ scale: 1.01 }}
                        className="p-4 rounded-4 shadow-lg"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          backdropFilter: "blur(10px)"
                        }}
                      >
                        <h5 className="mb-3">Sales Trend</h5>
                        <Line data={salesChartConfig} />
                      </motion.div>
                    </div>

                    <div className="col-md-6 mb-4">
                      <motion.div
                        whileHover={{ scale: 1.01 }}
                        className="p-4 rounded-4 shadow-lg"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          backdropFilter: "blur(10px)"
                        }}
                      >
                        <h5 className="mb-3">Transaction Volume</h5>
                        <Bar data={transactionsChartConfig} />
                      </motion.div>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          )}

          {activeTab === 'users' && <UserTable />}
          {activeTab === 'products' && <ProductTable />}
          {activeTab === 'transactions' && <TransactionTable />}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default AdminPanel;
