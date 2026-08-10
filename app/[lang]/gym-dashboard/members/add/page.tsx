import { auth } from "@/auth";
import { gymRepository } from "@/modules/gym/repository/gym.repository";
import { planRepository } from "@/modules/plans/repository";
import Link from "next/link";

export default async function AddMemberPage() {
  const session = await auth();
  if (!session?.user) return null;

  const gyms = await gymRepository.findOwned(session.user.id);
  if (gyms.length === 0) return <div>No gym found.</div>;
  const gym = gyms[0];

  const plans = await planRepository.findByGymId(gym.id);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/gym-dashboard/members" className="text-zinc-500 hover:text-foreground">
          ← Back
        </Link>
        <h1 className="text-2xl font-bold tracking-tight">Add New Admission</h1>
      </div>

      <div className="border border-border rounded-xl bg-card p-6">
        <form className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Full Name</label>
              <input type="text" className="w-full h-10 px-3 rounded-md border border-input bg-transparent" placeholder="John Doe" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Phone Number</label>
              <input type="tel" className="w-full h-10 px-3 rounded-md border border-input bg-transparent" placeholder="9876543210" required />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Select Plan</label>
            <select className="w-full h-10 px-3 rounded-md border border-input bg-transparent" required>
              <option value="">Select a membership plan...</option>
              {plans.map((p) => (
                <option key={p.id} value={p.id}>{p.name} - ₹{p.price.toString()} ({p.durationDays} days)</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Join Date</label>
              <input type="date" className="w-full h-10 px-3 rounded-md border border-input bg-transparent" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Goal</label>
              <select className="w-full h-10 px-3 rounded-md border border-input bg-transparent">
                <option value="general">General Fitness</option>
                <option value="weight_loss">Weight Loss</option>
                <option value="muscle_gain">Muscle Gain</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-border flex justify-end">
            <button type="submit" className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:bg-primary/90 text-sm">
              Save Admission
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
