import { forwardRef } from "react";
import { Loader2 } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
    size?: "sm" | "md" | "lg";
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            children,
            variant = "primary",
            size = "md",
            isLoading = false,
            leftIcon,
            rightIcon,
            className = "",
            disabled,
            ...props
        },
        ref
    ) => {
        const baseClasses =
            "inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed";

        const variantClasses = {
            primary:
                "bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90 focus:ring-primary",
            secondary:
                "bg-surface-light text-white hover:bg-surface-light/80 focus:ring-surface-light",
            outline:
                "border-2 border-primary text-primary hover:bg-primary/10 focus:ring-primary",
            ghost: "text-gray-400 hover:text-white hover:bg-surface-light focus:ring-surface-light",
            danger: "bg-error text-white hover:bg-error/90 focus:ring-error",
        };

        const sizeClasses = {
            sm: "px-3 py-2 text-sm gap-1.5",
            md: "px-4 py-2.5 text-base gap-2",
            lg: "px-6 py-3 text-lg gap-2.5",
        };

        return (
            <button
                ref={ref}
                className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
                disabled={disabled || isLoading}
                {...props}
            >
                {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                    <>
                        {leftIcon && (
                            <span className="flex-shrink-0">{leftIcon}</span>
                        )}
                        {children}
                        {rightIcon && (
                            <span className="flex-shrink-0">{rightIcon}</span>
                        )}
                    </>
                )}
            </button>
        );
    }
);

Button.displayName = "Button";

export default Button;
