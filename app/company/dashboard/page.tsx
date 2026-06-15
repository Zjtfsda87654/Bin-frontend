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

const API = process.env.NEXT_PUBLIC_API_URL;

type Employee = {
  _id: string;
  email: string;
  tokensUsed: number;
  addedAt: string;
  userId?: {
    fullName: string;
    email: string;
    username: string;
  };
};

type Company = {
  _id: string;
  companyName: string;
  totalTokens: number;
  usedTokens: number;
  remainingTokens: number;
  employeeCount: number;
  currentPlan: string;
  employees: Employee[];
};

export default function CompanyDashboard() {
  const [company, setCompany] = useState<Company | null>(null);
  const [email, setEmail] = useState('');
  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState<string>('');
  const [message, setMessage] = useState<{
    text: string;
    type: 'success' | 'error';
  } | null>(null);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  const token =
    typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  const fetchCompany = async () => {
    try {
      const res = await fetch(`${API}/api/company/info`, {
        // ✅ sahi route
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 401) return router.push('/login');
      if (res.status === 403) return router.push('/chat');

      const data = await res.json();

      if (data.success) {
        setCompany(data.company);
      }
    } catch (err) {
      console.error('Dashboard fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) return router.push('/login');
    fetchCompany();
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    router.push('/login');
  };
  const addEmployee = async () => {
    if (!email.trim()) return;
    setAdding(true);
    setMessage(null);

    try {
      const res = await fetch(`${API}/api/company/employees/add`, {
        // ✅ sahi route
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await res.json();

      if (data.success) {
        setEmail('');
        setMessage({ text: 'Employee added successfully!', type: 'success' });
        fetchCompany();
      } else {
        setMessage({
          text: data.message || 'Failed to add employee',
          type: 'error',
        });
      }
    } catch {
      setMessage({ text: 'Something went wrong', type: 'error' });
    } finally {
      setAdding(false);
    }
  };

  // ─── REMOVE EMPLOYEE ─────────────────────────────────
  const removeEmployee = async (empEmail: string) => {
    setRemoving(empEmail);
    setMessage(null);

    try {
      const res = await fetch(`${API}/api/company/employees/remove`, {
        // ✅ sahi route
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ email: empEmail }),
      });

      const data = await res.json();

      if (data.success) {
        setMessage({ text: 'Employee removed', type: 'success' });
        fetchCompany();
      } else {
        setMessage({ text: data.message, type: 'error' });
      }
    } catch {
      setMessage({ text: 'Something went wrong', type: 'error' });
    } finally {
      setRemoving('');
    }
  };

  // ─── CHARTS DATA ─────────────────────────────────────
  const employeeChartData = useMemo(
    () =>
      (company?.employees || []).map((e) => ({
        name: e.userId?.fullName || e.email.split('@')[0],
        tokens: e.tokensUsed,
      })),
    [company],
  );

  // ─── TOKEN % ─────────────────────────────────────────
  const usedPercent = company
    ? Math.round((company.usedTokens / (company.totalTokens || 1)) * 100)
    : 0;

  // ─── LOADING ─────────────────────────────────────────
  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-gray-500">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-gray-500">Company not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── NAVBAR ───────────────────────────────────── */}
      <div className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
          <div>
            <h1 className="text-lg font-bold">{company.companyName}</h1>
            <p className="text-xs text-gray-500 capitalize">
              Plan: {company.currentPlan}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push('/pricing')}
              className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 text-sm cursor-pointer">
              Buy Plan
            </button>

            <button
              onClick={handleLogout}
              className="border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm cursor-pointer">
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
        {/* ── MESSAGE ──────────────────────────────────── */}
        {message && (
          <div
            className={`px-4 py-3 rounded-xl text-sm font-medium ${
              message.type === 'success'
                ? 'bg-green-50 text-green-700 border border-green-200'
                : 'bg-red-50 text-red-600 border border-red-200'
            }`}>
            {message.text}
          </div>
        )}

        {/* ── KPI CARDS ────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-xl shadow-sm border">
            <p className="text-sm text-gray-500 mb-1">Total Tokens</p>
            <h2 className="text-2xl font-bold">
              {company.totalTokens.toLocaleString()}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border">
            <p className="text-sm text-gray-500 mb-1">Used</p>
            <h2 className="text-2xl font-bold text-red-500">
              {company.usedTokens.toLocaleString()}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border">
            <p className="text-sm text-gray-500 mb-1">Remaining</p>
            <h2 className="text-2xl font-bold text-green-500">
              {company.remainingTokens.toLocaleString()}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border">
            <p className="text-sm text-gray-500 mb-1">Employees</p>
            <h2 className="text-2xl font-bold text-blue-500">
              {company.employeeCount}
            </h2>
          </div>
        </div>

        {/* ── TOKEN USAGE BAR ──────────────────────────── */}
        <div className="bg-white p-5 rounded-xl shadow-sm border">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium">Token Usage</span>
            <span className="text-sm text-gray-500">{usedPercent}% used</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3">
            <div
              className="bg-black rounded-full h-3 transition-all"
              style={{ width: `${usedPercent}%` }}
            />
          </div>
        </div>

        {/* ── EMPLOYEE USAGE CHART ─────────────────────── */}
        {employeeChartData.length > 0 && (
          <div className="bg-white p-4 md:p-5 rounded-xl shadow-sm border">
            <h2 className="font-semibold mb-4">Employee Token Usage</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={employeeChartData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="tokens" fill="#111" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* ── ADD EMPLOYEE ─────────────────────────────── */}
        <div className="bg-white p-4 md:p-5 rounded-xl shadow-sm border">
          <h2 className="font-semibold mb-3">Add Employee</h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addEmployee()}
              className="flex-1 border border-gray-200 p-3 rounded-lg focus:outline-none focus:border-black transition-all"
              placeholder="employee@company.com"
            />
            <button
              onClick={addEmployee}
              disabled={adding || !email.trim()}
              className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 disabled:opacity-50 cursor-pointer">
              {adding ? 'Adding...' : 'Add Employee'}
            </button>
          </div>
        </div>

        {/* ── EMPLOYEES TABLE ──────────────────────────── */}
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <div className="p-4 border-b flex items-center justify-between">
            <h2 className="font-semibold">
              Employees ({company.employees?.length || 0})
            </h2>
          </div>

          {company.employees?.length === 0 ? (
            <div className="p-12 text-center text-gray-400">
              <p className="text-3xl mb-2">👥</p>
              <p>No employees added yet</p>
              <p className="text-sm mt-1">
                Add employees using their registered email
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left p-4 text-sm font-medium text-gray-500">
                      Name
                    </th>
                    <th className="text-left p-4 text-sm font-medium text-gray-500">
                      Email
                    </th>
                    <th className="text-left p-4 text-sm font-medium text-gray-500">
                      Tokens Used
                    </th>
                    <th className="text-left p-4 text-sm font-medium text-gray-500">
                      Added
                    </th>
                    <th className="p-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {company.employees?.map((emp, i) => (
                    <tr key={i} className="border-t hover:bg-gray-50">
                      <td className="p-4 font-medium">
                        {/* ✅ userId populate se name lo */}
                        {emp.userId?.fullName || emp.userId?.username || '—'}
                      </td>
                      <td className="p-4 text-gray-500 text-sm">{emp.email}</td>
                      <td className="p-4 font-mono text-sm">
                        {emp.tokensUsed.toLocaleString()}
                      </td>
                      <td className="p-4 text-sm text-gray-400">
                        {new Date(emp.addedAt).toLocaleDateString()}
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => removeEmployee(emp.email)}
                          disabled={removing === emp.email}
                          className="text-red-500 hover:text-red-700 text-sm font-medium disabled:opacity-50 cursor-pointer">
                          {removing === emp.email ? 'Removing...' : 'Remove'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* ── GO TO CHAT ───────────────────────────────── */}
        <div className="text-center pb-6">
          <button
            onClick={() => router.push('/chat')}
            className="text-gray-500 hover:text-black text-sm underline cursor-pointer">
            Go to Chat →
          </button>
        </div>
      </div>
    </div>
  );
}
