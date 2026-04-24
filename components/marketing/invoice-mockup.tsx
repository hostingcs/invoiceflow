export function InvoiceMockup() {
  return (
    <div className="relative">
      <div className="absolute -inset-8 bg-gradient-to-b from-brand-200/50 via-brand-100/30 to-transparent blur-3xl rounded-full" />
      <div className="relative rounded-[28px] border border-ink-200 bg-white shadow-[0_30px_80px_-20px_oklch(0.22_0.008_270/0.25),0_1px_0_oklch(1_0_0/0.8)_inset] overflow-hidden">
        <div className="flex items-center gap-1.5 px-4 py-3 border-b border-ink-100 bg-ink-50/60">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <div className="flex-1 text-center text-[11px] text-ink-400 font-mono">
            invoiceflow.app/invoices/INV-2026-0042
          </div>
        </div>

        <div className="p-8 sm:p-10">
          <div className="flex items-start justify-between mb-10">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-500">
                Invoice
              </div>
              <div className="font-display text-4xl tracking-tight text-ink-900 mt-1">
                INV-2026-0042
              </div>
            </div>
            <div className="flex h-10 items-center rounded-full bg-emerald-50 px-3.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-100">
              <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Paid
            </div>
          </div>

          <div className="grid grid-cols-3 gap-8 mb-10 text-sm">
            <div>
              <div className="text-ink-400 text-xs uppercase tracking-wider">
                From
              </div>
              <div className="mt-2 font-medium text-ink-900">Studio Mira</div>
              <div className="text-ink-500">hello@studiomira.co</div>
              <div className="text-ink-500">Lisbon, Portugal</div>
            </div>
            <div>
              <div className="text-ink-400 text-xs uppercase tracking-wider">
                Billed to
              </div>
              <div className="mt-2 font-medium text-ink-900">
                Northwind & Co.
              </div>
              <div className="text-ink-500">accounts@northwind.io</div>
              <div className="text-ink-500">Berlin, Germany</div>
            </div>
            <div>
              <div className="text-ink-400 text-xs uppercase tracking-wider">
                Due
              </div>
              <div className="mt-2 font-medium text-ink-900">Apr 30, 2026</div>
              <div className="text-ink-500">Net 14 terms</div>
            </div>
          </div>

          <div className="rounded-2xl border border-ink-100 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-ink-50/60 text-ink-500 text-xs uppercase tracking-wider">
                  <th className="text-left px-5 py-3 font-medium">
                    Description
                  </th>
                  <th className="text-right px-5 py-3 font-medium">Qty</th>
                  <th className="text-right px-5 py-3 font-medium">Rate</th>
                  <th className="text-right px-5 py-3 font-medium">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                <tr>
                  <td className="px-5 py-3.5 text-ink-800">
                    Brand identity system
                  </td>
                  <td className="px-5 py-3.5 text-right text-ink-700">1</td>
                  <td className="px-5 py-3.5 text-right text-ink-700">
                    $4,800.00
                  </td>
                  <td className="px-5 py-3.5 text-right text-ink-900 font-medium">
                    $4,800.00
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 text-ink-800">
                    Logo refinement rounds
                  </td>
                  <td className="px-5 py-3.5 text-right text-ink-700">3</td>
                  <td className="px-5 py-3.5 text-right text-ink-700">
                    $320.00
                  </td>
                  <td className="px-5 py-3.5 text-right text-ink-900 font-medium">
                    $960.00
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 text-ink-800">
                    Stationery print files
                  </td>
                  <td className="px-5 py-3.5 text-right text-ink-700">1</td>
                  <td className="px-5 py-3.5 text-right text-ink-700">
                    $640.00
                  </td>
                  <td className="px-5 py-3.5 text-right text-ink-900 font-medium">
                    $640.00
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex justify-end">
            <div className="w-72 space-y-2 text-sm">
              <div className="flex justify-between text-ink-600">
                <span>Subtotal</span>
                <span>$6,400.00</span>
              </div>
              <div className="flex justify-between text-ink-600">
                <span>Tax (6%)</span>
                <span>$384.00</span>
              </div>
              <div className="pt-3 mt-2 border-t border-ink-100 flex justify-between items-baseline">
                <span className="text-ink-900 font-medium">Total due</span>
                <span className="font-display text-3xl text-ink-900">
                  $6,784.00
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-8 -right-6 hidden md:block rotate-[-4deg]">
        <div className="animate-float rounded-2xl bg-white border border-ink-200 shadow-[0_20px_40px_-12px_oklch(0_0_0/0.15)] p-4 pr-5">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-100 flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <path
                  d="M5 10.5l3 3 7-7"
                  stroke="oklch(0.55 0.14 150)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="text-sm">
              <div className="font-medium text-ink-900">Payment received</div>
              <div className="text-ink-500 text-xs">
                $6,784.00 from Northwind &amp; Co.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
