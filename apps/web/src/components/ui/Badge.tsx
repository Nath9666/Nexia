interface BadgeProps {
    children: React.ReactNode;
    variant?:
        | "primary"
        | "secondary"
        | "success"
        | "warning"
        | "error"
        | "info"
        | "gray";
    size?: "sm" | "md" | "lg";
    className?: string;
}

export default function Badge({
    children,
    variant = "primary",
    size = "md",
    className = "",
}: BadgeProps) {
    const variantClasses = {
        primary: "bg-primary/20 text-primary",
        secondary: "bg-secondary/20 text-secondary",
        success: "bg-success/20 text-success",
        warning: "bg-warning/20 text-warning",
        error: "bg-error/20 text-error",
        info: "bg-info/20 text-info",
        gray: "bg-gray-500/20 text-gray-400",
    };

    const sizeClasses = {
        sm: "px-2 py-0.5 text-xs",
        md: "px-2.5 py-1 text-sm",
        lg: "px-3 py-1.5 text-base",
    };

    return (
        <span
            className={`inline-flex items-center font-medium rounded-full ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
        >
            {children}
        </span>
    );
}
