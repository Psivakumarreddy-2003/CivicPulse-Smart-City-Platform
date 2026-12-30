
import { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';
import { useFetch } from '../hooks';
import { ErrorMessage, Spinner, Stat } from '../components/UI';

export default function Analytics() {
  const { data = [], loading, error } = useFetch('complaints');

  const monthly = useMemo(() => {
    const names = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];

    return names.map((name, i) => {
      const rows = data.filter(
        x => new Date(x.createdAt).getMonth() === i
      );

      return {
        month: name,
        reported: rows.length,
        resolved: rows.filter(x => x.status === 'resolved').length
      };
    }).filter(x => x.reported > 0);
  }, [data]);

  const cats = useMemo(
    () =>
      [...new Set(data.map(x => x.category))].map(name => ({
        name,
        value: data.filter(x => x.category === name).length
      })),
    [data]
  );

  const rate = data.length
    ? Math.round(
        data.filter(x => x.status === 'resolved').length /
        data.length * 100
      )
    : 0;

  function csv() {
    const rows = [
      ['id', 'title', 'category', 'priority', 'status', 'location'],
      ...data.map(x => [
        x.id, x.title, x.category, x.priority, x.status, x.location
      ])
    ];

    const csvContent = rows
      .map(row =>
        row
          .map(value =>
            `"${String(value ?? '').replaceAll('"', '""')}"`
          )
          .join(',')
      )
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');

    a.href = url;
    a.download = 'civicpulse-reports.csv';
    a.click();

    URL.revokeObjectURL(url);
  }

  return (
    <>
      <div className="page-head">
        <div>
          <span className="eyebrow">DATA & INSIGHTS</span>
          <h1>City performance</h1>
          <p className="muted">
            A live summary calculated from report records.
          </p>
        </div>
        <button className="btn outline" onClick={csv}>
          ↓ Export CSV
        </button>
      </div>

      {loading ? <Spinner /> : <ErrorMessage message={error} />}

      <div className="stats-grid">
        <Stat label="Total reports" value={data.length} />
        <Stat label="Resolution rate" value={`${rate}%`} accent="#0f9b77" />
        <Stat
          label="Open reports"
          value={data.filter(x => x.status !== 'resolved').length}
        />
        <Stat
          label="Critical issues"
          value={data.filter(x => x.priority === 'critical').length}
        />
      </div>

      <div className="charts-grid">
        <section className="card chart-card">
          <h2>Reports by month</h2>
          <p className="muted small">Based on report creation dates</p>
          <div className="chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="reported" fill="#0f766e" radius={[5, 5, 0, 0]} />
                <Bar dataKey="resolved" fill="#a8c8bd" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="card chart-card">
          <h2>Issue categories</h2>
          <p className="muted small">Share of reported issues</p>
          <div className="chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={cats}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                >
                  {cats.map((x, i) => (
                    <Cell
                      key={x.name}
                      fill={[
                        '#0f766e', '#e3a64b', '#3e6b8e',
                        '#d56c5c', '#8d80b8', '#88a89b'
                      ][i % 6]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </>
  );
}
