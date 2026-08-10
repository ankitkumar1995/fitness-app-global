import { auth } from "@/auth";
import { gymRepository } from "@/modules/gym/repository/gym.repository";
import { paymentRepository } from "@/modules/payments/repository";

export default async function PaymentsPage() {
  const session = await auth();
  if (!session?.user) return null;

  const gyms = await gymRepository.findOwned(session.user.id);
  if (gyms.length === 0) return <div>No gym found.</div>;
  const gym = gyms[0];

  const payments = await paymentRepository.findByGymId(gym.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Fee Collection</h1>
          <p className="text-zinc-500">Record and track member payments.</p>
        </div>
        <button className="bg-emerald-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-emerald-600 text-sm">
          Record Payment
        </button>
      </div>

      <div className="border border-border rounded-xl bg-card overflow-hidden">
        {payments.length === 0 ? (
           <div className="p-12 text-center text-zinc-500">
             No payments recorded yet.
           </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-zinc-50 dark:bg-zinc-900 border-b border-border text-zinc-500">
                <tr>
                  <th className="px-6 py-3 font-medium">Receipt No</th>
                  <th className="px-6 py-3 font-medium">Date</th>
                  <th className="px-6 py-3 font-medium">Member</th>
                  <th className="px-6 py-3 font-medium">Mode</th>
                  <th className="px-6 py-3 font-medium text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {payments.map((p) => (
                  <tr key={p.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition">
                    <td className="px-6 py-4 text-xs font-mono">{p.receiptNo}</td>
                    <td className="px-6 py-4">{p.paidAt.toLocaleDateString()}</td>
                    <td className="px-6 py-4 font-medium">{p.member.name}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 text-xs rounded-full bg-zinc-100 dark:bg-zinc-800 font-medium">
                        {p.mode}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-emerald-600 dark:text-emerald-400">
                      ₹{p.amount.toString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
