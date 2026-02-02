import { Globe, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface LogoProps {
    className?: string;
    iconClassName?: string;
    textClassName?: string;
    showText?: boolean;
}

const Logo = ({
    className,
    iconClassName,
    textClassName,
    showText = true
}: LogoProps) => {
    return (
        <div className={cn("flex items-center gap-2 group", className)}>
            <div className={cn(
                "relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-visa-blue to-blue-700 shadow-lg group-hover:shadow-visa-blue/20 transition-all duration-300",
                iconClassName
            )}>
                <Globe className="w-6 h-6 text-white animate-pulse-slow" />
                <div className="absolute -top-1 -right-1 bg-visa-orange rounded-full p-0.5 shadow-sm transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                    <ArrowUpRight className="w-3 h-3 text-white" />
                </div>
            </div>

            {showText && (
                <div className="flex flex-col leading-tight">
                    <span className={cn(
                        "text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-visa-blue to-blue-800 dark:from-white dark:to-blue-200",
                        textClassName
                    )}>
                        Mannava Consultancy
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-visa-orange font-semibold">
                        Global Multi-Industry Experts
                    </span>
                </div>
            )}
        </div>
    );
};

export default Logo;
