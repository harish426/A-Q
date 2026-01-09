"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, RefreshCw, Layers, X, Upload } from "lucide-react";
import { createTireListing, replaceTireListing, updateTireStock } from "@/actions/admin/tireActions";
import Image from "next/image";

export function CreateTireButton() {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [previews, setPreviews] = useState<string[]>([]);
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            setSelectedFiles(prev => [...prev, ...files]);

            // Create previews
            const newPreviews = files.map(file => URL.createObjectURL(file));
            setPreviews(prev => [...prev, ...newPreviews]);
        }
    };

    const removeFile = (index: number) => {
        setSelectedFiles(prev => prev.filter((_, i) => i !== index));
        setPreviews(prev => {
            // Revoke object URL to avoid leaks
            URL.revokeObjectURL(prev[index]);
            return prev.filter((_, i) => i !== index);
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.currentTarget);

        // Append files manually since we are managing state for removal support
        formData.delete("images"); // Remove valid empty selection if any
        selectedFiles.forEach(file => {
            formData.append("images", file);
        });

        await createTireListing(formData);
        setLoading(false);
        setOpen(false);

        // Cleanup
        setPreviews([]);
        setSelectedFiles([]);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="bg-[var(--color-brand-red)] hover:bg-red-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Listing
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Add New Tire Listing</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 py-4">
                    <div className="grid grid-cols-3 gap-4">
                        <div><Label>Width</Label><Input name="width" type="number" defaultValue="225" required /></div>
                        <div><Label>Aspect</Label><Input name="aspect" type="number" defaultValue="65" required /></div>
                        <div><Label>Diameter</Label><Input name="diameter" type="number" defaultValue="17" required /></div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div><Label>Brand</Label><Input name="brand" placeholder="Michelin" required /></div>
                        <div><Label>Model</Label><Input name="model" placeholder="Defender" required /></div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label>Condition</Label>
                            <Select name="condition" defaultValue="NEW">
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="NEW">New</SelectItem>
                                    <SelectItem value="USED">Used</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div><Label>Installed Price ($)</Label><Input name="price" type="number" step="0.01" required /></div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div><Label>Quantity (Stock)</Label><Input name="quantity" type="number" defaultValue="4" required /></div>
                        <div><Label>Notes (Optional)</Label><Input name="notes" placeholder="Location, DOT code, etc." /></div>
                    </div>

                    <div className="space-y-2">
                        <Label>Images</Label>
                        <div className="flex flex-wrap gap-4 mb-2">
                            {previews.map((src, idx) => (
                                <div key={idx} className="relative w-24 h-24 border rounded overflow-hidden">
                                    <Image src={src} alt="Preview" fill className="object-cover" />
                                    <button type="button" onClick={() => removeFile(idx)} className="absolute top-0 right-0 bg-red-500 text-white p-1 rounded-bl">
                                        <X className="w-3 h-3" />
                                    </button>
                                </div>
                            ))}
                            <label className="w-24 h-24 border-2 border-dashed border-slate-300 rounded flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors">
                                <Upload className="w-6 h-6 text-slate-400" />
                                <span className="text-xs text-slate-500">Add Photo</span>
                                <input type="file" className="hidden" multiple accept="image/*" onChange={handleFileChange} />
                            </label>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button type="submit" disabled={loading}>{loading ? "Saving..." : "Create Listing"}</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export function ReplaceTireButton({ oldId, width, aspect, diameter }: { oldId: string; width: number; aspect: number; diameter: number }) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [previews, setPreviews] = useState<string[]>([]);
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            setSelectedFiles(prev => [...prev, ...files]);
            const newPreviews = files.map(file => URL.createObjectURL(file));
            setPreviews(prev => [...prev, ...newPreviews]);
        }
    };

    const removeFile = (index: number) => {
        setSelectedFiles(prev => prev.filter((_, i) => i !== index));
        setPreviews(prev => {
            URL.revokeObjectURL(prev[index]);
            return prev.filter((_, i) => i !== index);
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.currentTarget);

        // Append locked fields
        formData.append("width", width.toString());
        formData.append("aspect", aspect.toString());
        formData.append("diameter", diameter.toString());

        formData.delete("images");
        selectedFiles.forEach(file => {
            formData.append("images", file);
        });

        await replaceTireListing(oldId, formData);
        setLoading(false);
        setOpen(false);
        setPreviews([]);
        setSelectedFiles([]);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="text-orange-600 border-orange-200 hover:bg-orange-50">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Replace Active
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Replace Listing for {width}/{aspect}R{diameter}</DialogTitle>
                </DialogHeader>
                <p className="text-sm text-slate-500">
                    This will ARCHIVE the current active listing and create a NEW active listing for this size.
                </p>
                <form onSubmit={handleSubmit} className="space-y-4 py-4">
                    <div className="grid grid-cols-3 gap-4 bg-slate-100 p-2 rounded text-center text-slate-600 text-sm font-bold">
                        <div>Width: {width}</div>
                        <div>Aspect: {aspect}</div>
                        <div>Diameter: {diameter}</div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div><Label>New Brand</Label><Input name="brand" placeholder="Brand" required /></div>
                        <div><Label>New Model</Label><Input name="model" placeholder="Model" required /></div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label>Condition</Label>
                            <Select name="condition" defaultValue="NEW">
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="NEW">New</SelectItem>
                                    <SelectItem value="USED">Used</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div><Label>New Price ($)</Label><Input name="price" type="number" step="0.01" required /></div>
                    </div>
                    <div><Label>Quantity (Stock)</Label><Input name="quantity" type="number" defaultValue="4" required /></div>

                    <div className="space-y-2">
                        <Label>Images</Label>
                        <div className="flex flex-wrap gap-4 mb-2">
                            {previews.map((src, idx) => (
                                <div key={idx} className="relative w-24 h-24 border rounded overflow-hidden">
                                    <Image src={src} alt="Preview" fill className="object-cover" />
                                    <button type="button" onClick={() => removeFile(idx)} className="absolute top-0 right-0 bg-red-500 text-white p-1 rounded-bl">
                                        <X className="w-3 h-3" />
                                    </button>
                                </div>
                            ))}
                            <label className="w-24 h-24 border-2 border-dashed border-slate-300 rounded flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors">
                                <Upload className="w-6 h-6 text-slate-400" />
                                <span className="text-xs text-slate-500">Add Photo</span>
                                <input type="file" className="hidden" multiple accept="image/*" onChange={handleFileChange} />
                            </label>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button type="submit" disabled={loading} className="bg-orange-600 hover:bg-orange-700 text-white">
                            {loading ? "Replacing..." : "Replace & Archive Old"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export function UpdateStockButton({ id, currentQuantity }: { id: string; currentQuantity: number }) {
    const [open, setOpen] = useState(false);
    const [quantity, setQuantity] = useState(currentQuantity);
    const [loading, setLoading] = useState(false);

    const handleUpdate = async () => {
        setLoading(true);
        await updateTireStock(id, quantity);
        setLoading(false);
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 px-2 text-slate-500">
                    <Layers className="w-4 h-4 mr-2" />
                    Edit Stock
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-sm">
                <DialogHeader>
                    <DialogTitle>Update Stock</DialogTitle>
                </DialogHeader>
                <div className="py-4 space-y-4">
                    <div className="flex items-center gap-4">
                        <Label>New Quantity</Label>
                        <Input
                            type="number"
                            value={quantity}
                            onChange={(e) => setQuantity(parseInt(e.target.value))}
                            className="w-24"
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button onClick={handleUpdate} disabled={loading}>
                        {loading ? "Updating..." : "Save"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
