

export default function DashboardHeader() {
  return (
    <div
      className="
        hidden md:block
        sticky top-0 z-50

        bg-white/5
        backdrop-blur-3xl
        backdrop-saturate-150

        border-b border-white/10
      "
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold select-none">
          Back
        </h1>


      </div>
    </div>
  );
}