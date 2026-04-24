import { formatCurrency, formatDate } from "@/lib/utils";

export interface InvoiceTemplateProps {
  business: {
    name: string | null;
    email: string | null;
    address: string | null;
    phone: string | null;
    taxId: string | null;
  };
  client: {
    name: string;
    email: string | null;
    company: string | null;
    address: string | null;
  } | null;
  invoice: {
    number: string;
    issueDate: Date | string;
    dueDate: Date | string;
    status: string;
    currency: string;
    taxRate: number;
    discount: number;
    notes: string | null;
    terms: string | null;
    subtotal: number;
    taxAmount: number;
    total: number;
    items: {
      description: string;
      quantity: number;
      rate: number;
      amount: number;
    }[];
  };
  showFooterBrand?: boolean;
}

export function InvoiceTemplate({
  business,
  client,
  invoice,
  showFooterBrand = false,
}: InvoiceTemplateProps) {
  const currency = invoice.currency;
  return (
    <div
      id="invoice-render"
      className="invoice-print bg-white text-ink-900 font-sans p-12 rounded-2xl"
      style={{ minHeight: "1056px", width: "816px", margin: "0 auto" }}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-ink-500">
            Invoice
          </div>
          <div
            className="font-display text-5xl text-ink-900 mt-1 leading-none"
            style={{ letterSpacing: "-0.02em" }}
          >
            {invoice.number}
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs uppercase tracking-wider text-ink-400">
            Total due
          </div>
          <div
            className="font-display text-4xl text-ink-900 mt-1 leading-none"
            style={{ letterSpacing: "-0.02em" }}
          >
            {formatCurrency(invoice.total, currency)}
          </div>
          <div className="mt-2 inline-flex items-center rounded-full bg-ink-100 px-2.5 py-0.5 text-[11px] font-medium capitalize text-ink-700">
            {invoice.status}
          </div>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-3 gap-8 text-sm">
        <div>
          <div className="text-[10px] uppercase tracking-wider text-ink-400">
            From
          </div>
          <div className="mt-2 font-medium text-ink-900">
            {business.name || "Your Business"}
          </div>
          {business.email && (
            <div className="text-ink-600">{business.email}</div>
          )}
          {business.address && (
            <div className="text-ink-600 whitespace-pre-line">
              {business.address}
            </div>
          )}
          {business.phone && <div className="text-ink-600">{business.phone}</div>}
          {business.taxId && (
            <div className="text-ink-500 text-xs mt-1">
              Tax ID: {business.taxId}
            </div>
          )}
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-ink-400">
            Billed to
          </div>
          {client ? (
            <>
              <div className="mt-2 font-medium text-ink-900">{client.name}</div>
              {client.company && (
                <div className="text-ink-600">{client.company}</div>
              )}
              {client.email && <div className="text-ink-600">{client.email}</div>}
              {client.address && (
                <div className="text-ink-600 whitespace-pre-line">
                  {client.address}
                </div>
              )}
            </>
          ) : (
            <div className="mt-2 text-ink-400 italic">No client selected</div>
          )}
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-ink-400">
            Dates
          </div>
          <div className="mt-2 grid grid-cols-2 gap-y-1 text-ink-700">
            <div className="text-ink-500">Issued</div>
            <div className="text-right">{formatDate(invoice.issueDate)}</div>
            <div className="text-ink-500">Due</div>
            <div className="text-right text-ink-900 font-medium">
              {formatDate(invoice.dueDate)}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-ink-500 text-[10px] uppercase tracking-wider border-b border-ink-900/10">
              <th className="text-left pb-3 font-medium">Description</th>
              <th className="text-right pb-3 font-medium w-20">Qty</th>
              <th className="text-right pb-3 font-medium w-28">Rate</th>
              <th className="text-right pb-3 font-medium w-32">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-900/5">
            {invoice.items.map((item, i) => (
              <tr key={i}>
                <td className="py-4 text-ink-800 pr-4">{item.description}</td>
                <td className="py-4 text-right text-ink-600">{item.quantity}</td>
                <td className="py-4 text-right text-ink-600">
                  {formatCurrency(item.rate, currency)}
                </td>
                <td className="py-4 text-right text-ink-900 font-medium">
                  {formatCurrency(item.amount, currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 flex justify-end">
        <div className="w-80 space-y-2.5 text-sm">
          <div className="flex justify-between text-ink-600">
            <span>Subtotal</span>
            <span>{formatCurrency(invoice.subtotal, currency)}</span>
          </div>
          {invoice.discount > 0 && (
            <div className="flex justify-between text-ink-600">
              <span>Discount</span>
              <span>−{formatCurrency(invoice.discount, currency)}</span>
            </div>
          )}
          {invoice.taxRate > 0 && (
            <div className="flex justify-between text-ink-600">
              <span>Tax ({invoice.taxRate}%)</span>
              <span>{formatCurrency(invoice.taxAmount, currency)}</span>
            </div>
          )}
          <div className="pt-3 mt-2 border-t border-ink-900/10 flex items-baseline justify-between">
            <span className="text-ink-900 font-medium">Total</span>
            <span className="font-display text-3xl text-ink-900">
              {formatCurrency(invoice.total, currency)}
            </span>
          </div>
        </div>
      </div>

      {(invoice.notes || invoice.terms) && (
        <div className="mt-14 grid grid-cols-2 gap-10 text-sm">
          {invoice.notes && (
            <div>
              <div className="text-[10px] uppercase tracking-wider text-ink-400">
                Notes
              </div>
              <p className="mt-2 text-ink-700 whitespace-pre-line leading-relaxed">
                {invoice.notes}
              </p>
            </div>
          )}
          {invoice.terms && (
            <div>
              <div className="text-[10px] uppercase tracking-wider text-ink-400">
                Terms
              </div>
              <p className="mt-2 text-ink-700 whitespace-pre-line leading-relaxed">
                {invoice.terms}
              </p>
            </div>
          )}
        </div>
      )}

      <div className="mt-20 pt-6 border-t border-ink-900/10 flex items-center justify-between text-xs text-ink-500">
        <span>Thank you for your business.</span>
        {showFooterBrand && <span>Made with InvoiceFlow</span>}
      </div>
    </div>
  );
}
