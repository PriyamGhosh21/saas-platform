import Link from "next/link";

export default function SubscriptionPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white tracking-tight">Subscription</h1>
                <p className="mt-2 text-gray-400">Manage your current plan and billing cycle.</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                    <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" /></svg>
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h2 className="text-2xl font-bold text-white">Starter Plan</h2>
                            <span className="text-xs font-semibold text-green-400 bg-green-400/10 px-2 py-1 rounded-full uppercase tracking-wider">Active</span>
                        </div>
                        <p className="text-gray-400 max-w-lg">You are currently on the free Starter plan. Upgrade to unlock unlimited deployments and premium support.</p>
                    </div>

                    <div className="flex-shrink-0">
                        <div className="text-3xl font-extrabold text-white mb-2">$0 <span className="text-base font-normal text-gray-400">/ month</span></div>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/10 flex flex-wrap gap-4 relative z-10">
                    <Link href="/#pricing" className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 px-6 rounded-lg transition-colors">
                        Upgrade Plan
                    </Link>
                    <button className="bg-transparent hover:bg-white/5 border border-white/20 text-white font-medium py-2.5 px-6 rounded-lg transition-colors">
                        Cancel Subscription
                    </button>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                    <h3 className="text-lg font-medium text-white mb-4">Plan Features</h3>
                    <ul className="space-y-3 text-sm text-gray-400">
                        <li className="flex items-center gap-2"><svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> Access to Dashboard</li>
                        <li className="flex items-center gap-2"><svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> 0 / 5 Deployments</li>
                        <li className="flex items-center gap-2"><svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> Community Support</li>
                    </ul>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                    <h3 className="text-lg font-medium text-white mb-4">Payment Method</h3>
                    <div className="flex items-center gap-4 p-4 border border-white/10 rounded-xl bg-white/[0.02]">
                        <div className="w-12 h-8 bg-white/10 rounded overflow-hidden flex items-center justify-center">
                            <span className="text-xs font-bold font-mono">VISA</span>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-white">Visa ending in 4242</p>
                            <p className="text-xs text-gray-400">Expires 12/28</p>
                        </div>
                        <button className="ml-auto text-sm text-indigo-400 hover:text-indigo-300">Edit</button>
                    </div>
                    <p className="mt-4 text-xs text-gray-500">Your next billing date is placeholder.</p>
                </div>
            </div>
        </div>
    );
}
