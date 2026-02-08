import { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, leftIcon, rightIcon, className = "", ...props }, ref) => {
        return (
            <div className="w-full">
                {label && (
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                        {label}
                    </label>
                )}
                <div className="relative">
                    {leftIcon && (
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                            {leftIcon}
                        </span>
                    )}
                    <input
                        ref={ref}
                        className={`
              w-full px-4 py-3 bg-surface rounded-xl border border-surface-light
              text-white placeholder-gray-500
              focus:border-primary focus:ring-1 focus:ring-primary
              transition-all duration-200
              disabled:opacity-50 disabled:cursor-not-allowed
              ${leftIcon ? "pl-12" : ""}
              ${rightIcon ? "pr-12" : ""}
              ${error ? "border-error focus:border-error focus:ring-error" : ""}
              ${className}
            `}
                        {...props}
                    />
                    {rightIcon && (
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
                            {rightIcon}
                        </span>
                    )}
                </div>
                {error && <p className="mt-2 text-sm text-error">{error}</p>}
            </div>
        );
    }
);

Input.displayName = "Input";

export default Input;
