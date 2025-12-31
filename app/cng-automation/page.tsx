import type { Metadata } from "next";
import CngHero from "@/components/cng/cng-hero";
import PainPoints from "@/components/cng/pain-points";
import TechSpecs from "@/components/cng/tech-specs";
import Roadmap from "@/components/cng/roadmap";
import
{
    NationalPlan,
    SolutionPillars,
    StrategicBenefits,
    CollaborationModels,
    CngFinalCTA
} from "@/components/cng/cng-sections";

export const metadata: Metadata = {
    title: "سامانه هوشمند جایگاه‌های CNG (ICTS)",
    description: "راهکار جامع بومی برای هوشمندسازی، پایش و کنترل جایگاه‌های سوخت گاز طبیعی با تمرکز بر ایمنی و مدیریت داده.",
};

export default function CngPage ()
{
    return (
        <div className="flex flex-col min-h-screen">
            <CngHero />
            <NationalPlan />
            <PainPoints />
            <SolutionPillars />
            <TechSpecs />
            <StrategicBenefits />
            <Roadmap />
            <CollaborationModels />
            <CngFinalCTA />
        </div>
    );
}