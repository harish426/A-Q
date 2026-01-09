"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus } from "lucide-react";
import { createWheelListing } from "@/actions/admin/wheelActions";
import { ImageUploader } from "@/components/admin/ImageUploader";

export function CreateWheelDialog() {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    async function action(formData: FormData) {
        setLoading(true);
        const res = await createWheelListing(formData);
        setLoading(false);
        if (res.success) {
            setOpen(false);
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="bg-slate-900 text-white hover:bg-slate-800">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Listing
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Add New Wheel Listing</DialogTitle>
                </DialogHeader>
                <form action={action} className="space-y-6">
                    {/* Specs */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <Label>Diameter (in)</Label>
                            <Select name="diameter" required>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select" />
                                </SelectTrigger>
                                <SelectContent>
                                    {[15, 16, 17, 18, 19, 20, 21, 22, 24, 26].map(d => (
                                        <SelectItem key={d} value={d.toString()}>{d}"</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>Width (in)</Label>
                            <Input name="width" type="number" step="0.5" placeholder="8.5" required />
                        </div>
                        <div className="space-y-2">
                            <Label>Bolt Pattern</Label>
                            <Input name="boltPattern" placeholder="5x114.3" required />
                        </div>
                    </div>

                    {/* Details */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Brand</Label>
                            <Input name="brand" placeholder="e.g. Enkei" required />
                        </div>
                        <div className="space-y-2">
                            <Label>Model</Label>
                            <Input name="model" placeholder="e.g. RPF1" required />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Finish</Label>
                            <Input name="finish" placeholder="e.g. Silver" required />
                        </div>
                        <div className="space-y-2">
                            <Label>Condition</Label>
                            <Select name="condition" defaultValue="NEW">
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="NEW">New</SelectItem>
                                    <SelectItem value="USED">Used</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Price (Set of 4)</Label>
                            <Input name="price" type="number" step="0.01" required />
                        </div>
                        <div className="space-y-2">
                            <Label>Quantity (Sets)</Label>
                            <Input name="quantity" type="number" defaultValue="4" required />
                        </div>
                    </div>

                    {/* Images */}
                    <div className="space-y-2">
                        <Label>Images</Label>
                        <ImageUploader name="images" multiple />
                    </div>

                    <div className="flex justify-end gap-2 pt-4">
                        <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                        <Button type="submit" disabled={loading}>
                            {loading ? "Creating..." : "Create Listing"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
