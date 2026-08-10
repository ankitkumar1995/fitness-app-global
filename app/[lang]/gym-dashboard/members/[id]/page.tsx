import { auth } from "@/auth";
import { gymRepository } from "@/modules/gym/repository/gym.repository";
import { memberRepository } from "@/modules/members/repository";
import Link from "next/link";
import { User, QrCode as QrCodeIcon, CreditCard, History } from "lucide-react";

export default async function MemberDetailPage({ params }: { params: { id: string } }) {
  const session = await auth();
  if (!session?.user) return null;

  const gyms = await gymRepository.findOwned(session.user.id);
  if (gyms.length === 0) return <div>No gym found.</div>;
  const gym = gyms[0];

  const member = await memberRepository.findById(params.id, gym.id);
  if (!member) return <div>Member not found.</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/gym-dashboard/members" className="text-zinc-500 hover:text-foreground">
          ← Back
        </Link>
        <h1 className="text-2xl font-bold tracking-tight">Member Profile</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 border border-border rounded-xl p-6 bg-card flex flex-col items-center text-center space-y-4">
          <div className="w-24 h-24 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center text-zinc-500">
            {member.photo ? <img src={member.photo} alt={member.name} className="rounded-full w-full h-full object-cover" /> : <User className="w-10 h-10" />}
          </div>
          <div>
            <h2 className="text-xl font-bold">{member.name}</h2>
            <p className="text-zinc-500">{member.phone}</p>
          </div>
          <span className={`px-3 py-1 text-xs rounded-full font-medium ${member.status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
            {member.status}
          </span>
          <div className="w-full pt-4 border-t border-border mt-4">
            <div className="flex flex-col gap-2">
              <button className="w-full border border-border py-2 rounded-lg text-sm font-medium hover:bg-muted transition flex items-center justify-center gap-2">
                <QrCodeIcon className="w-4 h-4" /> Show ID Card
              </button>
              <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition flex items-center justify-center gap-2">
                <CreditCard className="w-4 h-4" /> Renew Plan
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="border border-border rounded-xl p-6 bg-card">
            <h3 className="font-bold mb-4 flex items-center gap-2"><CreditCard className="w-4 h-4" /> Membership Plan</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-zinc-500 font-medium uppercase">Current Plan</p>
                <p className="font-medium text-lg">{member.plan.name}</p>
              </div>
              <div>
                <p className="text-xs text-zinc-500 font-medium uppercase">Expiry Date</p>
                <p className="font-medium text-lg">{member.expiryDate.toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-xs text-zinc-500 font-medium uppercase">Join Date</p>
                <p className="font-medium">{member.joinDate.toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-xs text-zinc-500 font-medium uppercase">Goal</p>
                <p className="font-medium">{member.healthGoal || "Not specified"}</p>
              </div>
            </div>
          </div>

          <div className="border border-border rounded-xl bg-card overflow-hidden">
            <div className="p-4 border-b border-border bg-muted/50">
              <h3 className="font-bold flex items-center gap-2"><History className="w-4 h-4" /> Payment History</h3>
            </div>
            {member.payments.length === 0 ? (
              <p className="p-6 text-center text-zinc-500 text-sm">No payments recorded.</p>
            ) : (
              <table className="w-full text-sm text-left">
                <thead className="bg-zinc-50 dark:bg-zinc-900 border-b border-border text-zinc-500">
                  <tr>
                    <th className="px-4 py-2">Date</th>
                    <th className="px-4 py-2">Receipt</th>
                    <th className="px-4 py-2">Mode</th>
                    <th className="px-4 py-2 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {member.payments.map(p => (
                    <tr key={p.id}>
                      <td className="px-4 py-3">{p.paidAt.toLocaleDateString()}</td>
                      <td className="px-4 py-3 font-mono text-xs">{p.receiptNo}</td>
                      <td className="px-4 py-3">{p.mode}</td>
                      <td className="px-4 py-3 text-right font-medium">₹{p.amount.toString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
