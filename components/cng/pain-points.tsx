import { AlertTriangle, TrendingUp, ShieldAlert } from "lucide-react";

const pains = [
    {
        icon: AlertTriangle,
        title: "مردم و شهروندان",
        items: [
            "نگرانی از ایمنی مخازن و حوادث حین سوخت‌گیری",
            "تجربه کاربری نامناسب و صف‌های طولانی",
            "دشواری در فرآیند پرداخت وجه"
        ],
        bg: "bg-amber-50",
        iconColor: "text-amber-600"
    },
    {
        icon: TrendingUp,
        title: "بهره‌برداران جایگاه",
        items: [
            "مدیریت سنتی و دستی با خطای انسانی بالا",
            "ظرفیت بلااستفاده و عدم بهینه‌سازی فروش",
            "نبود نظارت لحظه‌ای بر تجهیزات و پرسنل"
        ],
        bg: "bg-blue-50",
        iconColor: "text-blue-600"
    },
    {
        icon: ShieldAlert,
        title: "صنعت و حاکمیت",
        items: [
            "وابستگی به فناوری‌های قدیمی خارجی",
            "تهدیدات سایبری و عدم امنیت داده",
            "ناترازی سبد سوخت و هدررفت منابع ملی"
        ],
        bg: "bg-rose-50",
        iconColor: "text-rose-600"
    }
];

export default function PainPoints ()
{
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-foreground mb-4">سه ضلع مسئله (نقاط درد)</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        چرا روش‌های فعلی دیگر پاسخگو نیستند؟ بررسی چالش‌ها از منظر ذی‌نفعان اصلی
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    { pains.map( ( pain, idx ) => (
                        <div key={ idx } className={ `rounded-3xl p-8 border border-border/50 ${ pain.bg } transition-transform hover:-translate-y-1` }>
                            <div className={ `w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-6 ${ pain.iconColor }` }>
                                <pain.icon size={ 24 } />
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-4">{ pain.title }</h3>
                            <ul className="space-y-3">
                                { pain.items.map( ( item, i ) => (
                                    <li key={ i } className="flex items-start gap-2 text-sm text-foreground/80">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-current opacity-60" />
                                        { item }
                                    </li>
                                ) ) }
                            </ul>
                        </div>
                    ) ) }
                </div>
            </div>
        </section>
    );
}