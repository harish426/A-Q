"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Pencil } from "lucide-react";
import { updateWheelListing } from "@/actions/admin/wheelActions";

export function EditWheelDialog({ wheel }: { wheel: any }) {
    const [open, setOpen] = useState(false);

    async function action(formData: FormData) {
        const res = await updateWheelListing(wheel.id, formData);
        if (res.success) {
            setOpen(false);
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="w-full justify-start text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                    <Pencil className="w-4 h-4 mr-2" />
                    Edit
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit Wheel Listing</DialogTitle>
                </DialogHeader>
                <form action={action} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Brand</Label>
                            <Input name="brand" defaultValue={wheel.brand} required />
                        </div>
                        <div className="space-y-2">
                            <Label>Model</Label>
                            <Input name="model" defaultValue={wheel.model} required />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Finish</Label>
                            <Input name="finish" defaultValue={wheel.finish} placeholder="e.g. Matte Black" required />
                        </div>
                        <div className="space-y-2">
                            <Label>Condition</Label>
                            <Select name="condition" defaultValue={wheel.condition}>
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
                            <Input name="price" type="number" step="0.01" defaultValue={wheel.price} required />
                        </div>
                        <div className="space-y-2">
                            <Label>Quantity (Sets)</Label>
                            <Input name="quantity" type="number" defaultValue={wheel.quantity} required />
                        </div>
                    </div>

                    <div className="flex justify-end gap-2 mt-4">
                        <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                        <Button type="submit">Save Changes</Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
