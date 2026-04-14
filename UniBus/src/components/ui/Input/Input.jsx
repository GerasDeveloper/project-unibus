import { useState } from "react";
import { FaEyeSlash, FaEye } from "react-icons/fa";

export default function Input({
    type = "text",
    placeholder,
    icon,
    value,
    onChange,
}) {

    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type == "password";

    return (
        <div className="w-full relative">

            {icon && (
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {icon}
                </div>
            )}

            <input
                type={isPassword && !showPassword ? "password" : "text"}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="w-full pl-10 pr-10 py-3 bg-background border-b-2 border-[#646971] text-text-secondary outline-none"
            />

            {isPassword && (
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
            )}
        </div>
    )

}