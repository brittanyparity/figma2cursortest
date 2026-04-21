import { Link } from "react-router-dom";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useMemo } from "react";
import { useDeals } from "@/context/DealsContext";
import { revenueByMonth } from "@/data/seed";
import { formatMoney, formatMoneyCompact } from "@/lib/format";

function TrendPill({ children, tone }: { children: React.ReactNode; tone: "up" | "warn" }) {
  const cls =
    tone === "up"
      ? "bg-emerald-50 text-emerald-700 ring-emerald-100"
      : "bg-amber-50 text-amber-800 ring-amber-100";
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${cls}`}
    >
      {children}
    </span>
  );
}

export function Dashboard() {
  const { deals } = useDeals();

  const metrics = useMemo(() => {
    const total = deals.reduce((s, d) => s + d.value, 0);
    const paid = deals.filter((d) => d.paymentPaid).reduce((s, d) => s + d.value, 0);
    const pendingClosed = deals
      .filter((d) => !d.paymentPaid && d.stage === "closed")
      .reduce((s, d) => s + d.value, 0);
    const unpaidDeals = deals.filter((d) => !d.paymentPaid);
    return { total, paid, pendingClosed, unpaidDeals };
  }, [deals]);

  const chartData = revenueByMonth.map((r) => ({
    ...r,
    label: r.month,
  }));

  return (
    <div className="p-8 lg:p-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
        <p className="mt-1 text-gray-500">Overview of your revenue and deals</p>
      </header>

      <section className="mb-8 grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDE9FE] text-[#7C3AED]">
              <span className="text-lg font-bold">$</span>
            </div>
            <TrendPill tone="up">↑ 12.5%</TrendPill>
          </div>
          <p className="mt-4 text-sm font-medium text-gray-500">Total revenue</p>
          <p className="mt-1 text-3xl font-bold tracking-tight text-gray-900">
            {formatMoney(metrics.total)}
          </p>
        </div>
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 17l6-6 4 4 8-8" />
                <path d="M14 7h7v7" />
              </svg>
            </div>
            <TrendPill tone="up">↑ 8.2%</TrendPill>
          </div>
          <p className="mt-4 text-sm font-medium text-gray-500">Paid revenue</p>
          <p className="mt-1 text-3xl font-bold tracking-tight text-gray-900">
            {formatMoney(metrics.paid)}
          </p>
        </div>
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-50 text-amber-500">
              <span className="text-lg font-bold">!</span>
            </div>
            <TrendPill tone="warn">
              {metrics.unpaidDeals.filter((d) => d.stage === "closed").length} deals
            </TrendPill>
          </div>
          <p className="mt-4 text-sm font-medium text-gray-500">Pending payments</p>
          <p className="mt-1 text-3xl font-bold tracking-tight text-gray-900">
            {formatMoney(metrics.pendingClosed)}
          </p>
        </div>
      </section>

      <div className="mb-8 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900">Revenue by deal</h2>
          <p className="mt-0.5 text-sm text-gray-500">Contract value across your pipeline</p>
          <div className="mt-4 overflow-hidden rounded-xl border border-gray-50">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/80 text-xs font-bold uppercase tracking-wide text-gray-500">
                  <th className="px-4 py-3">Deal</th>
                  <th className="px-4 py-3">Brand</th>
                  <th className="px-4 py-3 text-right">Value</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {deals.map((d) => (
                  <tr key={d.id} className="border-b border-gray-50 last:border-0">
                    <td className="px-4 py-3 font-semibold text-gray-900">
                      <Link to={`/deals/${d.id}`} className="hover:text-[#7C3AED]">
                        {d.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-gray-500">{d.brand}</td>
                    <td className="px-4 py-3 text-right font-semibold text-gray-900">
                      {formatMoney(d.value)}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-semibold capitalize text-gray-700">
                        {d.stage}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900">Outstanding payments</h2>
          <p className="mt-0.5 text-sm text-gray-500">Deals awaiting payout</p>
          <ul className="mt-4 space-y-3">
            {metrics.unpaidDeals.length === 0 ? (
              <li className="rounded-xl bg-gray-50 px-4 py-6 text-center text-sm text-gray-500">
                No unpaid deals.
              </li>
            ) : (
              metrics.unpaidDeals.map((d) => (
                <li
                  key={d.id}
                  className="flex items-center justify-between rounded-xl border border-amber-100 bg-amber-50/40 px-4 py-3"
                >
                  <div>
                    <Link
                      to={`/deals/${d.id}`}
                      className="font-semibold text-gray-900 hover:text-[#7C3AED]"
                    >
                      {d.name}
                    </Link>
                    <p className="text-xs text-gray-500">{d.brand}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{formatMoney(d.value)}</p>
                    <p className="text-xs font-medium uppercase text-amber-800">Unpaid</p>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>

      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900">Revenue overview</h2>
        <p className="mt-0.5 text-sm text-gray-500">Monthly revenue for the past 6 months</p>
        <div className="mt-6 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="4 6" vertical={false} stroke="#E5E7EB" />
              <XAxis dataKey="month" tick={{ fill: "#9CA3AF", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis
                tickFormatter={(v) => formatMoneyCompact(v)}
                tick={{ fill: "#9CA3AF", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={44}
              />
              <Tooltip
                cursor={{ fill: "#F3F4F6" }}
                formatter={(value: number) => [formatMoney(value), "Revenue"]}
                labelFormatter={(l) => l}
                contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB" }}
              />
              <Bar dataKey="revenue" fill="#7C3AED" radius={[8, 8, 0, 0]} maxBarSize={48} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
