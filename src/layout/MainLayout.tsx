import { Link, Outlet } from "react-router";

export function MainLayout() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-fuchsia-50 text-slate-800">
            <section className="min-h-screen px-4 py-5 sm:px-6 lg:px-10">
                <div className="w-full max-w-7xl mx-auto">
                    <header className="flex items-center justify-between gap-4 mb-6 lg:mb-8">
                        <div>
                            <p className="text-xs sm:text-sm text-pink-600 font-bold uppercase tracking-wider">
                                PoseBooth Session
                            </p>

                            <h1 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900 mt-1">
                                Photobooth
                            </h1>
                        </div>

                        <Link
                            to="/"
                            className="px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl bg-white border border-pink-200 text-xs sm:text-sm font-bold text-pink-700 hover:bg-pink-50 transition shadow-sm"
                        >
                            Kembali
                        </Link>
                    </header>
                </div>
                <main>
                    <Outlet />
                </main>
            </section>
        </div>
    );
}