import { Link } from "react-router";

export function HomePage() {
    return (
        <main className="min-h-screen bg-pink-50 text-slate-800 overflow-hidden">
            <section className="relative min-h-screen flex items-center">
                {/* Decorative background blur */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-pink-300 rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-pulse"></div>
                    <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-rose-200 rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-pulse" style={{ animationDelay: '2s' }}></div>
                    <div className="absolute bottom-[-20%] left-[20%] w-[600px] h-[600px] bg-fuchsia-200 rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-pulse" style={{ animationDelay: '4s' }}></div>
                </div>

                <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 py-10">
                    <nav className="flex items-center justify-between mb-16">
                        <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-2xl bg-pink-500 text-white flex items-center justify-center font-black text-xl shadow-md shadow-pink-500/20">
                                P
                            </div>
                            <div className="text-left flex flex-col gap-1">
                                <h1 className="font-bold text-4xl text-pink-900 leading-none">PoseBooth</h1>
                                <p className="text-xs text-pink-600 font-medium leading-none">Gesture Photo Booth</p>
                            </div>
                        </div>

                    </nav>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-pink-200 backdrop-blur-md mb-6 shadow-sm">
                                <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
                                <span className="text-sm font-semibold text-pink-800">
                                    Foto otomatis dengan pose dua jari
                                </span>
                            </div>

                            <h2 className="text-5xl md:text-7xl font-black leading-tight tracking-tight text-slate-900">
                                Photobooth
                                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-400">
                                    Tanpa Tombol
                                </span>
                            </h2>

                            <p className="mt-6 max-w-xl text-lg text-slate-600 leading-relaxed font-medium">
                                Ambil foto cukup dengan menunjukkan pose dua jari ke kamera.
                                Pilih jumlah foto, gunakan bingkai favorit, lalu simpan atau
                                cetak hasilnya dalam format JPG.
                            </p>

                            <div className="mt-9 flex flex-col sm:flex-row gap-4">
                                <Link
                                    to="/photobooth"
                                    className="inline-flex justify-center items-center px-7 py-4 rounded-2xl bg-pink-500 text-white font-bold hover:bg-pink-600 transition shadow-[0_10px_30px_rgba(236,72,153,0.3)] hover:shadow-[0_15px_40px_rgba(236,72,153,0.4)] hover:-translate-y-1 transform duration-200"
                                >
                                    Mulai Foto Sekarang
                                </Link>

                                <Link
                                    to="#features"
                                    className="inline-flex justify-center items-center px-7 py-4 rounded-2xl bg-white border border-pink-200 text-pink-700 font-bold hover:bg-pink-50 hover:-translate-y-1 transform transition duration-200 shadow-sm hover:shadow-md"
                                >
                                    Lihat Fitur
                                </Link>
                            </div>

                            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
                                <div className="rounded-2xl bg-white/80 backdrop-blur border border-pink-100 shadow-sm p-4 hover:shadow-md hover:border-pink-300 transition duration-300">
                                    <p className="text-2xl font-black text-pink-600">2</p>
                                    <p className="text-xs text-slate-500 mt-1 font-semibold">Mode Foto</p>
                                </div>

                                <div className="rounded-2xl bg-white/80 backdrop-blur border border-pink-100 shadow-sm p-4 hover:shadow-md hover:border-pink-300 transition duration-300">
                                    <p className="text-2xl font-black text-pink-600">4</p>
                                    <p className="text-xs text-slate-500 mt-1 font-semibold">Shot Layout</p>
                                </div>

                                <div className="rounded-2xl bg-white/80 backdrop-blur border border-pink-100 shadow-sm p-4 hover:shadow-md hover:border-pink-300 transition duration-300">
                                    <p className="text-2xl font-black text-pink-600">JPG</p>
                                    <p className="text-xs text-slate-500 mt-1 font-semibold">Export File</p>
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                            {/* Glow effect behind the camera container */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-pink-300 to-rose-300 rounded-[40px] blur-2xl opacity-40 animate-pulse" style={{ animationDuration: '3s' }}></div>

                            <div className="relative rounded-[36px] bg-white/60 border border-white/80 backdrop-blur-xl p-5 shadow-[0_20px_60px_rgba(236,72,153,0.15)]">
                                <div className="rounded-[28px] bg-white border border-pink-100 p-4 shadow-inner">
                                    <div className="aspect-[4/5] rounded-[24px] bg-gradient-to-br from-pink-50 to-pink-100 border border-pink-200 overflow-hidden relative shadow-sm">
                                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.9),_transparent_70%)]" />

                                        <div className="absolute top-5 left-5 right-5 flex items-center justify-between z-10">
                                            <div className="px-3 py-1 rounded-full bg-white/80 backdrop-blur-sm text-xs text-pink-700 font-bold shadow-sm border border-pink-100/50">
                                                Live Camera
                                            </div>
                                            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold shadow-sm border border-green-200/50">
                                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                                Ready
                                            </div>
                                        </div>

                                        <div className="absolute inset-x-10 top-28 bottom-28 rounded-[120px] bg-white/40 border border-white/80 flex items-center justify-center shadow-sm backdrop-blur-md">
                                            <div className="w-40 h-40 rounded-full bg-white border border-pink-200 flex items-center justify-center shadow-lg transform hover:scale-105 transition duration-500">
                                                <span className="text-7xl">✌️</span>
                                            </div>
                                        </div>

                                        <div className="absolute left-5 right-5 bottom-5 z-10">
                                            <div className="rounded-2xl bg-white/90 backdrop-blur-md border border-pink-200 p-4 shadow-lg">
                                                <p className="text-sm font-bold text-slate-800">Pose terdeteksi</p>
                                                <p className="text-xs text-slate-500 mt-1 font-medium">
                                                    Tunjukkan dua jari untuk mulai mengambil foto.
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-4 gap-3 mt-4">
                                        <div className="aspect-square rounded-2xl bg-pink-50/50 border border-pink-100 shadow-inner" />
                                        <div className="aspect-square rounded-2xl bg-pink-50/50 border border-pink-100 shadow-inner" />
                                        <div className="aspect-square rounded-2xl bg-pink-50/50 border border-pink-100 shadow-inner" />
                                        <div className="aspect-square rounded-2xl bg-pink-50/50 border border-pink-100 shadow-inner" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <section id="features" className="mt-24 grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
                        <div className="rounded-3xl bg-white/80 backdrop-blur-md border border-pink-100 shadow-sm p-6 hover:shadow-lg hover:border-pink-300 transition duration-300 group">
                            <div className="w-12 h-12 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center text-2xl mb-5 shadow-inner group-hover:scale-110 transition-transform duration-300">
                                ✌️
                            </div>
                            <h3 className="font-bold text-lg text-slate-800">Gesture Capture</h3>
                            <p className="text-sm text-slate-500 mt-2 leading-relaxed font-medium">
                                Foto dimulai dengan pose dua jari tanpa menekan tombol.
                            </p>
                        </div>

                        <div className="rounded-3xl bg-white/80 backdrop-blur-md border border-pink-100 shadow-sm p-6 hover:shadow-lg hover:border-pink-300 transition duration-300 group">
                            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center text-2xl mb-5 shadow-inner group-hover:scale-110 transition-transform duration-300">
                                📸
                            </div>
                            <h3 className="font-bold text-lg text-slate-800">2 atau 4 Foto</h3>
                            <p className="text-sm text-slate-500 mt-2 leading-relaxed font-medium">
                                Pilih jumlah foto sesuai kebutuhan sesi photobooth.
                            </p>
                        </div>

                        <div className="rounded-3xl bg-white/80 backdrop-blur-md border border-pink-100 shadow-sm p-6 hover:shadow-lg hover:border-pink-300 transition duration-300 group">
                            <div className="w-12 h-12 rounded-2xl bg-fuchsia-100 text-fuchsia-600 flex items-center justify-center text-2xl mb-5 shadow-inner group-hover:scale-110 transition-transform duration-300">
                                🖼️
                            </div>
                            <h3 className="font-bold text-lg text-slate-800">Pilih Bingkai</h3>
                            <p className="text-sm text-slate-500 mt-2 leading-relaxed font-medium">
                                Gunakan bingkai untuk membuat hasil foto lebih menarik.
                            </p>
                        </div>

                        <div className="rounded-3xl bg-white/80 backdrop-blur-md border border-pink-100 shadow-sm p-6 hover:shadow-lg hover:border-pink-300 transition duration-300 group">
                            <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center text-2xl mb-5 shadow-inner group-hover:scale-110 transition-transform duration-300">
                                🖨️
                            </div>
                            <h3 className="font-bold text-lg text-slate-800">Export dan Print</h3>
                            <p className="text-sm text-slate-500 mt-2 leading-relaxed font-medium">
                                Simpan hasil sebagai JPG dan siapkan untuk dicetak.
                            </p>
                        </div>
                    </section>

                    <section
                        id="how-it-works"
                        className="mt-12 rounded-[32px] bg-white/80 backdrop-blur-md border border-pink-100 p-8 shadow-sm relative z-10"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            <div className="p-4 rounded-2xl hover:bg-pink-50 transition duration-300">
                                <p className="text-sm text-pink-500 font-black mb-2 uppercase tracking-wider">Langkah 01</p>
                                <h4 className="font-bold text-slate-800 text-lg">Pilih Mode</h4>
                                <p className="text-sm text-slate-500 mt-2 font-medium">
                                    Tentukan sesi 2 foto atau 4 foto.
                                </p>
                            </div>

                            <div className="p-4 rounded-2xl hover:bg-pink-50 transition duration-300">
                                <p className="text-sm text-pink-500 font-black mb-2 uppercase tracking-wider">Langkah 02</p>
                                <h4 className="font-bold text-slate-800 text-lg">Arahkan Kamera</h4>
                                <p className="text-sm text-slate-500 mt-2 font-medium">
                                    Posisikan wajah dan tangan di area kamera.
                                </p>
                            </div>

                            <div className="p-4 rounded-2xl hover:bg-pink-50 transition duration-300">
                                <p className="text-sm text-pink-500 font-black mb-2 uppercase tracking-wider">Langkah 03</p>
                                <h4 className="font-bold text-slate-800 text-lg">Pose Dua Jari</h4>
                                <p className="text-sm text-slate-500 mt-2 font-medium">
                                    Sistem memulai countdown secara otomatis.
                                </p>
                            </div>

                            <div className="p-4 rounded-2xl hover:bg-pink-50 transition duration-300">
                                <p className="text-sm text-pink-500 font-black mb-2 uppercase tracking-wider">Langkah 04</p>
                                <h4 className="font-bold text-slate-800 text-lg">Cetak JPG</h4>
                                <p className="text-sm text-slate-500 mt-2 font-medium">
                                    Pilih bingkai, simpan, lalu cetak hasilnya.
                                </p>
                            </div>
                        </div>
                    </section>
                </div>
            </section>
        </main>
    )
}