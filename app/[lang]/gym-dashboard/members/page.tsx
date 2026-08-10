import { auth } from "@/auth";
import { gymRepository } from "@/modules/gym/repository/gym.repository";
import { memberRepository } from "@/modules/members/repository";
import Link from "next/link";
import { Users } from "lucide-react";

export default async function MembersPage() {
  const session = await auth();
  if (!session?.user) return null;

  const gyms = await gymRepository.findOwned(session.user.id);
  if (gyms.length === 0) return <div>No gym found.</div>;
  const gym = gyms[0];

  const members = await memberRepository.findByGymId(gym.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Members</h1>
          <p className="text-zinc-500">Manage all your gym members here.</p>
        </div>
        <Link href="/gym-dashboard/members/add" className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 text-sm">
          + Add Member
        </Link>
      </div>

      <div className="border border-border rounded-xl bg-card overflow-hidden">
        {members.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center">
            <Users className="w-12 h-12 text-zinc-300 mb-4" />
            <p className="text-zinc-600 font-medium">No members found</p>
            <p className="text-sm text-zinc-500 mt-1">Add your first member to get started.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-zinc-50 dark:bg-zinc-900 border-b border-border text-zinc-500">
                <tr>
                  <th className="px-6 py-3 font-medium">Name</th>
                  <th className="px-6 py-3 font-medium">Phone</th>
                  <th className="px-6 py-3 font-medium">Plan</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium">Expiry</th>
                  <th className="px-6 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {members.map((m) => (
                  <tr key={m.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition">
                    <td className="px-6 py-4 font-medium">{m.name}</td>
                    <td className="px-6 py-4">{m.phone}</td>
                    <td className="px-6 py-4">{m.plan.name}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs rounded-full font-medium ${m.status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                        {m.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">{m.expiryDate.toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-right">
                      <Link href={`/gym-dashboard/members/${m.id}`} className="text-primary hover:underline font-medium">View</Link>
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
