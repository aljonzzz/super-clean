import StatCard from "./StatCard";

type Props = {
  totalBookings: number;
  totalRevenue: number;
  paidBookings: number;
};

export default function StatsGrid({
  totalBookings,
  totalRevenue,
  paidBookings,
}: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

      <StatCard
        label="Total Bookings"
        value={totalBookings}
      />

      <StatCard
        label="Total Revenue"
        value={`$${totalRevenue}`}
        valueColor="text-yellow-400"
      />

      <StatCard
        label="Paid Bookings"
        value={paidBookings}
        valueColor="text-green-400"
      />

    </div>
  );
}