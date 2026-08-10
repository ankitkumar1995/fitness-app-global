import { auth } from "@/auth";
import { gymRepository } from "@/modules/gym/repository/gym.repository";
import { classRepository } from "@/modules/classes/repository";
import { Users, Clock } from "lucide-react";

export default async function ClassesPage() {
  const session = await auth();
  if (!session?.user) return null;

  const gyms = await gymRepository.findOwned(session.user.id);
  if (gyms.length === 0) return <div>No gym found.</div>;
  const gym = gyms[0];

  const upcomingClasses = await classRepository.findUpcomingByGymId(gym.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Class Scheduling</h1>
          <p className="text-zinc-500">Manage daily batches like Yoga, Zumba, and CrossFit.</p>
        </div>
        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 text-sm">
          + Schedule Class
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {upcomingClasses.length === 0 ? (
          <div className="col-span-full border border-dashed border-border p-12 text-center rounded-xl">
             <p className="text-zinc-500">No upcoming classes scheduled.</p>
          </div>
        ) : (
          upcomingClasses.map((c) => (
            <div key={c.id} className="border border-border rounded-xl p-6 bg-card flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-lg">{c.name}</h3>
                <span className="bg-zinc-100 dark:bg-zinc-800 text-xs px-2 py-1 rounded-full font-medium">
                  {c.duration} mins
                </span>
              </div>
              <div className="space-y-3 mb-6 flex-1 text-sm text-zinc-600 dark:text-zinc-400">
                <div className="flex items-center gap-2">
                   <Clock className="w-4 h-4" />
                   <span>{c.startTime.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-2">
                   <Users className="w-4 h-4" />
                   <span>{c._count.bookings} / {c.capacity} booked</span>
                </div>
                {c.instructor && <p>Instructor: <span className="font-medium text-foreground">{c.instructor}</span></p>}
              </div>
              
              <div className="pt-4 border-t border-border flex gap-2">
                <button className="w-full bg-zinc-100 dark:bg-zinc-800 py-2 rounded-lg text-sm font-medium hover:bg-zinc-200 dark:hover:bg-zinc-700">
                  Manage Roster
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
