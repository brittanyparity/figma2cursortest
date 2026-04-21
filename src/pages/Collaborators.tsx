import { useMemo } from "react";
import { Link } from "react-router-dom";
import { collaboratorsSeed } from "@/data/seed";
import { useDeals } from "@/context/DealsContext";
import { IconMail } from "@/components/icons";
import { formatMoney } from "@/lib/format";

export function Collaborators() {
  const { deals } = useDeals();

  const rows = useMemo(() => {
    return collaboratorsSeed.map((c) => {
      const onDeals = deals.filter((d) => d.splits.some((s) => s.collaboratorId === c.id));
      const dealsCount = onDeals.length;
      const totalEarnings = onDeals.reduce((sum, d) => {
        const split = d.splits.find((s) => s.collaboratorId === c.id);
        const pct = split?.percent ?? 0;
        return sum + (d.value * pct) / 100;
      }, 0);
      return { ...c, dealsCount, totalEarnings, onDeals };
    });
  }, [deals]);

  return (
    <div className="min-h-full bg-white p-8 lg:p-10">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Collaborators</h1>
          <p className="mt-1 text-gray-500">Manage team members and track their contributions</p>
        </div>
        <button
          type="button"
          className="rounded-full bg-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#6d28d9]"
        >
          + Add Collaborator
        </button>
      </header>

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-100 text-xs font-bold uppercase tracking-wide text-gray-500">
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Deals</th>
              <th className="px-6 py-4">Total earnings</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-gray-50 last:border-0">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EDE9FE] text-xs font-bold text-[#5B21B6]">
                      {r.initials}
                    </div>
                    <span className="font-bold text-gray-900">{r.name}</span>
                  </div>
                </td>
                <td className="px-6 py-5 text-gray-500">{r.role}</td>
                <td className="px-6 py-5">
                  <span className="inline-flex items-center gap-1.5 text-gray-500">
                    <IconMail className="text-gray-400" />
                    {r.email}
                  </span>
                </td>
                <td className="px-6 py-5 font-bold text-gray-900">{r.dealsCount}</td>
                <td className="px-6 py-5 font-bold text-gray-900">{formatMoney(r.totalEarnings)}</td>
                <td className="px-6 py-5">
                  {r.onDeals[0] ? (
                    <Link
                      to={`/deals/${r.onDeals[0].id}`}
                      className="font-bold text-gray-900 hover:text-[#7C3AED]"
                    >
                      View
                    </Link>
                  ) : (
                    <span className="font-bold text-gray-300">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
