import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDeals } from "@/context/DealsContext";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function NewDealModal({ open, onClose }: Props) {
  const { addDeal } = useDeals();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [value, setValue] = useState("10000");

  if (!open) return null;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const v = Number(value.replace(/,/g, "")) || 0;
    if (!name.trim() || !brand.trim() || v <= 0) return;
    const id = addDeal({ name: name.trim(), brand: brand.trim(), value: v });
    setName("");
    setBrand("");
    setValue("10000");
    onClose();
    navigate(`/deals/${id}`);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close"
        className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <form
        onSubmit={submit}
        className="relative z-10 w-full max-w-md rounded-2xl border border-gray-100 bg-white p-6 shadow-xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">New deal</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-50"
          >
            ✕
          </button>
        </div>
        <label className="mb-3 block text-sm">
          <span className="mb-1 block font-medium text-gray-700">Deal name</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-gray-200 px-3 py-2 outline-none ring-[#7C3AED] focus:ring-2"
            placeholder="e.g. Acme summer campaign"
          />
        </label>
        <label className="mb-3 block text-sm">
          <span className="mb-1 block font-medium text-gray-700">Brand / client</span>
          <input
            required
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="w-full rounded-xl border border-gray-200 px-3 py-2 outline-none ring-[#7C3AED] focus:ring-2"
            placeholder="e.g. Acme Co."
          />
        </label>
        <label className="mb-6 block text-sm">
          <span className="mb-1 block font-medium text-gray-700">Deal value (USD)</span>
          <input
            required
            type="number"
            min={1}
            step={100}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full rounded-xl border border-gray-200 px-3 py-2 outline-none ring-[#7C3AED] focus:ring-2"
          />
        </label>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-full bg-[#7C3AED] px-4 py-2 text-sm font-semibold text-white hover:bg-[#6d28d9]"
          >
            Create deal
          </button>
        </div>
      </form>
    </div>
  );
}
