"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, RefreshCw, Layers, X, Upload } from "lucide-react";
import { createWheelListing, replaceWheelListing, updateWheelStock } from "@/actions/admin/wheelActions";
import Image from "next/image";

export function CreateWheelButton() {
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
            URL.revokeObjectURL(prev[index]);
            return prev.filter((_, i) => i !== index);
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.currentTarget);

        formData.delete("images");
        selectedFiles.forEach(file => {
            formData.append("images", file);
        });

        await createWheelListing(formData);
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
                    <DialogTitle>Add New Wheel Listing</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 py-4">
                    <div className="grid grid-cols-3 gap-4">
                        <div><Label>Diameter</Label><Input name="diameter" type="number" defaultValue="18" required /></div>
                        <div><Label>Width</Label><Input name="width" type="number" step="0.5" defaultValue="8.5" required /></div>
                        <div><Label>Bolt Pattern</Label><Input name="boltPattern" placeholder="5x114.3" required /></div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div><Label>Brand</Label><Input name="brand" placeholder="Enkei" required /></div>
                        <div><Label>Model</Label><Input name="model" placeholder="RPF1" required /></div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div><Label>Finish</Label><Input name="finish" placeholder="Silver / Black" required /></div>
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
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div><Label>Price (Set of 4)</Label><Input name="price" type="number" step="0.01" required /></div>
                        <div><Label>Quantity (Sets)</Label><Input name="quantity" type="number" defaultValue="4" required /></div>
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

export function ReplaceWheelButton({
    oldId,
    diameter,
    width,
    boltPattern
}: {
    oldId: string;
    diameter: number;
    width: number;
    boltPattern: string
}) {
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
        formData.append("diameter", diameter.toString());
        formData.append("width", width.toString());
        formData.append("boltPattern", boltPattern);

        formData.delete("images");
        selectedFiles.forEach(file => {
            formData.append("images", file);
        });

        await replaceWheelListing(oldId, formData);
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
                    <DialogTitle>Replace {diameter}x{width} {boltPattern} Listing</DialogTitle>
                </DialogHeader>
                <p className="text-sm text-slate-500">
                    This will ARCHIVE the current active listing and create a NEW active listing for this spec.
                </p>
                <form onSubmit={handleSubmit} className="space-y-4 py-4">
                    <div className="grid grid-cols-3 gap-4 bg-slate-100 p-2 rounded text-center text-slate-600 text-sm font-bold">
                        <div>Diameter: {diameter}</div>
                        <div>Width: {width}</div>
                        <div>Bolt Pattern: {boltPattern}</div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div><Label>New Brand</Label><Input name="brand" placeholder="Brand" required /></div>
                        <div><Label>New Model</Label><Input name="model" placeholder="Model" required /></div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div><Label>Finish</Label><Input name="finish" placeholder="Finish" required /></div>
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
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div><Label>New Price (Set)</Label><Input name="price" type="number" step="0.01" required /></div>
                        <div><Label>Quantity (Sets)</Label><Input name="quantity" type="number" defaultValue="4" required /></div>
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
                        <Button type="submit" disabled={loading} className="bg-orange-600 hover:bg-orange-700 text-white">
                            {loading ? "Replacing..." : "Replace & Archive Old"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export function UpdateWheelStockButton({ id, currentQuantity }: { id: string; currentQuantity: number }) {
    const [open, setOpen] = useState(false);
    const [quantity, setQuantity] = useState(currentQuantity);
    const [loading, setLoading] = useState(false);

    const handleUpdate = async () => {
        setLoading(true);
        await updateWheelStock(id, quantity);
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
