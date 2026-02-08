import { Star } from "lucide-react";

interface RatingStarsProps {
    rating: number;
    maxRating?: number;
    size?: "sm" | "md" | "lg";
    interactive?: boolean;
    onChange?: (rating: number) => void;
}

export default function RatingStars({
    rating,
    maxRating = 5,
    size = "md",
    interactive = false,
    onChange,
}: RatingStarsProps) {
    const sizeClasses = {
        sm: "w-4 h-4",
        md: "w-5 h-5",
        lg: "w-6 h-6",
    };

    const handleClick = (value: number) => {
        if (interactive && onChange) {
            onChange(value);
        }
    };

    return (
        <div className="flex items-center gap-1">
            {[...Array(maxRating)].map((_, index) => {
                const value = index + 1;
                const isFilled = value <= rating;
                const isHalf = value - 0.5 <= rating && value > rating;

                return (
                    <button
                        key={index}
                        type="button"
                        disabled={!interactive}
                        onClick={() => handleClick(value)}
                        className={`${
                            interactive
                                ? "cursor-pointer hover:scale-110"
                                : "cursor-default"
                        } transition-transform`}
                    >
                        <Star
                            className={`
                ${sizeClasses[size]}
                ${isFilled ? "text-yellow-400 fill-yellow-400" : ""}
                ${isHalf ? "text-yellow-400" : ""}
                ${!isFilled && !isHalf ? "text-gray-600" : ""}
              `}
                        />
                    </button>
                );
            })}
        </div>
    );
}
