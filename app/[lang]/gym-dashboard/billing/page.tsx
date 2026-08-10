import { auth } from "@/auth";
import { gymRepository } from "@/modules/gym/repository/gym.repository";
import { RazorpayCheckout } from "@/components/billing/razorpay-checkout";
import { Check } from "lucide-react";

export default async function BillingPage() {
  const session = await auth();
  if (!session?.user) return null;

  const gyms = await gymRepository.findOwned(session.user.id);
  if (gyms.length === 0) return <div>No gym found.</div>;
  const gym = gyms[0];

  const currentPlan = gym.subscription?.plan || "BASIC";
  const status = gym.subscription?.status || "TRIALING";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Subscription & Billing</h1>
        <p className="text-zinc-500">Manage your FitSaaS India subscription.</p>
      </div>

      <div className="bg-zinc-50 dark:bg-zinc-900 border border-border p-6 rounded-xl flex items-center justify-between">
        <div>
          <p className="text-sm text-zinc-500 uppercase font-medium">Current Status</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xl font-bold">{currentPlan} Plan</span>
            <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-amber-100 text-amber-700'}`}>
              {status}
            </span>
          </div>
        </div>
        <div>
           <p className="text-sm text-zinc-500 uppercase font-medium">Renewal Date</p>
           <p className="text-lg font-medium">{gym.subscription?.currentPeriodEnd ? gym.subscription.currentPeriodEnd.toLocaleDateString() : 'N/A'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
        {/* Starter Plan */}
        <div className="border border-border rounded-xl p-6 bg-card flex flex-col">
          <h3 className="text-lg font-bold">Starter</h3>
          <p className="text-3xl font-bold my-4">₹499<span className="text-sm text-zinc-500 font-normal">/mo</span></p>
          <ul className="space-y-3 mb-8 flex-1 text-sm text-zinc-600 dark:text-zinc-400">
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Up to 50 Members</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Basic Attendance</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Fee Collection Log</li>
          </ul>
          <RazorpayCheckout amount={499} planId="STARTER" />
        </div>

        {/* Growth Plan */}
        <div className="border-2 border-primary rounded-xl p-6 bg-card flex flex-col relative shadow-sm">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-3 py-0.5 text-xs font-bold rounded-full uppercase tracking-wider">
            Most Popular
          </div>
          <h3 className="text-lg font-bold">Growth</h3>
          <p className="text-3xl font-bold my-4">₹999<span className="text-sm text-zinc-500 font-normal">/mo</span></p>
          <ul className="space-y-3 mb-8 flex-1 text-sm text-zinc-600 dark:text-zinc-400">
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Up to 200 Members</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> WhatsApp Reminders</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Revenue Reports</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Class Scheduling</li>
          </ul>
          <RazorpayCheckout amount={999} planId="GROWTH" />
        </div>

        {/* Pro Plan */}
        <div className="border border-border rounded-xl p-6 bg-card flex flex-col">
          <h3 className="text-lg font-bold">Pro</h3>
          <p className="text-3xl font-bold my-4">₹1,999<span className="text-sm text-zinc-500 font-normal">/mo</span></p>
          <ul className="space-y-3 mb-8 flex-1 text-sm text-zinc-600 dark:text-zinc-400">
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Unlimited Members</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Trainer Management</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Multi-branch Access</li>
          </ul>
          <RazorpayCheckout amount={1999} planId="PRO" />
        </div>
      </div>
    </div>
  );
}
