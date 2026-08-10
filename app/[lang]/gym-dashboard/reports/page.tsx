import { auth } from "@/auth";
import { gymRepository } from "@/modules/gym/repository/gym.repository";
import { paymentRepository } from "@/modules/payments/repository";

export default async function ReportsPage() {
  const session = await auth();
  if (!session?.user) return null;

  const gyms = await gymRepository.findOwned(session.user.id);
  if (gyms.length === 0) return <div>No gym found.</div>;
  const gym = gyms[0];

  // Current month revenue
  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0,0,0,0);
  const revenueThisMonth = await paymentRepository.getTotalRevenue(gym.id, startOfMonth);

  // Previous month revenue
  const startOfLastMonth = new Date(startOfMonth);
  startOfLastMonth.setMonth(startOfLastMonth.getMonth() - 1);
  const endOfLastMonth = new Date(startOfMonth);
  endOfLastMonth.setDate(0);
  const revenueLastMonth = await paymentRepository.getTotalRevenue(gym.id, startOfLastMonth, endOfLastMonth);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Business Reports</h1>
          <p className="text-zinc-500">Track your gym's financial performance.</p>
        </div>
        <button className="border border-border text-foreground px-4 py-2 rounded-lg font-medium hover:bg-muted text-sm">
          Export Data
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <div className="bg-zinc-50 dark:bg-zinc-900 border border-border p-6 rounded-xl">
           <h3 className="font-bold text-sm uppercase tracking-wider text-zinc-500 mb-2">Revenue This Month</h3>
           <p className="text-4xl font-bold text-emerald-600 dark:text-emerald-400">₹{revenueThisMonth.toLocaleString()}</p>
         </div>
         <div className="bg-zinc-50 dark:bg-zinc-900 border border-border p-6 rounded-xl">
           <h3 className="font-bold text-sm uppercase tracking-wider text-zinc-500 mb-2">Revenue Last Month</h3>
           <p className="text-4xl font-bold">₹{revenueLastMonth.toLocaleString()}</p>
         </div>
      </div>

      <div className="border border-border rounded-xl bg-card p-12 flex flex-col items-center justify-center text-center mt-8">
         <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-300 mb-4"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
         <h3 className="text-lg font-medium mb-2">Interactive Charts Coming Soon</h3>
         <p className="text-zinc-500">We are building detailed analytical charts for your memberships and revenue flow.</p>
      </div>
    </div>
  );
}
