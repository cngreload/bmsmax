import { cn } from "@/lib/utils";

type WorldItem = {
    title: string;
    size: "lg" | "md" | "sm";
    className?: string;
};

const items: WorldItem[] = [
    { title: "پلتفرم‌های دیجیتال", size: "lg", className: "bg-blue-50" },
    { title: "صنعت ۴ و زیرساخت‌های هوشمند", size: "md", className: "bg-indigo-50" },
    { title: "اتوماسیون کسب‌وکار", size: "sm", className: "bg-slate-50" },
    { title: "سلامت دیجیتال و کلینیک‌های هوشمند", size: "sm", className: "bg-emerald-50" },
    { title: "پایش و کنترل انرژی", size: "sm", className: "bg-amber-50" },
    { title: "خانه و زندگی هوشمند", size: "sm", className: "bg-rose-50" },
    { title: "داشبوردها و تصمیم‌سازی مبتنی بر داده", size: "md", className: "bg-cyan-50" },
    { title: "فناوری ماژولار؛ سخت‌افزار + نرم‌افزار", size: "sm", className: "bg-violet-50" },
];

export default function WorldsGrid ()
{
    return (
        <section className="container py-16 md:py-24">
            <div className="text-center mb-12 space-y-3">
                <span className="text-xs font-bold text-primary tracking-wide">
                    جهان‌های فناوری بارمان
                </span>
                <h2 className="text-2xl md:text-4xl font-bold text-foreground">
                    زیرساخت‌هایی که در آن نفس می‌کشیم
                </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[180px]">
                { items.map( ( item, i ) => (
                    <div
                        key={ i }
                        className={ cn(
                            "relative overflow-hidden rounded-3xl border border-border/50 p-6 transition-all hover:shadow-soft-lg hover:-translate-y-1 group",
                            item.size === "lg" && "sm:col-span-2 lg:col-span-2 lg:row-span-2",
                            item.size === "md" && "sm:col-span-2 lg:col-span-2",
                            item.className
                        ) }
                    >
                        <div className="relative z-10 h-full flex flex-col justify-end">
                            <h3 className="text-lg font-bold text-foreground leading-snug group-hover:text-primary transition-colors">
                                { item.title }
                            </h3>
                            <div className="w-8 h-1 bg-primary/20 mt-2 rounded-full group-hover:w-16 transition-all duration-500" />
                        </div>
                        {/* Abstract Decorative Circle */ }
                        <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/40 rounded-full blur-2xl transition-transform group-hover:scale-150 duration-700" />
                    </div>
                ) ) }
            </div>
        </section>
    );
}