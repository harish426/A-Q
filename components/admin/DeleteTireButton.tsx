"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { deleteTireListing } from "@/actions/admin/tireActions";
import { useRouter } from "next/navigation";

export function DeleteTireButton({ id }: { id: string }) {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function handleDelete() {
        if (!confirm("Are you sure you want to delete this listing? This cannot be undone.")) return;

        setLoading(true);
        const res = await deleteTireListing(id);

        if (res.success) {
            router.refresh();
        } else {
            alert("Failed to delete listing");
            setLoading(false);
        }
    }

    return (
        <Button
            variant="destructive"
            size="icon"
            onClick={handleDelete}
            disabled={loading}
            title="Delete Listing"
        >
            <Trash2 className="w-4 h-4" />
        </Button>
    );
}
