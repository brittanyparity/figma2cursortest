import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { SplitCalculatorModal } from "@/components/SplitCalculatorModal";
import { collaboratorsSeed } from "@/data/seed";
import { useDeals } from "@/context/DealsContext";
import { formatMoney } from "@/lib/format";
import type { PipelineStage } from "@/types";

const stageStyles: Record<
  PipelineStage,
  { label: string; className: string }
> = {
  lead: { label: "Lead", className: "bg-gray-100 text-gray-800" },
  negotiation: { label: "Negotiation", className: "bg-blue-50 text-blue-800" },
  closed: { label: "Closed", className: "bg-emerald-50 text-emerald-800" },
  paid: { label: "Paid", className: "bg-[#EDE9FE] text-[#5B21B6]" },
};

export function DealDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    getDeal,
    updateDealSplits,
    updateDealNotes,
    updateDealValue,
    setDealPaymentPaid,
  } = useDeals();
  const deal = id ? getDeal(id) : undefined;
  const [splitOpen, setSplitOpen] = useState(false);

  const rows = useMemo(() => {
    if (!deal) return [];
    return deal.splits.map((s) => {
      const person = collaboratorsSeed.find((c) => c.id === s.collaboratorId);
      const amount = (deal.value * s.percent) / 100;
      return {
        ...s,
        name: person?.name ?? "Unknown",
        role: person?.role ?? "",
        email: person?.email ?? "",
        initials: person?.initials ?? "?",
        amount,
      };
    });
  }, [deal]);

  if (!deal) {
    return (
      <div className="p-10">
        <p className="text-gray-600">Deal not found.</p>
        <Link to="/deals" className="mt-4 inline-block font-semibold text-[#7C3AED]">
          Back to pipeline
        </Link>
      </div>
    );
  }

  const st = stageStyles[deal.stage];

  return (
    <div className="p-8 lg:p-10">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-6 text-sm font-semibold text-gray-500 hover:text-[#7C3AED]"
      >
        ← Back
      </button>

      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">{deal.name}</h1>
            <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${st.className}`}>
              {st.label}
            </span>
          </div>
          <p className="mt-1 text-gray-500">{deal.brand}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-gray-500">Deal value</p>
          <p className="text-2xl font-bold text-gray-900">{formatMoney(deal.value)}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-gray-900">Collaborators & splits</h2>
              <button
                type="button"
                onClick={() => setSplitOpen(true)}
                className="rounded-full bg-[#7C3AED] px-4 py-2 text-sm font-semibold text-white hover:bg-[#6d28d9]"
              >
                Split calculator
              </button>
            </div>
            <div className="overflow-hidden rounded-xl border border-gray-50">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/80 text-xs font-bold uppercase tracking-wide text-gray-500">
                    <th className="px-4 py-3">Collaborator</th>
                    <th className="px-4 py-3">Share</th>
                    <th className="px-4 py-3 text-right">Payout</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, idx) => (
                    <tr key={`${r.collaboratorId}-${idx}`} className="border-b border-gray-50 last:border-0">
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EDE9FE] text-xs font-bold text-[#5B21B6]">
                            {r.initials}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{r.name}</p>
                            <p className="text-xs text-gray-500">{r.role}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 font-semibold text-gray-800">{r.percent}%</td>
                      <td className="px-4 py-4 text-right font-bold text-gray-900">
                        {formatMoney(r.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">Notes</h2>
            <textarea
              value={deal.notes}
              onChange={(e) => updateDealNotes(deal.id, e.target.value)}
              rows={5}
              className="mt-3 w-full resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-800 outline-none ring-[#7C3AED] focus:ring-2"
              placeholder="Add context, deliverables, or payment terms…"
            />
          </section>
        </div>

        <aside className="space-y-6">
          <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">Payment status</h2>
            <p className="mt-1 text-sm text-gray-500">
              Track whether this deal has been paid out to collaborators.
            </p>
            <div
              className={`mt-4 rounded-xl px-4 py-3 text-sm font-semibold ${
                deal.paymentPaid
                  ? "bg-emerald-50 text-emerald-800"
                  : "bg-amber-50 text-amber-900"
              }`}
            >
              {deal.paymentPaid ? "Paid" : "Unpaid"}
            </div>
            <label className="mt-4 flex cursor-pointer items-center gap-3 text-sm font-medium text-gray-700">
              <input
                type="checkbox"
                checked={deal.paymentPaid}
                onChange={(e) => setDealPaymentPaid(deal.id, e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-[#7C3AED] focus:ring-[#7C3AED]"
              />
              Mark as paid
            </label>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wide text-gray-500">Summary</h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-gray-500">Pipeline stage</dt>
                <dd className="font-semibold capitalize text-gray-900">{deal.stage}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Recorded value</dt>
                <dd className="font-semibold text-gray-900">{formatMoney(deal.value)}</dd>
              </div>
            </dl>
            <Link
              to="/deals"
              className="mt-4 inline-block text-sm font-semibold text-[#7C3AED] hover:underline"
            >
              View on pipeline
            </Link>
          </section>
        </aside>
      </div>

      <SplitCalculatorModal
        open={splitOpen}
        onClose={() => setSplitOpen(false)}
        collaborators={collaboratorsSeed}
        initialDealValue={deal.value}
        initialSplits={deal.splits}
        onSave={(splits, dealValue) => {
          updateDealSplits(deal.id, splits);
          updateDealValue(deal.id, dealValue);
        }}
      />
    </div>
  );
}
