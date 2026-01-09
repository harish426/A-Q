"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Trash2, Pencil, Percent, Tag, Plus } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { createOffer, updateOffer, deleteOffer, toggleOfferStatus } from "@/actions/admin/offerActions";
import { OfferType } from "@prisma/client";

// Interface matching Prisma model properties for easier use
interface Offer {
    id: string;
    offerName: string;
    description: string;
    type: OfferType;
    value: string;
    switch: boolean;
    createdAt: Date;
    updatedAt: Date;
}

interface OfferListProps {
    initialOffers: Offer[];
}

export function OfferList({ initialOffers }: OfferListProps) {
    // We rely on page revalidation to update the list, but we can set optimistic state if desired.
    // However, with server actions + revalidatePath, usually we just wait for the refresh or use useOptimistic.
    // For simplicity, we'll assume the parent component re-renders this with new data or use a simple router.refresh() 
    // pattern if needed, but Next.js Server Actions usually handle this.
    // But since this is a client component receiving props, the props will update.

    // Actually, to make the UI snappy, let's just use the props directly.
    // But for "editing" state, we need state.

    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [editingOffer, setEditingOffer] = useState<Offer | null>(null);

    const handleToggle = async (id: string, currentStatus: boolean) => {
        await toggleOfferStatus(id, currentStatus);
    };

    const handleDelete = async (id: string) => {
        await deleteOffer(id);
    };

    const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        // Checkbox handling for strict boolean
        if (!formData.get("switch")) {
            // If unchecked, it's missing (usually), so we can append "off" or just handle in backend.
            // But our backend checks for "on". This works for checked.
            // If unchecked, backend sees null/undefined -> false.
        } else {
            // It sends "on"
        }

        if (editingOffer) {
            await updateOffer(editingOffer.id, formData);
            setEditingOffer(null);
        } else {
            await createOffer(formData);
            setIsCreateOpen(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-slate-800">Active Offers</h2>
                <Button onClick={() => setIsCreateOpen(true)} className="bg-[var(--color-brand-red)] hover:bg-red-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Offer
                </Button>
            </div>

            <div className="grid gap-4">
                {initialOffers.map((offer) => (
                    <Card key={offer.id} className="overflow-hidden bg-white border-slate-200 shadow-sm transition-all hover:shadow-md">
                        <CardContent className="p-0 flex flex-col md:flex-row">
                            {/* Left indicator strip */}
                            <div className={`w-2 md:w-2 shrink-0 ${offer.switch ? 'bg-green-500' : 'bg-slate-300'}`} />

                            <div className="flex-1 p-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
                                {/* Icon & Type */}
                                <div className="shrink-0">
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${offer.type === 'DISCOUNT' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'}`}>
                                        {offer.type === 'DISCOUNT' ? <Percent className="w-6 h-6" /> : <Tag className="w-6 h-6" />}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex-1 space-y-1">
                                    <div className="flex items-center gap-3">
                                        <h3 className="font-bold text-lg text-slate-900">{offer.offerName}</h3>
                                        {offer.switch ? (
                                            <Badge variant="outline" className="border-green-200 text-green-700 bg-green-50">Active</Badge>
                                        ) : (
                                            <Badge variant="outline" className="border-slate-200 text-slate-500 bg-slate-50">Inactive</Badge>
                                        )}
                                    </div>
                                    <p className="text-slate-600 text-sm">{offer.description}</p>
                                    <div className="pt-1">
                                        <Badge variant="secondary" className="font-mono">{offer.value}</Badge>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-4 self-end md:self-center border-t md:border-t-0 pt-4 md:pt-0 mt-2 md:mt-0 w-full md:w-auto justify-between md:justify-end">
                                    <div className="flex items-center gap-2">
                                        <Label htmlFor={`toggle-${offer.id}`} className="text-xs text-slate-500 mr-1">
                                            {offer.switch ? 'On' : 'Off'}
                                        </Label>
                                        <Switch
                                            id={`toggle-${offer.id}`}
                                            checked={offer.switch}
                                            onCheckedChange={() => handleToggle(offer.id, offer.switch)}
                                        />
                                    </div>

                                    <div className="h-8 w-px bg-slate-200 hidden md:block mx-2" />

                                    <div className="flex gap-2">
                                        <Button variant="ghost" size="icon" onClick={() => setEditingOffer(offer)} className="text-slate-400 hover:text-blue-600">
                                            <Pencil className="w-4 h-4" />
                                        </Button>

                                        <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                <Button variant="ghost" size="icon" className="text-slate-400 hover:text-red-600">
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                    <AlertDialogTitle>Delete Offer?</AlertDialogTitle>
                                                    <AlertDialogDescription>
                                                        This action cannot be undone. This will permanently delete the offer.
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                    <AlertDialogAction className="bg-red-600 hover:bg-red-700" onClick={() => handleDelete(offer.id)}>Delete</AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                        </AlertDialog>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Create/Edit Dialog */}
            <Dialog open={isCreateOpen || !!editingOffer} onOpenChange={(open) => {
                if (!open) {
                    setIsCreateOpen(false);
                    setEditingOffer(null);
                }
            }}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{editingOffer ? 'Edit Offer' : 'Create New Offer'}</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSave} className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label>Offer Name</Label>
                            <Input name="offerName" placeholder="e.g. Winter Tire Special" defaultValue={editingOffer?.offerName} required />
                        </div>

                        <div className="space-y-2">
                            <Label>Description</Label>
                            <Textarea name="description" placeholder="Describe the offer details..." defaultValue={editingOffer?.description} required />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Type</Label>
                                <Select name="type" defaultValue={editingOffer?.type || "DISCOUNT"}>
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="DISCOUNT">Discount Rate / Amount</SelectItem>
                                        <SelectItem value="ITEMBUNDLE">Item Bundle</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>Value / Items</Label>
                                <Input name="value" placeholder="e.g. 10% OFF or 2 Tires for $100" defaultValue={editingOffer?.value} required />
                            </div>
                        </div>

                        <div className="flex items-center space-x-2">
                            <Switch id="active-mode" name="switch" defaultChecked={editingOffer ? editingOffer.switch : true} />
                            <Label htmlFor="active-mode">Active Status</Label>
                        </div>

                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={() => { setIsCreateOpen(false); setEditingOffer(null); }}>Cancel</Button>
                            <Button type="submit">{editingOffer ? 'Save Changes' : 'Create Offer'}</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}
