interface ProgressBarProps {
    value: number;
    max: number;
    label?: string;
    showPercentage?: boolean;
    size?: "sm" | "md" | "lg";
    color?: "primary" | "success" | "warning" | "error";
}

export default function ProgressBar({
    value,
    max,
    label,
    showPercentage = true,
    size = "md",
    color = "primary",
}: ProgressBarProps) {
    const percentage = max > 0 ? Math.round((value / max) * 100) : 0;

    const sizeClasses = {
        sm: "h-1.5",
        md: "h-2.5",
        lg: "h-4",
    };

    const colorClasses = {
        primary: "bg-gradient-to-r from-primary to-secondary",
        success: "bg-success",
        warning: "bg-warning",
        error: "bg-error",
    };

    return (
        <div className="w-full">
            {(label || showPercentage) && (
                <div className="flex items-center justify-between mb-2 text-sm">
                    {label && <span className="text-gray-400">{label}</span>}
                    {showPercentage && (
                        <span className="text-gray-300 font-medium">
                            {value}/{max} ({percentage}%)
                        </span>
                    )}
                </div>
            )}
            <div
                className={`w-full bg-surface-light rounded-full overflow-hidden ${sizeClasses[size]}`}
            >
                <div
                    className={`${sizeClasses[size]} ${colorClasses[color]} rounded-full transition-all duration-500`}
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
}
