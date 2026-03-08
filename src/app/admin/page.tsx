import prisma from "@/lib/prisma";

export default async function AdminDashboardPage() {
    const usersCount = await prisma.user.count();
    const subsCount = await prisma.subscription.count();

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white tracking-tight">Admin Overview</h1>
                <p className="mt-2 text-gray-400">Platform statistics and general health.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm relative overflow-hidden">
                    <h3 className="text-sm font-medium text-gray-400 mb-1">Total Users</h3>
                    <p className="text-3xl font-bold text-white">{usersCount}</p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm relative overflow-hidden">
                    <h3 className="text-sm font-medium text-gray-400 mb-1">Active Subscriptions</h3>
                    <p className="text-3xl font-bold text-white">{subsCount}</p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm relative overflow-hidden">
                    <h3 className="text-sm font-medium text-gray-400 mb-1">Monthly Revenue</h3>
                    <p className="text-3xl font-bold text-green-400">$0.00</p>
                </div>
            </div>
        </div>
    );
}
