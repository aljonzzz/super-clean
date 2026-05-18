import BookingInfoItem from "./BookingInfoItem";
import BookingFooter from "./BookingFooter";

type Props = {
  booking: any;
};

export default function BookingCard({
  booking,
}: Props) {
  return (
    <div
      className="
        bg-card
        rounded-xl
        p-6
        border border-white/10
        hover-lift
        transition-all
        duration-300
      "
    >

      {/* TOP */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

        {/* LEFT */}
        <div className="space-y-2">

          <div className="flex items-center gap-3 flex-wrap">

            <h2 className="text-2xl font-bold select-none">
              {booking.fullName}
            </h2>

            <span className="
              px-3 py-1
              rounded-full
              text-xs
              font-semibold
              bg-green-500/15
              text-green-400
              border border-green-500/20
              select-none
            ">
              {booking.paymentStatus}
            </span>

          </div>

          <p className="text-muted select-none">
            {booking.email}
          </p>

        </div>

        {/* RIGHT */}
        <div className="text-left lg:text-right">

          <p className="text-muted text-smb select-none">
            Downpayment
          </p>

          <h2 className="text-4xl font-black text-yellow-400 select-none">
            ${booking.downpayment}
          </h2>

        </div>
      </div>

      {/* INFO GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mt-8 select-none">

        <BookingInfoItem
          label="Plan"
          value={booking.plan}
        />

        <BookingInfoItem
          label="Phone"
          value={booking.phone}
        />

        <BookingInfoItem
          label="Location"
          value={booking.location}
        />

        <BookingInfoItem
          label="Booking Date"
          value={new Date(
            booking.bookingDate
          ).toLocaleDateString()}
        />
      </div>
      <div className="select-none">
        <BookingFooter
          status={booking.status}
          createdAt={booking.createdAt}
        />

      </div>


    </div>
  );
}