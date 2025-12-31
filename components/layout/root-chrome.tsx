"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

export default function RootChrome ( { children }: { children: React.ReactNode; } )
{
    const pathname = usePathname();

    // Hide chrome on admin and auth routes
    const isChromeHidden = pathname.startsWith( "/admin" ) || pathname.startsWith( "/sign-in" ) || pathname.startsWith( "/sign-up" );

    if ( isChromeHidden )
    {
        return <>{ children }</>;
    }

    return (
        <>
            <Header />
            <main className="flex-1 min-h-screen flex flex-col">{ children }</main>
            <Footer />
        </>
    );
}