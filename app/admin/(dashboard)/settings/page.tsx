import { ShopSettingsForm } from "@/components/admin/settings/ShopSettingsForm";
import { getShopSettings } from "@/actions/admin/settingsActions";

export default async function SettingsPage() {
    const settings = await getShopSettings();

    return (
        <div className="p-8 max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold font-heading mb-2">Shop Settings</h1>
            <p className="text-slate-500 mb-8">Manage your business contact information and hours.</p>

            <ShopSettingsForm initialSettings={settings} />
        </div>
    );
}
