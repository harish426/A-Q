import { DailyScheduler } from "@/components/admin/schedule/DailyScheduler";

export default function SchedulePage() {
    return (
        <div className="p-8 max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold font-heading mb-2">Schedule Management</h1>
            <p className="text-slate-500 mb-8">Manage shop hours and view appointment slots.</p>

            <DailyScheduler />
        </div>
    );
}
