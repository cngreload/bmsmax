"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin( ScrollTrigger );

interface RevealProps
{
    children: React.ReactNode;
    width?: "fit-content" | "100%";
    delay?: number;
    className?: string; // Added className prop
}

export const Reveal = ( { children, width = "fit-content", delay = 0, className }: RevealProps ) =>
{
    const ref = useRef( null );

    useGSAP( () =>
    {
        gsap.fromTo(
            ref.current,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                delay: delay,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ref.current,
                    start: "top 85%",
                    toggleActions: "play none none reverse",
                },
            }
        );
    }, [] );

    return (
        <div ref={ ref } style={ { width } } className={ className }>
            { children }
        </div>
    );
};