"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { Pencil, Trash2 } from "lucide-react";

interface TimeSlot {
    time: string; // "09:00"
    status: 'AVAILABLE' | 'BLOCKED_ADMIN' | 'BLOCKED_CUSTOMER';
    customerName?: string;
    customerPhone?: string;
}

export function DailyScheduler() {
    // Settings State
    const [openTime, setOpenTime] = useState("09:00");
    const [closeTime, setCloseTime] = useState("17:00");

    // Mock Data State
    const [slots, setSlots] = useState<Record<string, TimeSlot>>({
        "09:30": { time: "09:30", status: 'BLOCKED_CUSTOMER', customerName: "Alice Johnson", customerPhone: "314-555-1234" },
        "11:00": { time: "11:00", status: 'BLOCKED_ADMIN', customerName: "Lunch Break", customerPhone: "" },
        "14:00": { time: "14:00", status: 'BLOCKED_CUSTOMER', customerName: "Bob Smith", customerPhone: "314-555-5678" }
    });

    // Dialog State
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedSlotTime, setSelectedSlotTime] = useState<string | null>(null);

    const generateTimeSlots = () => {
        const times: string[] = [];
        const [startH, startM] = openTime.split(':').map(Number);
        const [endH, endM] = closeTime.split(':').map(Number);

        let currentH = startH;
        let currentM = startM;

        while (currentH < endH || (currentH === endH && currentM < endM)) {
            const timeString = `${currentH.toString().padStart(2, '0')}:${currentM.toString().padStart(2, '0')}`;
            times.push(timeString);

            currentM += 30;
            if (currentM >= 60) {
                currentH += 1;
                currentM = 0;
            }
        }
        return times;
    };

    const timeSlots = generateTimeSlots();

    const handleSlotClick = (time: string, e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        setSelectedSlotTime(time);
        setIsDialogOpen(true);
    };

    const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!selectedSlotTime) return;

        const formData = new FormData(e.currentTarget);
        const status = formData.get("status") as TimeSlot['status'];
        const customerName = formData.get("customerName") as string;
        const customerPhone = formData.get("customerPhone") as string;

        setSlots(prev => ({
            ...prev,
            [selectedSlotTime]: {
                time: selectedSlotTime,
                status,
                customerName: status === 'AVAILABLE' ? undefined : customerName,
                customerPhone: status === 'AVAILABLE' ? undefined : customerPhone
            }
        }));
        setIsDialogOpen(false);
    };

    const handleDelete = () => {
        if (!selectedSlotTime) return;
        // Reset to available (delete block)
        setSlots(prev => {
            const newSlots = { ...prev };
            delete newSlots[selectedSlotTime];
            return newSlots;
        });
        setIsDialogOpen(false);
    };

    // Get current slot data for dialog
    const currentSlot = selectedSlotTime ? (slots[selectedSlotTime] || { time: selectedSlotTime, status: 'AVAILABLE' }) : null;

    return (
        <div className="space-y-8">
            {/* Settings */}
            <Card>
                <CardHeader>
                    <CardTitle>Shop Hours</CardTitle>
                </CardHeader>
                <CardContent className="flex items-end gap-4">
                    <div className="space-y-2">
                        <Label>Open Time</Label>
                        <Input type="time" value={openTime} onChange={(e) => setOpenTime(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label>Close Time</Label>
                        <Input type="time" value={closeTime} onChange={(e) => setCloseTime(e.target.value)} />
                    </div>
                    <Button className="mb-0.5">Update Hours</Button>
                </CardContent>
            </Card>

            {/* Scheduler Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {timeSlots.map((time) => {
                    const slot = slots[time] || { time, status: 'AVAILABLE' };

                    let bgClass = "bg-green-100 hover:bg-green-200 border-green-200 text-green-800"; // Available (Green)
                    if (slot.status === 'BLOCKED_ADMIN') {
                        bgClass = "bg-red-100 hover:bg-red-200 border-red-200 text-red-800"; // Admin Block (Red)
                    } else if (slot.status === 'BLOCKED_CUSTOMER') {
                        bgClass = "bg-orange-100 hover:bg-orange-200 border-orange-200 text-orange-800"; // Customer (Orange)
                    }

                    return (
                        <HoverCard key={time}>
                            <HoverCardTrigger asChild>
                                <button
                                    onClick={() => handleSlotClick(time)}
                                    className={cn(
                                        "flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all h-24 relative",
                                        bgClass
                                    )}
                                >
                                    <span className="text-xl font-bold">{time}</span>
                                    <span className="text-xs font-semibold uppercase mt-1">
                                        {slot.status === 'AVAILABLE' ? "Open" :
                                            slot.status === 'BLOCKED_ADMIN' ? "Blocked" : "Booked"}
                                    </span>
                                </button>
                            </HoverCardTrigger>

                            {/* Hover Details for Blocked/Booked Slots */}
                            {slot.status !== 'AVAILABLE' && (
                                <HoverCardContent className="w-64 z-50">
                                    <div className="space-y-3">
                                        <h4 className="text-sm font-semibold border-b pb-2">Appointment Details</h4>
                                        <div className="text-sm space-y-2">
                                            <div className="flex justify-between">
                                                <span className="text-slate-500">Name:</span>
                                                <span className="font-medium">{slot.customerName || "N/A"}</span>
                                            </div>
                                            {slot.customerPhone && (
                                                <div className="flex justify-between">
                                                    <span className="text-slate-500">Phone:</span>
                                                    <span>{slot.customerPhone}</span>
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex gap-2 pt-2">
                                            <Button size="sm" variant="outline" className="w-full h-8" onClick={(e) => handleSlotClick(time, e)}>
                                                <Pencil className="w-3 h-3 mr-2" /> Edit
                                            </Button>
                                            <Button size="sm" variant="outline" className="w-full h-8 text-red-600 hover:text-red-700 hover:bg-red-50" onClick={(e) => {
                                                e.stopPropagation();
                                                setSelectedSlotTime(time);
                                                // Directly call delete logic or open confirm? 
                                                // For now, let's open the dialog but set it up for delete
                                                handleSlotClick(time, e);
                                            }}>
                                                <Trash2 className="w-3 h-3 mr-2" /> Delete
                                            </Button>
                                        </div>
                                    </div>
                                </HoverCardContent>
                            )}
                        </HoverCard>
                    );
                })}
            </div>

            {/* Edit/Create Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Manage Slot: {selectedSlotTime}</DialogTitle>
                    </DialogHeader>
                    {currentSlot && (
                        <form onSubmit={handleSave} className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label>Status</Label>
                                <Select name="status" defaultValue={currentSlot.status}>
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="AVAILABLE">Available (Green)</SelectItem>
                                        <SelectItem value="BLOCKED_ADMIN">Blocked by Admin (Red)</SelectItem>
                                        <SelectItem value="BLOCKED_CUSTOMER">Customer Appointment (Orange)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label>Customer / Block Name</Label>
                                <Input name="customerName" defaultValue={currentSlot.customerName} placeholder="e.g. John Doe or 'Closed'" />
                            </div>

                            <div className="space-y-2">
                                <Label>Phone Number</Label>
                                <Input name="customerPhone" defaultValue={currentSlot.customerPhone} placeholder="Optional" />
                            </div>

                            <DialogFooter className="gap-2 sm:gap-0">
                                {currentSlot.status !== 'AVAILABLE' && (
                                    <Button type="button" variant="destructive" onClick={handleDelete} className="mr-auto">
                                        Delete Block/Appt
                                    </Button>
                                )}
                                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                                <Button type="submit">Save Changes</Button>
                            </DialogFooter>
                        </form>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
