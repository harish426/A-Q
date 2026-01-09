import { getTodayServiceRequests } from "@/actions/admin/inquiryActions";
import { DeleteInquiryButton } from "@/components/admin/DeleteInquiryButton";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Phone, Car, Wrench, MessageSquare } from "lucide-react";

export const dynamic = 'force-dynamic';

export default async function InquiriesPage() {
    const { data: requests } = await getTodayServiceRequests();

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Today's Inquiries</h1>
                    <p className="text-slate-500">
                        Requests received today ({new Date().toLocaleDateString()}).
                    </p>
                </div>
            </div>

            {!requests || requests.length === 0 ? (
                <div className="p-12 text-center bg-white rounded-xl border border-dashed border-slate-300">
                    <h3 className="text-lg font-medium text-slate-900">No Inquiries Today</h3>
                    <p className="text-slate-500">Wait for new customers to reach out!</p>
                </div>
            ) : (
                <div className="grid gap-4">
                    {requests.map((req) => (
                        <Card key={req.id} className="overflow-hidden">
                            <CardContent className="p-0">
                                <div className="flex flex-col md:flex-row">
                                    {/* Left Status Bar */}
                                    <div className="w-full md:w-2 bg-blue-500"></div>

                                    <div className="flex-1 p-6">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="text-xl font-bold text-slate-900">{req.contactName}</h3>
                                                <div className="flex items-center gap-2 text-slate-500 mt-1">
                                                    <Phone className="w-4 h-4" />
                                                    <a href={`tel:${req.phone}`} className="hover:text-blue-600 underline">{req.phone}</a>
                                                </div>
                                            </div>
                                            <Badge variant={req.status === 'NEW' ? 'default' : 'secondary'} className="uppercase">
                                                {req.status}
                                            </Badge>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                                            <div className="bg-slate-50 p-3 rounded-lg">
                                                <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1">
                                                    <Car className="w-4 h-4" /> Vehicle
                                                </div>
                                                <p className="text-slate-900">{req.vehicleInfo || "N/A"}</p>
                                            </div>
                                            <div className="bg-slate-50 p-3 rounded-lg">
                                                <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1">
                                                    <Wrench className="w-4 h-4" /> Service Type
                                                </div>
                                                <p className="text-slate-900 capitalize">{req.serviceType}</p>
                                            </div>
                                        </div>

                                        {req.issue && (
                                            <div className="mb-4">
                                                <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1">
                                                    <MessageSquare className="w-4 h-4" /> Issue Description
                                                </div>
                                                <p className="text-slate-700 bg-yellow-50 p-3 rounded border border-yellow-100 italic">
                                                    "{req.issue}"
                                                </p>
                                            </div>
                                        )}

                                        <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                                            <span className="text-xs text-slate-400 flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                Received: {new Date(req.createdAt).toLocaleTimeString()}
                                            </span>
                                            <DeleteInquiryButton id={req.id} />
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
