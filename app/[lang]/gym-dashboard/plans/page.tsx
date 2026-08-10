import { auth } from "@/auth";
import { gymRepository } from "@/modules/gym/repository/gym.repository";
import { planRepository } from "@/modules/plans/repository";

export default async function PlansPage() {
  const session = await auth();
  if (!session?.user) return null;

  const gyms = await gymRepository.findOwned(session.user.id);
  if (gyms.length === 0) return <div>No gym found.</div>;
  const gym = gyms[0];

  const plans = await planRepository.findByGymId(gym.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Membership Plans</h1>
          <p className="text-zinc-500">Configure your gym's pricing plans.</p>
        </div>
        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 text-sm">
          + New Plan
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((p) => (
          <div key={p.id} className="border border-border rounded-xl p-6 bg-card relative">
            <h3 className="text-xl font-bold">{p.name}</h3>
            <p className="text-3xl font-bold mt-4">₹{p.price.toString()}</p>
            <p className="text-zinc-500 mt-1">{p.durationDays} days duration</p>
            {p.description && <p className="mt-4 text-sm text-zinc-600">{p.description}</p>}
            <div className="mt-6 flex gap-2">
              <button className="flex-1 bg-zinc-100 dark:bg-zinc-800 text-sm py-2 rounded-lg font-medium hover:bg-zinc-200 dark:hover:bg-zinc-700">Edit</button>
            </div>
          </div>
        ))}
        {plans.length === 0 && (
          <div className="col-span-full p-12 text-center border border-dashed border-border rounded-xl">
            <p className="text-zinc-500">No plans configured yet. Create your first membership plan.</p>
          </div>
        )}
      </div>
    </div>
  );
}
