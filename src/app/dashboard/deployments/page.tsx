export default function DeploymentsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white tracking-tight">Deployments</h1>
                <p className="mt-2 text-gray-400">Manage your deployed services and templates.</p>
            </div>

            <div className="flex flex-col items-center justify-center py-24 text-center border border-white/10 border-dashed rounded-3xl bg-white/5">
                <div className="w-16 h-16 bg-indigo-500/20 text-indigo-400 rounded-2xl flex items-center justify-center mb-6">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Coming Soon: One-Click Deployments</h3>
                <p className="text-gray-400 max-w-md mx-auto mb-8">
                    This feature will allow you to deploy full-stack Tiffin service websites with custom templates, automated SSL, and Docker orchestration with just one click.
                </p>
                <button className="bg-white/10 hover:bg-white/20 text-white font-medium py-2 px-6 rounded-lg transition-colors cursor-not-allowed opacity-50">
                    Deploy New Service
                </button>
            </div>
        </div>
    );
}
