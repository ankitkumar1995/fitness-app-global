import { auth } from "@/auth";
import { gymRepository } from "@/modules/gym/repository/gym.repository";
import { attendanceRepository } from "@/modules/attendance/repository";

export default async function AttendancePage() {
  const session = await auth();
  if (!session?.user) return null;

  const gyms = await gymRepository.findOwned(session.user.id);
  if (gyms.length === 0) return <div>No gym found.</div>;
  const gym = gyms[0];

  const todayList = await attendanceRepository.findTodayByGymId(gym.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Today's Attendance</h1>
          <p className="text-zinc-500">{new Date().toLocaleDateString()}</p>
        </div>
        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 text-sm">
          Mark Attendance
        </button>
      </div>

      <div className="border border-border rounded-xl bg-card overflow-hidden">
        {todayList.length === 0 ? (
           <div className="p-12 text-center text-zinc-500">
             No one has checked in today yet.
           </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-zinc-50 dark:bg-zinc-900 border-b border-border text-zinc-500">
                <tr>
                  <th className="px-6 py-3 font-medium">Time</th>
                  <th className="px-6 py-3 font-medium">Name</th>
                  <th className="px-6 py-3 font-medium">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {todayList.map((a) => (
                  <tr key={a.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition">
                    <td className="px-6 py-4 font-medium">{a.checkedAt.toLocaleTimeString()}</td>
                    <td className="px-6 py-4">{a.member.name}</td>
                    <td className="px-6 py-4 text-zinc-500">{a.note || "-"}</td>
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
