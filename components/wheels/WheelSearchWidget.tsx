"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export interface WheelSearchWidgetProps {
    className?: string;
    availableDiameters?: number[];
    availableWidths?: number[];
    availableBoltPatterns?: string[];
}


export function WheelSearchWidget({ className, availableDiameters, availableWidths, availableBoltPatterns }: WheelSearchWidgetProps) {
    const router = useRouter();

    // Dropdown states
    const [diameter, setDiameter] = useState("");
    const [width, setWidth] = useState("");
    const [boltPattern, setBoltPattern] = useState("");

    const handleSearch = () => {
        if (!diameter || !width) return;
        let url = `/wheels?diameter=${diameter}&width=${width}`;
        if (boltPattern) {
            url += `&boltPattern=${encodeURIComponent(boltPattern)}`;
        }
        router.push(url);
    };


    return (
        <Card className={`w-full max-w-xl shadow-xl border-slate-200 ${className}`}>
            <CardHeader className="bg-slate-900 text-white rounded-t-all py-4">
                <CardTitle className="flex items-center gap-2 text-xl">
                    <Search className="w-5 h-5 text-[var(--color-brand-red)]" />
                    Find Wheels
                </CardTitle>
            </CardHeader>
            <CardContent className="p-6 bg-white text-slate-900 rounded-b-xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="space-y-2">
                        <Label htmlFor="diameter">Diameter</Label>
                        <Select value={diameter} onValueChange={setDiameter}>
                            <SelectTrigger id="diameter">
                                <SelectValue placeholder="Diameter" />
                            </SelectTrigger>
                            <SelectContent>
                                {availableDiameters?.map(d => <SelectItem key={d} value={String(d)}>{d}"</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="width">Width</Label>
                        <Select value={width} onValueChange={setWidth}>
                            <SelectTrigger id="width">
                                <SelectValue placeholder="Width" />
                            </SelectTrigger>
                            <SelectContent>
                                {availableWidths?.map(w => <SelectItem key={w} value={String(w)}>{w}"</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="boltPattern">Bolt Pattern</Label>
                        <Select value={boltPattern} onValueChange={setBoltPattern}>
                            <SelectTrigger id="boltPattern">
                                <SelectValue placeholder="Bolt Pattern" />
                            </SelectTrigger>
                            <SelectContent>
                                {availableBoltPatterns?.map(bp => <SelectItem key={bp} value={bp}>{bp}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <Button
                    className="w-full bg-[var(--color-brand-red)] hover:bg-red-700 font-bold text-lg"
                    onClick={handleSearch}
                    disabled={!diameter || !width}
                >
                    Search Wheels
                </Button>
            </CardContent>
        </Card>
    );
}
