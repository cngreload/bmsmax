"use client";

import { CheckCircle2 } from "lucide-react";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const phases = [
    { title: "فاز ۱: شناخت میدان و امکان‌سنجی", desc: "بررسی زیرساخت‌های موجود جایگاه و نیازسنجی دقیق فنی." },
    { title: "فاز ۲: طراحی راهکار و برنامه استقرار", desc: "تدوین نقشه مهندسی، معماری شبکه و زمان‌بندی پروژه." },
    { title: "فاز ۳: نصب و راه‌اندازی سخت‌افزار", desc: "استقرار کنترلرها، کابل‌کشی صنعتی و نصب سنسورها." },
    { title: "فاز ۴: راه‌اندازی نرم‌افزار", desc: "نصب Site Software و برقراری ارتباط امن با سرور مرکزی." },
    { title: "فاز ۵: آموزش و پایلوت عملیاتی", desc: "تست گرم سامانه و آموزش پرسنل و مدیران جایگاه." },
    { title: "فاز ۶: تعمیم در مقیاس گسترده", desc: "مدیریت تغییر و پیاده‌سازی در تمامی جایگاه‌های هدف." },
    { title: "فاز ۷: پشتیبانی و نگه‌داری", desc: "مانیتورینگ 24/7، رفع اشکال و به‌روزرسانی مداوم." },
];

export default function Roadmap ()
{
    const container = useRef( null );

    useGSAP( () =>
    {
        const items = gsap.utils.toArray<HTMLElement>( ".roadmap-item" );
        items.forEach( ( item ) =>
        {
            gsap.from( item, {
                scrollTrigger: { trigger: item, start: "top 85%" },
                opacity: 0, x: 50, duration: 0.6
            } );
        } );
    }, { scope: container } );

    return (
        <section ref={ container } className="py-20 bg-gradient-to-b from-white to-secondary/30">
            <div className="container px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-foreground">مسیر استقرار سامانه ICTS</h2>
                    <p className="mt-2 text-muted-foreground">یک فرآیند مهندسی شده برای گذار مطمئن به هوشمندسازی</p>
                </div>

                <div className="max-w-4xl mx-auto relative">
                    {/* Vertical Line */ }
                    <div className="absolute right-4 md:right-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />

                    <div className="space-y-8 md:space-y-12">
                        { phases.map( ( phase, i ) => (
                            <div key={ i } className="roadmap-item relative flex flex-col md:flex-row gap-8 items-start md:items-center">
                                {/* Node */ }
                                <div className="absolute right-4 md:right-1/2 w-4 h-4 bg-primary rounded-full ring-4 ring-white translate-x-1.5 md:translate-x-2 mt-1.5 md:mt-0" />

                                <div className={ `w-full md:w-1/2 pl-8 md:pl-0 ${ i % 2 === 0 ? 'md:text-left md:pr-12' : 'md:text-right md:order-last md:pr-0 md:pl-12' } pr-12` }>
                                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-border/60 hover:border-primary/40 transition-colors">
                                        <h3 className="font-bold text-foreground mb-1 text-sm md:text-base flex items-center gap-2 justify-start md:justify-inherit">
                                            { i % 2 !== 0 && <span className="md:hidden"><CheckCircle2 size={ 16 } className="text-accent" /></span> }
                                            { phase.title }
                                            { i % 2 === 0 && <span className="md:hidden"><CheckCircle2 size={ 16 } className="text-accent" /></span> }
                                        </h3>
                                        <p className="text-xs md:text-sm text-muted-foreground">{ phase.desc }</p>
                                    </div>
                                </div>

                                <div className="hidden md:block md:w-1/2" />
                            </div>
                        ) ) }
                    </div>
                </div>
            </div>
        </section>
    );
}