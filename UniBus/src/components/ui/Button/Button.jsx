export default function Button({ children, onClick }) {
    return (
        <button
            onClick={onClick}
            className="bg-linear-to-r from-[#6F0CB1] to-[#4E0A6D] w-full px-8 lg:px-30
          text-white text-lg font-medium cursor-pointer py-3 md:py-4 rounded-2xl shadow-none"
        >
            {children}
        </button>
    )
}