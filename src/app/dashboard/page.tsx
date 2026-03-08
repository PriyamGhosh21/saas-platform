import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/link";
import prisma from "@/lib/prisma";

export default async function DashboardPage() {
    const session = await getServerSession(authOptions);

    // Here we would fetch actual subscription details from the database
    // For the moment, we show placeholders until Stripe is integrated

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white tracking-tight">Welcome back, {session?.user?.name || session?.user?.email?.split('@')[0]}!</h1>
                <p className="mt-2 text-gray-400">Here's an overview of your platform and subscriptions.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm relative overflow-hidden group hover:border-indigo-500/50 transition-colors">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" /></svg>
                    </div>
                    <h3 className="text-sm font-medium text-gray-400 mb-1">Current Plan</h3>
                    <p className="text-2xl font-bold text-white flex items-baseline gap-2">
                        Starter
                        <span className="text-sm font-medium text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">Active</span>
                    </p>
                    <div className="mt-6 flex gap-3">
                        <Link href="/dashboard/subscription" className="text-sm text-indigo-400 hover:text-indigo-300 font-medium">Manage Plan &rarr;</Link>
                    </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm relative overflow-hidden group hover:border-purple-500/50 transition-colors">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                    </div>
                    <h3 className="text-sm font-medium text-gray-400 mb-1">Active Deployments</h3>
                    <p className="text-2xl font-bold text-white">0 / 5</p>
                    <div className="mt-6">
                        <Link href="/dashboard/deployments" className="text-sm text-purple-400 hover:text-purple-300 font-medium">Deploy New Service &rarr;</Link>
                    </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm relative overflow-hidden group hover:border-pink-500/50 transition-colors">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                    </div>
                    <h3 className="text-sm font-medium text-gray-400 mb-1">Total Usage</h3>
                    <p className="text-2xl font-bold text-white">0%</p>
                    <div className="mt-4 w-full bg-white/10 rounded-full h-2 rounded-full overflow-hidden">
                        <div className="bg-pink-500 w-[0%] h-full rounded-full"></div>
                    </div>
                </div>
            </div>

            <div className="mt-8 border border-white/10 bg-white/5 rounded-2xl overflow-hidden backdrop-blur-sm">
                <div className="px-6 py-5 border-b border-white/10 bg-white/[0.02]">
                    <h3 className="text-lg font-medium text-white">Recent Activity</h3>
                </div>
                <div className="divide-y divide-white/5">
                    <div className="px-6 py-4 flex items-center gap-4 hover:bg-white/[0.02] transition-colors">
                        <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center text-green-400 shrink-0">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-white">Account Created</p>
                            <p className="text-xs text-gray-400">Welcome to Nexus SaaS. Your journey begins here.</p>
                        </div>
                        <div className="ml-auto text-xs text-gray-500">Just now</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
