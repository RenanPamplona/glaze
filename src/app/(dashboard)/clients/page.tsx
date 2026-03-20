import { ClientList } from '@/components/clients/client-list'

export const metadata = { title: 'Clients — Glaze' }

export default function ClientsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-semibold text-foreground">Clients</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your bridal clients and their event details.
        </p>
      </div>
      <ClientList />
    </div>
  )
}
