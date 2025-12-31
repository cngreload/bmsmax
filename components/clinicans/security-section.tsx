import { ShieldCheck, Lock, Database, Server } from "lucide-react";

export default function SecuritySection ()
{
    return (
        <section className="py-20 border-t border-border">
            <div className="container px-4">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="order-2 lg:order-1 relative">
                        {/* Simple visual representation of security */ }
                        <div className="aspect-square max-w-md mx-auto relative">
                            <div className="absolute inset-0 bg-emerald-100 rounded-full opacity-20 animate-pulse" />
                            <div className="absolute inset-8 bg-emerald-100 rounded-full opacity-40" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <ShieldCheck className="w-32 h-32 text-emerald-600" />
                            </div>
                            {/* Orbiting icons */ }
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-white p-3 rounded-xl shadow-sm border border-emerald-100">
                                <Lock className="w-6 h-6 text-emerald-600" />
                            </div>
                            <div className="absolute bottom-10 right-0 bg-white p-3 rounded-xl shadow-sm border border-emerald-100">
                                <Database className="w-6 h-6 text-emerald-600" />
                            </div>
                            <div className="absolute bottom-10 left-0 bg-white p-3 rounded-xl shadow-sm border border-emerald-100">
                                <Server className="w-6 h-6 text-emerald-600" />
                            </div>
                        </div>
                    </div>

                    <div className="order-1 lg:order-2 text-right space-y-6">
                        <h2 className="text-3xl font-bold text-foreground">امنیت داده و حریم خصوصی</h2>
                        <p className="text-muted-foreground leading-7">
                            در کلینیکانز، امنیت اطلاعات بیماران خط قرمز ماست. ما از استانداردهای روز دنیا
                            برای رمزنگاری و حفاظت از داده‌های حساس پزشکی استفاده می‌کنیم.
                        </p>
                        <ul className="space-y-4 mt-4">
                            { [
                                "رمزنگاری پیشرفته اطلاعات (End-to-End Encryption)",
                                "پشتیبان‌گیری خودکار و منظم در سرورهای امن",
                                "سطوح دسترسی دقیق (Role-Based Access Control)",
                                "زیرساخت ابری پایدار با آپتایم ۹۹.۹٪"
                            ].map( ( item, i ) => (
                                <li key={ i } className="flex items-center gap-3 font-medium text-sm text-foreground/80">
                                    <ShieldCheck className="w-5 h-5 text-emerald-500" />
                                    { item }
                                </li>
                            ) ) }
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}