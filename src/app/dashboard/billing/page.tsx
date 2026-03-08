export default function BillingPage() {
    const invoices = [
        { id: "INV-2023-001", date: "Oct 1, 2023", amount: "$29.00", status: "Paid" },
        { id: "INV-2023-002", date: "Nov 1, 2023", amount: "$29.00", status: "Paid" },
        { id: "INV-2023-003", date: "Dec 1, 2023", amount: "$29.00", status: "Paid" },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white tracking-tight">Billing History</h1>
                <p className="mt-2 text-gray-400">View and download your previous invoices.</p>
            </div>

            <div className="border border-white/10 bg-white/5 rounded-2xl overflow-hidden backdrop-blur-sm">
                <table className="min-w-full divide-y divide-white/10">
                    <thead className="bg-white/[0.02]">
                        <tr>
                            <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Invoice</th>
                            <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Date</th>
                            <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Amount</th>
                            <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                            <th scope="col" className="px-6 py-4 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 bg-transparent">
                        {invoices.map((invoice, idx) => (
                            <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{invoice.id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{invoice.date}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{invoice.amount}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-400/10 text-green-400">
                                        {invoice.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button className="text-indigo-400 hover:text-indigo-300">Download PDF</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {invoices.length === 0 && (
                <div className="py-12 text-center text-gray-400 bg-white/5 rounded-2xl border border-white/10">
                    No billing history found.
                </div>
            )}
        </div>
    );
}
