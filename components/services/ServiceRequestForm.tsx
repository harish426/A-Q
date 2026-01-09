"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { submitServiceRequest } from "@/actions/submitServiceRequest";
import { CheckCircle } from "lucide-react";

export function ServiceRequestForm() {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.currentTarget);
        const result = await submitServiceRequest(formData);
        setLoading(false);
        if (result.success) {
            setSubmitted(true);
        } else {
            alert("Something went wrong. Please call us instead.");
        }
    };

    if (submitted) {
        return (
            <Card className="bg-green-50 border-green-200">
                <CardContent className="pt-6 text-center py-12">
                    <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-green-800 mb-2">Request Received!</h2>
                    <p className="text-green-700 max-w-xs mx-auto">
                        We have received your request. A mechanic will call you shortly to confirm your appointment.
                    </p>
                    <Button className="mt-6 bg-green-600 hover:bg-green-700" onClick={() => setSubmitted(false)}>
                        Send Another Request
                    </Button>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="shadow-lg border-slate-200">
            <CardHeader className="bg-slate-900 text-white rounded-t-xl">
                <CardTitle className="text-xl">Request an Appointment</CardTitle>
                <CardDescription className="text-slate-300">
                    Fill out the form below and we'll contact you to schedule.
                </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input id="name" name="name" placeholder="Your Name" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input id="phone" name="phone" placeholder="(314) ..." required />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="vehicle">Vehicle (Year Make Model)</Label>
                        <Input id="vehicle" name="vehicle" placeholder="e.g. 2015 Honda Accord" />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="serviceType">Service Needed</Label>
                        <Select name="serviceType" required>
                            <SelectTrigger>
                                <SelectValue placeholder="Select Service" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="alignment">Wheel Alignment</SelectItem>
                                <SelectItem value="brakes">Brakes</SelectItem>
                                <SelectItem value="suspension">Suspension & Steering</SelectItem>
                                <SelectItem value="tires">Tires / Wheels</SelectItem>
                                <SelectItem value="engine">Engine / Transmission</SelectItem>
                                <SelectItem value="other">Other / Diagnostics</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="issue">Description of Issue</Label>
                        <Textarea id="issue" name="issue" placeholder="Describe the problem (e.g., noise, pulling to left, check engine light)..." />
                    </div>

                    <Button type="submit" className="w-full bg-[var(--color-brand-red)] hover:bg-red-700 font-bold text-lg" disabled={loading}>
                        {loading ? "Submitting..." : "Submit Request"}
                    </Button>

                    <p className="text-xs text-center text-slate-500 mt-2">
                        or call us directly at <a href="tel:3143513377" className="underline hover:text-red-600">(314) 351-3377</a>
                    </p>
                </form>
            </CardContent>
        </Card>
    );
}
