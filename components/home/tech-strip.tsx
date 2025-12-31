"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import
{
    Database,
    Server,
    Globe,
    Cpu,
    Layers,
    Code,
    Smartphone,
    Cloud,
    Lock,
    BarChart,
} from "lucide-react";

const technologies = [
    { name: "Laravel", icon: Globe, desc: "هسته‌ی وب‌سرویس‌ها" },
    { name: "C# .NET", icon: Code, desc: "توسعه‌ی صنعتی" },
    { name: "Microcoding", icon: Cpu, desc: "کنترلرهای میدانی" },
    { name: "Next.js", icon: Layers, desc: "فرانت‌اند مدرن" },
    { name: "PostgreSQL", icon: Database, desc: "پایگاه داده" },
    { name: "Docker", icon: Server, desc: "زیرساخت کانتینری" },
    { name: "Redis", icon: Cloud, desc: "کش و پردازش سریع" },
    { name: "IoT", icon: Smartphone, desc: "اینترنت اشیاء" },
    { name: "Security", icon: Lock, desc: "امنیت داده" },
    { name: "Analytics", icon: BarChart, desc: "هوش تجاری" },
];

export default function TechStrip ()
{
    const wrapperRef = useRef<HTMLDivElement>( null );

    useGSAP( () =>
    {
        const wrapper = wrapperRef.current;
        if ( !wrapper ) return;

        gsap.to( wrapper, {
            x: "-50%",
            duration: 30,
            ease: "none",
            repeat: -1,
        } );
    }, { scope: wrapperRef } );

    return (
        <section className="py-8 border-y border-border/40 bg-secondary/20 overflow-hidden">
            <div className="relative w-full max-w-[100vw]">
                <div className="flex w-[200%] items-center" ref={ wrapperRef }>
                    {/* First Set */ }
                    <div className="flex w-1/2 justify-around px-4">
                        { technologies.map( ( tech, i ) => (
                            <TechCard key={ `t1-${ i }` } { ...tech } />
                        ) ) }
                    </div>
                    {/* Duplicate Set for Loop */ }
                    <div className="flex w-1/2 justify-around px-4">
                        { technologies.map( ( tech, i ) => (
                            <TechCard key={ `t2-${ i }` } { ...tech } />
                        ) ) }
                    </div>
                </div>
                {/* Fade Edges */ }
                <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
            </div>
        </section>
    );
}

// Fixed: Proper TypeScript typing instead of `any`
function TechCard ( {
    name,
    icon: Icon,
    desc,
}: {
    name: string;
    icon: React.ComponentType<{ size?: number; }>;
    desc: string;
} )
{
    return (
        <div className="flex flex-col items-center justify-center gap-2 min-w-[120px] p-4 rounded-xl hover:bg-white/50 transition-colors">
            <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-white shadow-sm border border-border text-primary">
                <Icon size={ 20 } />
            </div>
            <div className="text-center">
                <div className="text-xs font-bold text-foreground">{ name }</div>
                <div className="text-[10px] text-muted-foreground">{ desc }</div>
            </div>
        </div>
    );
}