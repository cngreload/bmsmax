export default function CoopHero ()
{
    return (
        <section className="relative py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white overflow-hidden">
            {/* Abstract Background */ }
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500 rounded-full blur-[120px] mix-blend-screen" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500 rounded-full blur-[100px] mix-blend-screen" />
            </div>

            <div className="container px-4 relative z-10 text-center">
                <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold mb-6 text-blue-100">
                    WIT: World Intelligent Technology
                </span>

                <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
                    سرمایه‌گذاری بر بستر <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                        فناوری هوشمند جهانی
                    </span>
                </h1>

                <p className="max-w-3xl mx-auto text-lg text-slate-300 leading-relaxed mb-10">
                    پلتفرم WIT هسته‌ی مشترک محصولات بارمان است. زیرساختی ماژولار و توسعه‌پذیر که
                    ریسک ورود به بازارهای جدید IoT و اتوماسیون را به حداقل می‌رساند.
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                    <div className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                        <span className="block text-2xl font-bold text-white mb-1">۱۰۰٪</span>
                        <span className="text-xs text-slate-400">دانش فنی بومی</span>
                    </div>
                    <div className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                        <span className="block text-2xl font-bold text-white mb-1">۴+</span>
                        <span className="text-xs text-slate-400">محصول تجاری فعال</span>
                    </div>
                    <div className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                        <span className="block text-2xl font-bold text-white mb-1">API</span>
                        <span className="text-xs text-slate-400">معماری باز</span>
                    </div>
                </div>
            </div>
        </section>
    );
}