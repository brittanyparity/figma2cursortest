import { Link } from "react-router-dom";
import { useDeals } from "@/context/DealsContext";
import { formatMoney } from "@/lib/format";

export function Payments() {
  const { deals } = useDeals();

  return (
    <div className="p-8 lg:p-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Payments</h1>
        <p className="mt-1 text-gray-500">Monitor payouts and invoice status across deals</p>
      </header>

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/80 text-xs font-bold uppercase tracking-wide text-gray-500">
              <th className="px-6 py-4">Deal</th>
              <th className="px-6 py-4">Brand</th>
              <th className="px-6 py-4">Stage</th>
              <th className="px-6 py-4 text-right">Value</th>
              <th className="px-6 py-4">Payment</th>
            </tr>
          </thead>
          <tbody>
            {deals.map((d) => (
              <tr
                key={d.id}
                className={`border-b border-gray-50 last:border-0 ${
                  !d.paymentPaid ? "bg-amber-50/30" : ""
                }`}
              >
                <td className="px-6 py-4 font-semibold text-gray-900">
                  <Link to={`/deals/${d.id}`} className="hover:text-[#7C3AED]">
                    {d.name}
                  </Link>
                </td>
                <td className="px-6 py-4 text-gray-500">{d.brand}</td>
                <td className="px-6 py-4">
                  <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-semibold capitalize text-gray-700">
                    {d.stage}
                  </span>
                </td>
                <td className="px-6 py-4 text-right font-semibold text-gray-900">
                  {formatMoney(d.value)}
                </td>
                <td className="px-6 py-4">
                  {d.paymentPaid ? (
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800">
                      Paid
                    </span>
                  ) : (
                    <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900">
                      Unpaid
                    </span>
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
