import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ServiceInquiries } from "@/components/admin/services/ServiceInquiries";
import { ServiceCatalog } from "@/components/admin/services/ServiceCatalog";
import { prisma } from "@/lib/prisma";
import { getTodayServiceRequests } from "@/actions/admin/inquiryActions";

export default async function ServicesPage() {
    const services = await prisma.serviceOffer.findMany({
        orderBy: { createdAt: "desc" }
    });

    const offers = await prisma.offer.findMany({
        where: { type: "DISCOUNT" }, // Example filter, or just fetch all
        select: { id: true, offerName: true }
    });

    const requestsResult = await getTodayServiceRequests();
    const requests = requestsResult.data || [];

    return (
        <div className="p-8 max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold font-heading mb-2">Services Management</h1>
            <p className="text-slate-500 mb-8">Manage incoming service requests and your service offerings.</p>

            <Tabs defaultValue="inquiries" className="w-full">
                <TabsList className="grid w-full grid-cols-2 max-w-[400px] mb-8">
                    <TabsTrigger value="inquiries">Inquiries</TabsTrigger>
                    <TabsTrigger value="catalog">Service Catalog</TabsTrigger>
                </TabsList>

                <TabsContent value="inquiries">
                    <ServiceInquiries requests={requests} />
                </TabsContent>

                <TabsContent value="catalog">
                    <ServiceCatalog initialServices={services} availableOffers={offers} />
                </TabsContent>
            </Tabs>
        </div>
    );
}
