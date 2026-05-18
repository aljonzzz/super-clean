// app/admin/settings/page.tsx

import SettingsCard from "../settings/SettingsCard";
import ThemeToggle from "@/app/admin/ThemeToggle";

export default function SettingsPage() {
  return (
    <div className="max-w-7xl mx-auto p-7 space-y-10">

      {/* TITLE */}
      <div className="mb-8">
        <h1 className="text-bold text-5xl">
          Settings
        </h1>

        <p className="text-muted mt-2 text-lg">
          Manage your account and system settings.
        </p>
      </div>

      {/* SETTINGS GRID */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

        <SettingsCard
          title="Edit Profile"
          description="Update your admin information and profile details."
        />

        <SettingsCard
          title="Edit Prices"
          description="Change pricing and service fees."
        />

        <SettingsCard
          title="Change Password"
          description="Update your account password for better security."
        />

        {/* THEME */}
        <SettingsCard
          title="Theme"
          description="Switch between light and dark mode."
        >
          <ThemeToggle />
        </SettingsCard>

      </div>
    </div>
  );
}