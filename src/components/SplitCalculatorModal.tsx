import { useEffect, useMemo, useState } from "react";
import type { Collaborator, DealSplit } from "@/types";
import { formatMoney } from "@/lib/format";

type Row = { key: string; collaboratorId: string; percent: string };

function newRow(collaborators: Collaborator[]): Row {
  return {
    key: crypto.randomUUID(),
    collaboratorId: collaborators[0]?.id ?? "",
    percent: "",
  };
}

type Props = {
  open: boolean;
  onClose: () => void;
  collaborators: Collaborator[];
  initialDealValue: number;
  initialSplits: DealSplit[];
  onSave: (splits: DealSplit[], dealValue: number) => void;
};

export function SplitCalculatorModal({
  open,
  onClose,
  collaborators,
  initialDealValue,
  initialSplits,
  onSave,
}: Props) {
  const [dealValue, setDealValue] = useState(String(initialDealValue));
  const [rows, setRows] = useState<Row[]>([]);

  useEffect(() => {
    if (!open) return;
    setDealValue(String(initialDealValue));
    setRows(
      initialSplits.length
        ? initialSplits.map((s) => ({
            key: crypto.randomUUID(),
            collaboratorId: s.collaboratorId,
            percent: String(s.percent),
          }))
        : [newRow(collaborators)],
    );
  }, [open, initialDealValue, initialSplits, collaborators]);

  const valueNum = Number(dealValue.replace(/,/g, "")) || 0;

  const totalPercent = useMemo(() => {
    return rows.reduce((acc, r) => acc + (Number(r.percent) || 0), 0);
  }, [rows]);

  const valid =
    Math.abs(totalPercent - 100) < 0.01 && rows.length > 0 && valueNum > 0;

  function addRow() {
    setRows((r) => [...r, newRow(collaborators)]);
  }

  function removeRow(key: string) {
    setRows((r) => (r.length <= 1 ? r : r.filter((x) => x.key !== key)));
  }

  function updateRow(key: string, patch: Partial<Row>) {
    setRows((r) => r.map((x) => (x.key === key ? { ...x, ...patch } : x)));
  }

  function handleSave() {
    if (!valid) return;
    const splits: DealSplit[] = rows.map((r) => ({
      collaboratorId: r.collaboratorId,
      percent: Number(r.percent) || 0,
    }));
    onSave(splits, valueNum);
    onClose();
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close"
        className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-lg rounded-2xl border border-gray-100 bg-white p-6 shadow-xl">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Split calculator</h2>
            <p className="mt-1 text-sm text-gray-500">
              Assign percentages; payouts update live. Total must equal 100%.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-50 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        <label className="mb-5 block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-500">
            Deal value
          </span>
          <input
            type="number"
            min={0}
            step={100}
            value={dealValue}
            onChange={(e) => setDealValue(e.target.value)}
            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium outline-none ring-[#7C3AED] focus:ring-2"
          />
        </label>

        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
            Collaborators
          </span>
          <button
            type="button"
            onClick={addRow}
            className="text-sm font-semibold text-[#7C3AED] hover:underline"
          >
            + Add collaborator
          </button>
        </div>

        <div className="max-h-64 space-y-3 overflow-y-auto pr-1">
          {rows.map((row) => {
            const pct = Number(row.percent) || 0;
            const payout = (valueNum * pct) / 100;
            return (
              <div
                key={row.key}
                className="flex flex-wrap items-end gap-2 rounded-xl border border-gray-100 bg-gray-50/80 p-3"
              >
                <div className="min-w-[140px] flex-1">
                  <label className="mb-1 block text-xs text-gray-500">Person</label>
                  <select
                    value={row.collaboratorId}
                    onChange={(e) =>
                      updateRow(row.key, { collaboratorId: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-200 bg-white px-2 py-2 text-sm outline-none ring-[#7C3AED] focus:ring-2"
                  >
                    {collaborators.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="w-24">
                  <label className="mb-1 block text-xs text-gray-500">%</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    step={0.5}
                    value={row.percent}
                    onChange={(e) => updateRow(row.key, { percent: e.target.value })}
                    className="w-full rounded-lg border border-gray-200 bg-white px-2 py-2 text-sm outline-none ring-[#7C3AED] focus:ring-2"
                  />
                </div>
                <div className="min-w-[100px] flex-1 text-right">
                  <p className="text-xs text-gray-500">Payout</p>
                  <p className="text-sm font-bold text-gray-900">{formatMoney(payout)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeRow(row.key)}
                  disabled={rows.length <= 1}
                  className="rounded-lg px-2 py-2 text-xs font-semibold text-gray-500 hover:bg-white disabled:opacity-40"
                >
                  Remove
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
          <span className="text-sm font-medium text-gray-600">Total share</span>
          <span
            className={`text-sm font-bold ${
              Math.abs(totalPercent - 100) < 0.01 ? "text-emerald-600" : "text-amber-600"
            }`}
          >
            {totalPercent.toFixed(1)}%
          </span>
        </div>
        {!valid && (
          <p className="mt-2 text-xs text-amber-700">
            {valueNum <= 0
              ? "Enter a positive deal value."
              : Math.abs(totalPercent - 100) >= 0.01
                ? "Percentages must add up to exactly 100%."
                : ""}
          </p>
        )}

        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!valid}
            onClick={handleSave}
            className="rounded-full bg-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#6d28d9] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Apply splits
          </button>
        </div>
      </div>
    </div>
  );
}
