"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export interface TireSearchWidgetProps {
    className?: string;
    availableWidths?: number[];
    availableAspects?: number[];
    availableDiameters?: number[];
}

export function TireSearchWidget({
    className,
    availableWidths = [],
    availableAspects = [],
    availableDiameters = []
}: TireSearchWidgetProps) {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState("dropdown");

    // Dropdown states
    const [width, setWidth] = useState("");
    const [aspect, setAspect] = useState("");
    const [diameter, setDiameter] = useState("");

    // Text input state
    const [sizeString, setSizeString] = useState("");

    // Handlers
    const handleDropdownSearch = () => {
        if (!width || !aspect || !diameter) return;
        router.push(`/tires?width=${width}&aspect=${aspect}&diameter=${diameter}`);
    };

    const handleTextSearch = () => {
        if (!sizeString) return;
        const clean = sizeString.toUpperCase().replace("R", "").replace("Z", "");
        const parts = clean.split(/[^0-9]/).filter(p => p.length > 0);

        if (parts.length >= 3) {
            router.push(`/tires?width=${parts[0]}&aspect=${parts[1]}&diameter=${parts[2]}`);
        } else {
            alert("Please enter a valid size (e.g., 225/65R17)");
        }
    };

    return (
        <Card className={`w-full max-w-lg shadow-xl border-slate-200 ${className}`}>
            <CardHeader className="bg-slate-900 text-white rounded-t-xl py-4">
                <CardTitle className="flex items-center gap-2 text-xl">
                    <Search className="w-5 h-5 text-[var(--color-brand-red)]" />
                    Find Tires
                </CardTitle>
            </CardHeader>
            <CardContent className="p-6 bg-white text-slate-900 rounded-b-xl">
                <Tabs defaultValue="dropdown" onValueChange={setActiveTab} className="w-full">
                    <TabsList className="grid w-full grid-cols-2 mb-6">
                        <TabsTrigger value="dropdown">Select Size</TabsTrigger>
                        <TabsTrigger value="text">Enter Size</TabsTrigger>
                    </TabsList>

                    <TabsContent value="dropdown" className="space-y-4">
                        <div className="grid grid-cols-3 gap-2">
                            <div className="space-y-2">
                                <Label htmlFor="width">Width</Label>
                                <Select value={width} onValueChange={setWidth}>
                                    <SelectTrigger id="width">
                                        <SelectValue placeholder="Width" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {availableWidths.length > 0 ? (
                                            availableWidths.map(w => <SelectItem key={w} value={w.toString()}>{w}</SelectItem>)
                                        ) : (
                                            <SelectItem value="none" disabled>No sizes</SelectItem>
                                        )}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="aspect">Aspect</Label>
                                <Select value={aspect} onValueChange={setAspect}>
                                    <SelectTrigger id="aspect">
                                        <SelectValue placeholder="Ratio" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {availableAspects.length > 0 ? (
                                            availableAspects.map(a => <SelectItem key={a} value={a.toString()}>{a}</SelectItem>)
                                        ) : (
                                            <SelectItem value="none" disabled>No sizes</SelectItem>
                                        )}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="diameter">Rim</Label>
                                <Select value={diameter} onValueChange={setDiameter}>
                                    <SelectTrigger id="diameter">
                                        <SelectValue placeholder="Diam" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {availableDiameters.length > 0 ? (
                                            availableDiameters.map(d => <SelectItem key={d} value={d.toString()}>{d}</SelectItem>)
                                        ) : (
                                            <SelectItem value="none" disabled>No sizes</SelectItem>
                                        )}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="bg-slate-50 p-3 rounded-md flex gap-2 text-xs text-slate-500 items-start">
                            <Info className="w-4 h-4 mt-0.5 shrink-0" />
                            <p>Check your tire sidewall (e.g., 225/65R17).</p>
                        </div>

                        <Button
                            className="w-full bg-[var(--color-brand-red)] hover:bg-red-700 font-bold text-lg"
                            onClick={handleDropdownSearch}
                            disabled={!width || !aspect || !diameter}
                        >
                            Check Prices
                        </Button>
                    </TabsContent>

                    <TabsContent value="text" className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="sizeString">Tire Size</Label>
                            <Input
                                id="sizeString"
                                placeholder="e.g. 225/65R17"
                                value={sizeString}
                                onChange={(e) => setSizeString(e.target.value)}
                                className="text-lg uppercase"
                            />
                        </div>
                        <Button
                            className="w-full bg-[var(--color-brand-red)] hover:bg-red-700 font-bold text-lg"
                            onClick={handleTextSearch}
                            disabled={!sizeString}
                        >
                            Search
                        </Button>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}
