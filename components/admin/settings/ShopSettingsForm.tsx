"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { updateShopSettings } from "@/actions/admin/settingsActions";
import { ShopSettings } from "@prisma/client";

interface ShopSettingsFormProps {
    initialSettings: ShopSettings | null;
}

export function ShopSettingsForm({ initialSettings }: ShopSettingsFormProps) {
    // Helper to extract hours safely
    const getHours = (key: string) => {
        if (initialSettings?.businessHours && typeof initialSettings.businessHours === 'object') {
            return (initialSettings.businessHours as any)[key] || "";
        }
        return "";
    };

    const [settings, setSettings] = useState({
        phone: initialSettings?.phone || "",
        email: initialSettings?.email || "",
        street: initialSettings?.street || "",
        city: initialSettings?.city || "",
        state: initialSettings?.state || "",
        postalCode: initialSettings?.postalCode || "",
        facebookUrl: initialSettings?.facebookUrl || "",
        instagramUrl: initialSettings?.instagramUrl || "",
        hoursMonSat: getHours("monSat"),
        hoursSun: getHours("sun"),
        // Tagline removed as per schema
    });

    const [saving, setSaving] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setSettings({ ...settings, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        const formData = new FormData(e.target as HTMLFormElement);
        await updateShopSettings(formData);
        setSaving(false);
        alert("Settings saved!");
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Contact Information</CardTitle>
                        <CardDescription>Details displayed in the footer and contact page.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label>Phone Number</Label>
                            <Input name="phone" value={settings.phone} onChange={handleChange} placeholder="(555) 123-4567" />
                        </div>
                        <div className="space-y-2">
                            <Label>Email Address</Label>
                            <Input name="email" value={settings.email} onChange={handleChange} placeholder="contact@example.com" />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Business Address</CardTitle>
                        <CardDescription>Location details.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label>Street Address</Label>
                            <Input name="street" value={settings.street} onChange={handleChange} placeholder="123 Main St" />
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <div className="space-y-2 col-span-1">
                                <Label>City</Label>
                                <Input name="city" value={settings.city} onChange={handleChange} placeholder="City" />
                            </div>
                            <div className="space-y-2 col-span-1">
                                <Label>State</Label>
                                <Input name="state" value={settings.state} onChange={handleChange} placeholder="State" />
                            </div>
                            <div className="space-y-2 col-span-1">
                                <Label>Zip</Label>
                                <Input name="postalCode" value={settings.postalCode} onChange={handleChange} placeholder="Zip" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Business Hours</CardTitle>
                        <CardDescription>Displayed operation times.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label>Mon - Sat</Label>
                            <Input name="hoursMonSat" value={settings.hoursMonSat} onChange={handleChange} placeholder="9:00 AM - 6:00 PM" />
                        </div>
                        <div className="space-y-2">
                            <Label>Sunday</Label>
                            <Input name="hoursSun" value={settings.hoursSun} onChange={handleChange} placeholder="Closed" />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Social Media</CardTitle>
                        <CardDescription>Links and descriptions.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label>Facebook URL</Label>
                            <Input name="facebookUrl" value={settings.facebookUrl} onChange={handleChange} placeholder="https://facebook.com/..." />
                        </div>
                        <div className="space-y-2">
                            <Label>Instagram URL</Label>
                            <Input name="instagramUrl" value={settings.instagramUrl} onChange={handleChange} placeholder="https://instagram.com/..." />
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="flex justify-end">
                <Button type="submit" size="lg" className="bg-[var(--color-brand-red)] hover:bg-red-700" disabled={saving}>
                    {saving ? "Saving..." : "Save Changes"}
                </Button>
            </div>
        </form>
    );
}
