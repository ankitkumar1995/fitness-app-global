import type { Metadata } from "next";
import { auth } from "@/auth";
import { gymRepository } from "@/modules/gym/repository/gym.repository";
import { memberRepository } from "@/modules/members/repository";
import { paymentRepository } from "@/modules/payments/repository";
import { attendanceRepository } from "@/modules/attendance/repository";
import { CreateGymForm } from "./create-gym-form";
import Link from "next/link";
import { Users, IndianRupee, QrCode, ClipboardList } from "lucide-react";

export const metadata: Metadata = {
  title: "Gym Owner Dashboard",
  description: "Manage members, payments, and attendance.",
};

export default async function GymDashboardPage() {
  const session = await auth();
  if (!session?.user) return null;

  const gyms = await gymRepository.findOwned(session.user.id);

  if (gyms.length === 0) {
    return (
      <div className="max-w-xl mx-auto mt-10">
        <h1 className="text-2xl font-bold mb-4">Set up your gym</h1>
        <p className="text-zinc-600 mb-8">Create your gym profile to start managing members.</p>
        <CreateGymForm />
      </div>
    );
  }

  const gym = gyms[0]; // Active gym
  
  // Dashboard metrics
  const activeMembersCount = await memberRepository.countActive(gym.id);
  
  // Current month revenue
  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0,0,0,0);
  const revenue = await paymentRepository.getTotalRevenue(gym.id, startOfMonth);
  
  // Today's attendance
  const todayAttendance = await attendanceRepository.countToday(gym.id);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{gym.name}</h1>
          <p className="text-zinc-500">{gym.city}, {gym.state}</p>
        </div>
        <div className="flex gap-4">
          <Link href="/gym-dashboard/members/add" className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 text-sm">
            + New Admission
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-zinc-50 dark:bg-zinc-900 border border-border p-6 rounded-xl flex flex-col gap-2 relative overflow-hidden group">
          <div className="flex items-center gap-2 text-zinc-500 mb-2">
            <Users className="w-5 h-5" />
            <span className="font-medium text-sm">Active Members</span>
          </div>
          <p className="text-4xl font-bold">{activeMembersCount}</p>
          <div className="absolute -bottom-4 -right-4 text-zinc-200 dark:text-zinc-800 opacity-20 group-hover:scale-110 transition-transform">
            <Users className="w-24 h-24" />
          </div>
        </div>

        <div className="bg-zinc-50 dark:bg-zinc-900 border border-border p-6 rounded-xl flex flex-col gap-2 relative overflow-hidden group">
          <div className="flex items-center gap-2 text-zinc-500 mb-2">
            <IndianRupee className="w-5 h-5" />
            <span className="font-medium text-sm">Revenue (This Month)</span>
          </div>
          <p className="text-4xl font-bold">₹{revenue.toLocaleString()}</p>
          <div className="absolute -bottom-4 -right-4 text-zinc-200 dark:text-zinc-800 opacity-20 group-hover:scale-110 transition-transform">
            <IndianRupee className="w-24 h-24" />
          </div>
        </div>

        <div className="bg-zinc-50 dark:bg-zinc-900 border border-border p-6 rounded-xl flex flex-col gap-2 relative overflow-hidden group">
          <div className="flex items-center gap-2 text-zinc-500 mb-2">
            <QrCode className="w-5 h-5" />
            <span className="font-medium text-sm">Today's Attendance</span>
          </div>
          <p className="text-4xl font-bold">{todayAttendance}</p>
          <div className="absolute -bottom-4 -right-4 text-zinc-200 dark:text-zinc-800 opacity-20 group-hover:scale-110 transition-transform">
            <QrCode className="w-24 h-24" />
          </div>
        </div>

        <div className="bg-zinc-50 dark:bg-zinc-900 border border-border p-6 rounded-xl flex flex-col gap-2 relative overflow-hidden group">
          <div className="flex items-center gap-2 text-zinc-500 mb-2">
            <ClipboardList className="w-5 h-5" />
            <span className="font-medium text-sm">Expiring Soon (7d)</span>
          </div>
          <p className="text-4xl font-bold text-red-500">0</p>
          <div className="absolute -bottom-4 -right-4 text-zinc-200 dark:text-zinc-800 opacity-20 group-hover:scale-110 transition-transform">
            <ClipboardList className="w-24 h-24" />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div className="border border-border rounded-xl p-6">
          <h2 className="text-lg font-bold mb-4">Quick Links</h2>
          <div className="grid grid-cols-2 gap-4">
            <Link href="/gym-dashboard/members" className="p-4 bg-zinc-100 dark:bg-zinc-800 rounded-lg hover:bg-zinc-200 hover:dark:bg-zinc-700 transition">
              Manage Members
            </Link>
            <Link href="/gym-dashboard/payments" className="p-4 bg-zinc-100 dark:bg-zinc-800 rounded-lg hover:bg-zinc-200 hover:dark:bg-zinc-700 transition">
              Collect Fees
            </Link>
            <Link href="/gym-dashboard/attendance" className="p-4 bg-zinc-100 dark:bg-zinc-800 rounded-lg hover:bg-zinc-200 hover:dark:bg-zinc-700 transition">
              Mark Attendance
            </Link>
            <Link href="/gym-dashboard/plans" className="p-4 bg-zinc-100 dark:bg-zinc-800 rounded-lg hover:bg-zinc-200 hover:dark:bg-zinc-700 transition">
              Membership Plans
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
