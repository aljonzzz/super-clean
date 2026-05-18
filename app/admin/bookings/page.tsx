export const dynamic = "force-dynamic";

import { createClient } from "@supabase/supabase-js";
import RealtimeBookings from "../booking/RealtimeBookings";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function Page() {
  const { data } = await supabase
    .from("Booking")
    .select("*")
    .order("createdAt", { ascending: false })
    .limit(50);

  return (
    <div className="max-w-7xl mx-auto p-7 space-y-10 ">
      <RealtimeBookings initialData={data || []} />
    </div>
  );
}