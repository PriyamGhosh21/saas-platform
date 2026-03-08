export default function SettingsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white tracking-tight">Settings</h1>
                <p className="mt-2 text-gray-400">Manage your account preferences and security.</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                <h3 className="text-xl font-semibold text-white mb-6 border-b border-white/10 pb-4">Profile Information</h3>
                <form className="max-w-xl space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Full Name</label>
                        <input type="text" defaultValue="John Doe" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Email Address</label>
                        <input type="email" defaultValue="john@example.com" disabled className="w-full bg-white/5 border border-white/5 rounded-lg px-4 py-2.5 text-gray-500 cursor-not-allowed" />
                        <p className="mt-1 text-xs text-gray-500">Contact support to change your email address.</p>
                    </div>
                    <div className="pt-4">
                        <button type="button" className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 px-6 rounded-lg transition-colors">
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>

            <div className="bg-white/5 border border-red-500/20 rounded-2xl p-8 backdrop-blur-sm">
                <h3 className="text-xl font-semibold text-red-500 mb-2">Danger Zone</h3>
                <p className="text-gray-400 mb-6 text-sm">Once you delete your account, there is no going back. Please be certain.</p>
                <button type="button" className="bg-red-500/10 hover:bg-red-500/20 border border-red-500/50 text-red-500 font-medium py-2.5 px-6 rounded-lg transition-colors">
                    Delete Account
                </button>
            </div>
        </div>
    );
}
