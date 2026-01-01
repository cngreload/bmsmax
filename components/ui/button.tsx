import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>
{
    variant?: "default" | "outline" | "ghost" | "link" | "white";
    size?: "default" | "sm" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ( { className, variant = "default", size = "default", ...props }, ref ) =>
    {
        const variants = {
            default: "bg-gray-900 text-white hover:bg-gray-800 shadow-sm",
            white: "bg-white text-gray-900 hover:bg-gray-100 border border-gray-200 shadow-sm",
            outline:
                "border border-gray-300 bg-transparent hover:bg-gray-100 text-gray-900",
            ghost: "hover:bg-gray-100 hover:text-gray-900",
            link: "text-primary underline-offset-4 hover:underline",
        };

        const sizes = {
            default: "h-11 px-6 py-2",
            sm: "h-9 rounded-md px-3",
            lg: "h-14 rounded-full px-10 text-lg",
            icon: "h-10 w-10",
        };

        return (
            <button
                ref={ ref }
                className={ cn(
                    "inline-flex items-center justify-center rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
                    variants[ variant ],
                    sizes[ size ],
                    className
                ) }
                { ...props }
            />
        );
    }
);
Button.displayName = "Button";

export { Button };