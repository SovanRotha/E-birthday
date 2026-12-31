import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminHeading } from "@/features/admin/admin-heading";
import { ListSkeleton } from "@/features/admin/list-skeleton";
import { BrandSettings } from "@/features/admin/settings/brand-settings";
import { DefaultSettings } from "@/features/admin/settings/default-settings";
import { MaintenanceSettings } from "@/features/admin/settings/maintenance-settings";
import { SearchSettings } from "@/features/admin/settings/search-settings";
import { SharingSettings } from "@/features/admin/settings/sharing-settings";
import { UploadSettings } from "@/features/admin/settings/upload-settings";
import { loadThemes } from "@/features/themes/load-themes";
import { requireStaff } from "@/lib/auth";
import { getSettings } from "@/services/admin-data";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <>
      <AdminHeading
        title="Settings"
        text="These apply to the whole platform. Each part is saved on its own."
      />
      <Suspense fallback={<ListSkeleton />}>
        <Settings />
      </Suspense>
    </>
  );
}

async function Settings() {
  await requireStaff("manage_settings");
  const [settings, { themes }] = await Promise.all([getSettings(), loadThemes()]);

  return (
    <div className="space-y-6">
      <BrandSettings settings={settings} />
      <DefaultSettings settings={settings} themes={themes ?? []} />
      <SharingSettings settings={settings} />
      <SearchSettings settings={settings} />
      <UploadSettings settings={settings} />
      <MaintenanceSettings settings={settings} />
    </div>
  );
}
