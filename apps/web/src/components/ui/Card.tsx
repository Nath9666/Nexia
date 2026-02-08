interface CardProps {
    children: React.ReactNode;
    className?: string;
    padding?: "none" | "sm" | "md" | "lg";
    hover?: boolean;
}

export default function Card({
    children,
    className = "",
    padding = "md",
    hover = false,
}: CardProps) {
    const paddingClasses = {
        none: "",
        sm: "p-4",
        md: "p-6",
        lg: "p-8",
    };

    return (
        <div
            className={`
        bg-surface rounded-2xl border border-surface-light
        ${paddingClasses[padding]}
        ${hover ? "card-hover cursor-pointer" : ""}
        ${className}
      `}
        >
            {children}
        </div>
    );
}
