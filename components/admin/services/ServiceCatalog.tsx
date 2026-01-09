"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Pencil, Trash2, Image as ImageIcon } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { createService, updateService, deleteService } from "@/actions/admin/serviceActions";

// Type matching Prisma Model
interface ServiceOffer {
    id: string;
    serviceName: string;
    description: string;
    labourPrice: number;
    partsPrice: number;
    offerId?: string | null;
}

interface ServiceCatalogProps {
    initialServices: ServiceOffer[];
    availableOffers: { id: string; offerName: string }[];
}

export function ServiceCatalog({ initialServices, availableOffers }: ServiceCatalogProps) {
    // Note: In a real app we might use optimistic updates or just rely on revalidatePath
    // For simplicity, we'll assume the page reload/revalidate handles the list update, 
    // but we can keep local state for immediate feedback if we want. 
    // However, with Server Actions + revalidatePath, props typically update automatically.

    const [editingService, setEditingService] = useState<ServiceOffer | null>(null);
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure?")) return;
        await deleteService(id);
    };

    const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.currentTarget);

        // We need to map the form inputs to the expected values in server action
        // The server action expects "name", "description", "priceOldParts" (labour), "priceNewParts" (parts), "linkedOfferId"

        if (editingService) {
            await updateService(editingService.id, formData);
            setEditingService(null);
        } else {
            await createService(formData);
            setIsCreateOpen(false);
        }
        setLoading(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium text-slate-800">Service Offerings</h3>
                <Button onClick={() => setIsCreateOpen(true)} className="bg-[var(--color-brand-red)] hover:bg-red-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Service
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {initialServices.map((service) => (
                    <Card key={service.id} className="overflow-hidden hover:shadow-md transition-shadow">
                        <div className="h-40 bg-slate-100 flex items-center justify-center border-b">
                            {/* Placeholder generic image since Schema doesn't have images yet */}
                            <div className="text-slate-300 flex flex-col items-center">
                                <ImageIcon className="w-8 h-8 mb-1" />
                                <span className="text-xs">Service</span>
                            </div>
                        </div>
                        <CardContent className="p-4 space-y-3">
                            <div className="flex justify-between items-start">
                                <h4 className="font-bold text-slate-900">{service.serviceName}</h4>
                                {service.offerId && (
                                    <Badge variant="secondary" className="bg-green-100 text-green-700 text-[10px]">Offer Linked</Badge>
                                )}
                            </div>
                            <p className="text-sm text-slate-600 line-clamp-2">{service.description}</p>

                            <div className="text-xs space-y-1 pt-2 border-t border-slate-100">
                                <div className="flex justify-between">
                                    <span className="text-slate-500">Labor Price:</span>
                                    <span className="font-medium">${service.labourPrice}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">Parts Price:</span>
                                    <span className="font-medium">${service.partsPrice}</span>
                                </div>
                            </div>

                            <div className="flex justify-end gap-2 pt-2">
                                <Button variant="ghost" size="sm" onClick={() => setEditingService(service)}>
                                    <Pencil className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600" onClick={() => handleDelete(service.id)}>
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Create/Edit Dialog */}
            <Dialog open={isCreateOpen || !!editingService} onOpenChange={(open) => {
                if (!open) {
                    setIsCreateOpen(false);
                    setEditingService(null);
                }
            }}>
                <DialogContent className="max-w-xl">
                    <DialogHeader>
                        <DialogTitle>{editingService ? 'Edit Service' : 'Add New Service'}</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSave} className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label>Service Name</Label>
                            <Input name="name" placeholder="e.g. Oil Change" defaultValue={editingService?.serviceName} required />
                        </div>

                        <div className="space-y-2">
                            <Label>Description</Label>
                            <Textarea name="description" placeholder="Describe the service..." defaultValue={editingService?.description} required />
                        </div>

                        {/* Image Upload removed for now as not in Schema */}

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Labor Price</Label>
                                <Input name="priceOldParts" type="number" step="0.01" placeholder="89.00" defaultValue={editingService?.labourPrice} />
                            </div>
                            <div className="space-y-2">
                                <Label>Parts Price</Label>
                                <Input name="priceNewParts" type="number" step="0.01" placeholder="0.00" defaultValue={editingService?.partsPrice} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label>Link Special Offer (Optional)</Label>
                            <Select name="linkedOfferId" defaultValue={editingService?.offerId || "0"}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select an active offer..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="0">None</SelectItem>
                                    {availableOffers.map(offer => (
                                        <SelectItem key={offer.id} value={offer.id}>{offer.offerName}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={() => { setIsCreateOpen(false); setEditingService(null); }}>Cancel</Button>
                            <Button type="submit" disabled={loading}>{loading ? 'Saving...' : (editingService ? 'Save Changes' : 'Create Service')}</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}
