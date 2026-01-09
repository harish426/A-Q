import { Badge } from "@/components/ui/badge";
import { Phone, Car, Wrench, MessageSquare, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { DeleteInquiryButton } from "../DeleteInquiryButton";
import { ServiceRequest } from "@prisma/client";

interface ServiceInquiriesProps {
    requests: ServiceRequest[];
}

export function ServiceInquiries({ requests }: ServiceInquiriesProps) {
    if (!requests || requests.length === 0) {
        return (
            <div className="p-12 text-center bg-white rounded-xl border border-dashed border-slate-300">
                <h3 className="text-lg font-medium text-slate-900">No Inquiries Today</h3>
                <p className="text-slate-500">Wait for new customers to reach out!</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {requests.map((req) => (
                <Card key={req.id} className="overflow-hidden border-l-4 border-l-blue-500 shadow-sm">
                    <CardContent className="p-6 flex flex-col md:flex-row justify-between gap-4">
                        <div className="space-y-2 flex-1">
                            <div className="flex items-center justify-between md:justify-start gap-4">
                                <Badge variant={req.status === 'NEW' ? 'default' : 'secondary'} className="uppercase">
                                    {req.status}
                                </Badge>
                                <span className="text-xs text-slate-400 flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {new Date(req.createdAt).toLocaleTimeString()}
                                </span>
                            </div>

                            <div>
                                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                                    {req.vehicleInfo || "Unknown Vehicle"}
                                    <span className="text-slate-300">|</span>
                                    <span className="text-blue-600">{req.serviceType}</span>
                                </h3>
                                <div className="text-slate-600 flex items-center gap-3 text-sm mt-1">
                                    <span className="font-medium text-slate-900">{req.contactName}</span>
                                    <span>•</span>
                                    <a href={`tel:${req.phone}`} className="flex items-center gap-1 hover:text-blue-600 underline">
                                        <Phone className="w-3 h-3" /> {req.phone}
                                    </a>
                                </div>
                            </div>

                            {req.issue && (
                                <div className="bg-slate-50 p-3 rounded-md text-sm text-slate-700 italic border border-slate-100 mt-2">
                                    <MessageSquare className="w-3 h-3 inline mr-2 text-slate-400" />
                                    "{req.issue}"
                                </div>
                            )}
                        </div>

                        <div className="flex flex-row md:flex-col gap-2 justify-center shrink-0 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-4 mt-2 md:mt-0">
                            <DeleteInquiryButton id={req.id} />
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
