import Link from "next/link";
import { Users, Building2, CreditCard, FlaskConical } from "lucide-react";

// 2.2 National Plan
export function NationalPlan ()
{
    return (
        <section className="py-16 bg-secondary/20">
            <div className="container px-4">
                <div className="max-w-4xl mx-auto text-center space-y-6">
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground">معرفی طرح ملی هوشمندسازی CNG</h2>
                    <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-8 text-justify md:text-center">
                        <p>
                            بر اساس مصوبه هیئت وزیران در سال ۱۳۹۷، هوشمندسازی جایگاه‌های عرضه گاز طبیعی فشرده (CNG) به یک ضرورت ملی تبدیل شد.
                            هدف اصلی این طرح، اتصال یکپارچه جایگاه‌ها به سامانه سیمفا (سامانه یکپارچه معاینه فنی ایران) و سامانه اطلاعات خودروهای گازسوز است.
                        </p>
                        <p>
                            این پروژه فراتر از یک بروزرسانی فنی است؛ این یک ضرورت ملی، اخلاقی و فناورانه برای حفظ جان شهروندان و سرمایه‌های ملی است.
                            جلوگیری از سوخت‌گیری خودروهای فاقد گواهی سلامت، گام اول در ارتقای ایمنی عمومی است.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

// 2.4 Solution Pillars
export function SolutionPillars ()
{
    const pillars = [
        { title: "شناسایی خودروهای ناایمن", desc: "اتصال بلادرنگ به سیمفا و جلوگیری خودکار از سوخت‌گیری خودروهای پرخطر." },
        { title: "پرداخت الکترونیکی یکپارچه", desc: "حذف پول نقد، شفافیت تراکنش‌ها و تسهیل فرآیند برای شهروندان." },
        { title: "تقسیم شفاف منابع مالی", desc: "تسهیم آنی وجوه بین ذی‌نفعان (جایگاه‌دار، دولت، شرکت گاز)." },
        { title: "داده‌برداری و هوش تجاری", desc: "جمع‌آوری بیگ‌دیتا از سراسر کشور برای تصمیم‌سازی کلان." },
    ];

    return (
        <section className="py-16 container px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                { pillars.map( ( p, i ) => (
                    <div key={ i } className="bg-white p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4 font-bold">
                            { i + 1 }
                        </div>
                        <h3 className="font-bold text-foreground mb-2">{ p.title }</h3>
                        <p className="text-xs text-muted-foreground leading-6">{ p.desc }</p>
                    </div>
                ) ) }
            </div>
        </section>
    );
}

// 2.8 Strategic Benefits
export function StrategicBenefits ()
{
    return (
        <section className="py-16 bg-primary text-white">
            <div className="container px-4">
                <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">مزایای راهبردی اجرای ICTS</h2>
                <div className="grid md:grid-cols-3 gap-8 text-center md:text-right">
                    <div className="space-y-3">
                        <h3 className="text-xl font-bold border-b border-white/20 pb-2">دستاوردهای اقتصادی</h3>
                        <p className="text-sm text-blue-100 leading-7">
                            کاهش هدررفت سوخت، شفافیت مالی صددرصدی، افزایش درآمد جایگاه‌ها از طریق مدیریت بهینه و کاهش هزینه‌های تعمیر و نگهداری.
                        </p>
                    </div>
                    <div className="space-y-3">
                        <h3 className="text-xl font-bold border-b border-white/20 pb-2">دستاوردهای صنعتی</h3>
                        <p className="text-sm text-blue-100 leading-7">
                            بومی‌سازی تکنولوژی کنترلر صنعتی، قطع وابستگی به لایسنس‌های خارجی و ایجاد دانش فنی در سطح ملی.
                        </p>
                    </div>
                    <div className="space-y-3">
                        <h3 className="text-xl font-bold border-b border-white/20 pb-2">دستاوردهای اجتماعی</h3>
                        <p className="text-sm text-blue-100 leading-7">
                            ارتقای ایمنی شهروندان، کاهش حوادث انفجار مخازن، بهبود تجربه سوخت‌گیری و اعتماد عمومی به صنعت CNG.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

// 2.10 Collaboration Models
export function CollaborationModels ()
{
    const partners = [
        { icon: Building2, title: "نهادهای حاکمیتی", desc: "وزارت نفت، شرکت ملی پخش و سازمان استاندارد" },
        { icon: Users, title: "صنف جایگاه‌داران", desc: "بهره‌برداران بخش خصوصی و انجمن‌های صنفی" },
        { icon: CreditCard, title: "شرکت‌های پرداخت (PSP)", desc: "ارائه راهکارهای پرداخت نوین و تسهیم وجوه" },
        { icon: FlaskConical, title: "مراکز پژوهشی", desc: "دانشگاه‌ها و مراکز R&D برای توسعه تکنولوژی" },
    ];

    return (
        <section className="py-16 container px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">مدل‌های همکاری</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                { partners.map( ( p, i ) => (
                    <div key={ i } className="flex flex-col items-center text-center p-6 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-soft-lg transition-all">
                        <p.icon size={ 32 } className="text-muted-foreground mb-4" />
                        <h3 className="font-bold text-foreground mb-2">{ p.title }</h3>
                        <p className="text-xs text-muted-foreground">{ p.desc }</p>
                    </div>
                ) ) }
            </div>
        </section>
    );
}

// 2.11 Final CTA
export function CngFinalCTA ()
{
    return (
        <section className="py-20 bg-secondary/30 border-t border-border">
            <div className="container px-4 text-center max-w-3xl mx-auto space-y-6">
                <h2 className="text-3xl font-bold text-foreground">دعوت به همکاری و استقرار ملی</h2>
                <p className="text-muted-foreground leading-8">
                    ما آماده‌ایم تا تجربه و تکنولوژی خود را برای ارتقای سطح ایمنی و هوشمندی شبکه سوخت کشور به اشتراک بگذاریم.
                    از تمامی ذی‌نفعان دولتی و خصوصی دعوت می‌کنیم برای هم‌افزایی در این مسیر ملی به ما بپیوندند.
                </p>
                <div className="pt-4">
                    <Link
                        href="/contact-us"
                        className="inline-flex items-center justify-center rounded-xl bg-primary px-10 py-4 text-base font-bold text-white shadow-xl hover:bg-primary/90 transition-transform hover:scale-105"
                    >
                        درخواست جلسه مشترک
                    </Link>
                </div>
            </div>
        </section>
    );
}