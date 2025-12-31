import type { Metadata } from "next";
import ClinicansHero from "@/components/clinicans/clinicans-hero";
import ProblemGrid from "@/components/clinicans/problem-grid";
import FeaturesList from "@/components/clinicans/features-list";
import SecuritySection from "@/components/clinicans/security-section";
import ClinicansCTA from "@/components/clinicans/clinicans-cta";

export const metadata: Metadata = {
    title: "پلتفرم Clinicans | مدیریت هوشمند کلینیک",
    description: "نرم‌افزار جامع مدیریت کلینیک و مطب. نوبت‌دهی آنلاین، پرونده الکترونیک و مدیریت مالی یکپارچه.",
};

export default function ClinicansPage ()
{
    return (
        <div className="flex flex-col min-h-screen">
            <ClinicansHero />
            <ProblemGrid />
            <FeaturesList />
            <SecuritySection />
            <ClinicansCTA />
        </div>
    );
}