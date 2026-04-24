import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/dashboard/page-header";
import { ClientsList } from "@/components/clients/clients-list";
import { ClientDialog } from "@/components/clients/client-dialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default async function ClientsPage() {
  const user = await requireUser();
  const clients = await prisma.client.findMany({
    where: { userId: user.id },
    orderBy: { name: "asc" },
    include: { _count: { select: { invoices: true } } },
  });

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      <PageHeader
        title="Clients"
        description="Keep your client roster in one place. Pre-fill invoices in a click."
        actions={
          <ClientDialog
            trigger={
              <Button variant="brand">
                <Plus />
                Add client
              </Button>
            }
          />
        }
      />
      <div className="mt-8">
        <ClientsList clients={clients} />
      </div>
    </div>
  );
}
