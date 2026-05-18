"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";

import BookingCard from "./BookingCard";
import EmptyBookings from "./EmptyBookings";
import StatsGrid from "./StatsGrid";

type Props = {
  initialData: any[];
};

export default function RealtimeBookings({ initialData }: Props) {
  const [bookings, setBookings] = useState(initialData);

  // 👉 controls how many items to show
  const [limit, setLimit] = useState(20);

  // 👉 visible bookings (only sliced data)
  const visibleBookings = useMemo(() => {
    return bookings.slice(0, limit);
  }, [bookings, limit]);

  // 👉 optimized stats (no re-loop every render)
  const stats = useMemo(() => {
    let totalRevenue = 0;
    let paidBookings = 0;

    for (const b of bookings) {
      totalRevenue += b.downpayment || 0;
      if (b.paymentStatus === "paid") paidBookings++;
    }

    return { totalRevenue, paidBookings };
  }, [bookings]);

  useEffect(() => {
    const channel = supabase
      .channel("realtime-bookings")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "Booking",
        },
        (payload) => {
          const { eventType, new: newRow, old: oldRow } = payload;

          setBookings((prev) => {
            switch (eventType) {
              case "INSERT":
                return [newRow, ...prev];

              case "DELETE":
                return prev.filter((b) => b.id !== oldRow.id);

              case "UPDATE":
                return prev.map((b) =>
                  b.id === newRow.id ? newRow : b
                );

              default:
                return prev;
            }
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div>

        <h2 className="text-bold text-5xl tracking-tight">
          Bookings
        </h2>

        <p className="text-muted mt-2 text-lg">
          Overview of your bookings and revenue performance
        </p>

      </div>

      {/* STATS */}
      <StatsGrid
        totalBookings={bookings.length}
        totalRevenue={stats.totalRevenue}
        paidBookings={stats.paidBookings}
      />

      {/* LIST */}
      <div className="space-y-5">

        {bookings.length === 0 ? (
          <EmptyBookings />
        ) : (
          visibleBookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
            />
          ))
        )}

      </div>

      {/* LOAD MORE BUTTON */}
      {limit < bookings.length && (
        <div className="flex justify-center pt-4">
          <button
            onClick={() => setLimit((l) => l + 20)}
            className="
              px-6 py-3
              rounded-xl
              bg-yellow-400
              text-black
              font-semibold
              hover:opacity-90
              transition
            "
          >
            Load More
          </button>
        </div>
      )}

    </div>
  );
}