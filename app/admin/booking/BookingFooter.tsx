type Props = {
  status: string;
  createdAt: Date;
};

export default function BookingFooter({
  status,
  createdAt,
}: Props) {
  return (
    <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between flex-wrap gap-4">

      <div>

        <p className="text-xs text-muted">
          Booking Status
        </p>

        <p className="font-semibold capitalize">
          {status}
        </p>

      </div>

      <div>

        <p className="text-xs text-muted">
          Created
        </p>
        
        <p className="font-semibold">
          {new Date(createdAt).toLocaleString([], {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
          })}
        </p>

      </div>
    </div>
  );
}