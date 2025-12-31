import { UserX, FileWarning, PhoneOff, BarChart2 } from "lucide-react";

const problems = [
    {
        role: "مدیران و مالکان",
        icon: BarChart2,
        issues: [
            "عدم دسترسی به گزارش‌های مالی تجمیعی و دقیق",
            "دشواری در محاسبه پورسانت پزشکان و دستیاران",
            "نبود دید روشن نسبت به کانال‌های جذب بیمار"
        ]
    },
    {
        role: "پزشکان و کادر درمان",
        icon: FileWarning,
        issues: [
            "پرونده‌های کاغذی ناقص و گم‌شدن سوابق بیمار",
            "اتلاف وقت برای نوشتن نسخه‌های تکراری",
            "عدم هماهنگی با پذیرش در مدیریت صف انتظار"
        ]
    },
    {
        role: "پذیرش و منشی‌ها",
        icon: PhoneOff,
        issues: [
            "حجم بالای تماس‌های تلفنی برای نوبت‌دهی",
            "تداخل نوبت‌ها و نارضایتی مراجعین در سالن انتظار",
            "فراموشی نوبت توسط بیماران (No-Show) و هدررفت زمان"
        ]
    },
    {
        role: "مراجعان و بیماران",
        icon: UserX,
        issues: [
            "معطلی طولانی در مطب علیرغم وقت قبلی",
            "عدم دسترسی به سوابق و نسخه‌های قبلی",
            "تجربه نوبت‌گیری سخت و غیرشفاف"
        ]
    }
];

export default function ProblemGrid ()
{
    return (
        <section className="py-20 container px-4">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-foreground mb-4">چرا مدیریت کلینیک سخت است؟</h2>
                <p className="text-muted-foreground">چالش‌های روزمره‌ای که انرژی تیم شما را می‌گیرند</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                { problems.map( ( p, i ) => (
                    <div key={ i } className="p-6 rounded-2xl bg-white border border-border shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center mb-4">
                            <p.icon size={ 24 } />
                        </div>
                        <h3 className="font-bold text-foreground mb-4">{ p.role }</h3>
                        <ul className="space-y-3">
                            { p.issues.map( ( issue, idx ) => (
                                <li key={ idx } className="flex items-start gap-2 text-xs text-muted-foreground leading-5">
                                    <span className="mt-1.5 w-1 h-1 rounded-full bg-rose-400 shrink-0" />
                                    { issue }
                                </li>
                            ) ) }
                        </ul>
                    </div>
                ) ) }
            </div>
        </section>
    );
}