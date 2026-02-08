import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

interface SelectOption {
    value: string;
    label: string;
    icon?: React.ReactNode;
}

interface SelectProps {
    options: SelectOption[];
    value: string | null;
    onChange: (value: string | null) => void;
    placeholder?: string;
    label?: string;
    allowClear?: boolean;
    className?: string;
}

export default function Select({
    options,
    value,
    onChange,
    placeholder = "Sélectionner...",
    label,
    allowClear = true,
    className = "",
}: SelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    const selectedOption = options.find((opt) => opt.value === value);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className={`relative ${className}`} ref={ref}>
            {label && (
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    {label}
                </label>
            )}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`
          w-full flex items-center justify-between gap-2 px-4 py-3
          bg-surface rounded-xl border border-surface-light
          text-left transition-all
          ${isOpen ? "border-primary ring-1 ring-primary" : ""}
        `}
            >
                <span
                    className={selectedOption ? "text-white" : "text-gray-500"}
                >
                    {selectedOption ? (
                        <span className="flex items-center gap-2">
                            {selectedOption.icon}
                            {selectedOption.label}
                        </span>
                    ) : (
                        placeholder
                    )}
                </span>
                <ChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                        isOpen ? "rotate-180" : ""
                    }`}
                />
            </button>

            {isOpen && (
                <div className="absolute z-50 w-full mt-2 py-2 bg-surface border border-surface-light rounded-xl shadow-xl">
                    {allowClear && value && (
                        <button
                            onClick={() => {
                                onChange(null);
                                setIsOpen(false);
                            }}
                            className="w-full px-4 py-2 text-left text-gray-400 hover:bg-surface-light transition-colors"
                        >
                            Effacer la sélection
                        </button>
                    )}
                    {options.map((option) => (
                        <button
                            key={option.value}
                            onClick={() => {
                                onChange(option.value);
                                setIsOpen(false);
                            }}
                            className={`
                w-full flex items-center gap-2 px-4 py-2 text-left transition-colors
                ${
                    option.value === value
                        ? "bg-primary/20 text-primary"
                        : "text-white hover:bg-surface-light"
                }
              `}
                        >
                            {option.icon}
                            {option.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
