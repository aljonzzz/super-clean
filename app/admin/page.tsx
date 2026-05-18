import StatCard from "./booking/StatCard";

export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <div className="max-w-7xl mx-auto p-7 space-y-10 ">

      {/* HEADER */}
      <div>

        <h2 className="text-bold text-5xl tracking-tight">
          Dashboard
        </h2>

        <p className="text-muted mt-2 text-lg">
          Overview of your business performance
        </p>

      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

        <StatCard
          label="Stripe Balance"
          value="$12,450"
          valueColor="text-yellow-400"
          description="+12% from last month"
        />

        <StatCard
          label="Total Bookings"
          value="38"
          description="+5 new this week"
        />

        <StatCard
          label="Upcoming Schedule"
          value="12"
          valueColor="text-green-400"
          description="Next booking tomorrow"
        />

      </div>

      {/* ACTIVITY */}
      <div className="bg-card rounded-xl p-6 border border-white/10">

        <h3 className="text-2xl text-bold">
          Recent Activity
        </h3>

        <div className="mt-6 space-y-4">

          <div className="p-4 rounded-xl border border-white/5 hover:bg-white/5 transition">

            <p className="text-semibold">
              New booking received
            </p>

            <p className="text-sm text-muted mt-1">
              John Doe booked Deep Cleaning service.
            </p>

          </div>

          <div className="p-4 rounded-xl border border-white/5 hover:bg-white/5 transition">

            <p className="text-semibold">
              Payment completed
            </p>

            <p className="text-sm text-muted mt-1">
              Stripe payment successful.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}