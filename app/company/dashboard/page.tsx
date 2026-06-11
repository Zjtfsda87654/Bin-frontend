'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

type Employee = {
  _id: string;
  name: string;
  email: string;
  totalTokens: number;
};

type Company = {
  _id: string;
  companyName: string;
  totalTokens: number;
  usedTokens: number;
  remainingTokens: number;
};

type Activity = {
  message: string;
  time: string;
};

export default function CompanyDashboard() {
  const [company, setCompany] = useState<Company | null>(null);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [activity, setActivity] = useState<Activity[]>([]);
  const [email, setEmail] = useState('');
  const [adding, setAdding] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const router = useRouter();
  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem('token');

      const res = await fetch('http://localhost:5000/api/company/dashboard', {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (data.success) {
        setCompany(data.company);
        setEmployees(data.employees);

        setActivity((prev) => [
          {
            message: 'Live sync completed',
            time: new Date().toLocaleTimeString(),
          },
          ...prev.slice(0, 8),
        ]);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      router.push('/login');
      return;
    }

    fetchDashboard();

    const interval = setInterval(fetchDashboard, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    router.push('/login');
  };

  const addEmployee = async () => {
    if (!email) return;

    setAdding(true);

    try {
      const token = localStorage.getItem('token');

      const res = await fetch(
        'http://localhost:5000/api/company/add-employee',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ email }),
        },
      );

      const data = await res.json();

      if (data.success) {
        setEmail('');
        fetchDashboard();
      }
    } finally {
      setAdding(false);
    }
  };

  const employeeChartData = useMemo(
    () =>
      employees.map((e) => ({
        name: e.name,
        tokens: e.totalTokens,
      })),
    [employees],
  );

  const usageTimeline = useMemo(
    () =>
      activity.map((a, i) => ({
        time: a.time,
        value: i * 5,
      })),
    [activity],
  );

  if (!company) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ================= TOP NAVBAR ================= */}
      <div className="bg-white sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
          {/* LEFT */}
          <div>
            <h1 className="text-lg font-bold">{company.companyName}</h1>
            <p className="text-xs text-gray-500">SaaS Dashboard</p>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3">
            <button className="bg-black cursor-pointer text-white px-4 py-2 rounded-lg hover:bg-gray-800">
              Buy Plan
            </button>

            <div className="right-4 top-16 bg-black shadow-md rounded-lg w-40">
              <button
                onClick={handleLogout}
                className="cursor-pointer w-full text-left px-4 py-2 text-white hover:white">
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
        {/* KPI */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-xl shadow">
            <p>Total Tokens</p>
            <h2 className="text-2xl font-bold">{company.totalTokens}</h2>
          </div>

          <div className="bg-white p-5 rounded-xl shadow">
            <p>Used</p>
            <h2 className="text-2xl font-bold text-red-500">
              {company.usedTokens}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-xl shadow">
            <p>Remaining</p>
            <h2 className="text-2xl font-bold text-green-500">
              {company.remainingTokens}
            </h2>
          </div>
        </div>

        {/* LINE CHART */}
        <div className="bg-white p-4 md:p-5 rounded-xl shadow">
          <h2 className="font-semibold mb-4">Usage Timeline</h2>

          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={usageTimeline}>
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#000" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* BAR CHART */}
        <div className="bg-white p-4 md:p-5 rounded-xl shadow">
          <h2 className="font-semibold mb-4">Employee Usage</h2>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={employeeChartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="tokens" fill="#111" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* ADD EMPLOYEE */}
        <div className="bg-white p-4 md:p-5 rounded-xl shadow">
          <h2 className="font-semibold mb-3">Add Employee</h2>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 border p-3 rounded-lg"
              placeholder="employee email"
            />

            <button
              onClick={addEmployee}
              className="bg-black cursor-pointer text-white px-4 py-3 rounded-lg">
              {adding ? 'Adding...' : 'Add'}
            </button>
          </div>
        </div>

        {/* ACTIVITY */}
        <div className="bg-white p-4 md:p-5 rounded-xl shadow">
          <h2 className="font-semibold mb-3">Activity Feed</h2>

          <div className="space-y-2 max-h-60 overflow-auto">
            {activity.map((a, i) => (
              <div
                key={i}
                className="flex justify-between border-b py-2 text-sm">
                <span>{a.message}</span>
                <span className="text-gray-400">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
