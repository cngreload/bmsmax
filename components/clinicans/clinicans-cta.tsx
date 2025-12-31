import Link from "next/link";

export default function ClinicansCTA ()
{
    const steps = [
        "گفت‌وگوی اولیه و نیازسنجی کلینیک شما",
        "تنظیم و شخصی‌سازی پنل مدیریت",
        "آموزش پرسنل و شروع استفاده",
    ];

    return (
        <section className="py-24 bg-white border-t border-border">
            <div className="container px-4">
                <div className="max-w-5xl mx-auto rounded-3xl bg-primary text-white overflow-hidden shadow-2xl relative">
                    {/* Abstract BG */ }
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="relative p-8 md:p-16 grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <h2 className="text-3xl md:text-4xl font-bold">شروع همکاری با کلینیکانز</h2>
                            <p className="text-blue-100 leading-7">
                                ما فرآیند را ساده کرده‌ایم. بدون نیاز به دانش فنی پیچیده یا سخت‌افزار گران‌قیمت،
                                کلینیک خود را به سیستم ابری مجهز کنید.
                            </p>
                            <div className="space-y-4">
                                { steps.map( ( step, i ) => (
                                    <div key={ i } className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-white text-xs font-bold">
                                            { i + 1 }
                                        </div>
                                        <span className="text-sm md:text-base font-medium">{ step }</span>
                                    </div>
                                ) ) }
                            </div>
                        </div>
                        <div className="text-center lg:text-left space-y-4 bg-white/10 rounded-2xl p-8 backdrop-blur-sm border border-white/10">
                            <h3 className="text-xl font-bold mb-2">آماده تحول هستید؟</h3>
                            <p className="text-sm text-blue-100 mb-6">
                                برای دریافت مشاوره رایگان و مشاهده دمو، همین حالا اقدام کنید.
                            </p>
                            <Link
                                href="/contact-us"
                                className="block w-full py-4 rounded-xl bg-white text-primary font-bold hover:bg-blue-50 transition-colors"
                            >
                                درخواست جلسه معرفی
                            </Link>
                            <p className="text-[10px] text-blue-200 mt-2">
                                پاسخگویی در کمتر از ۲۴ ساعت کاری
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}