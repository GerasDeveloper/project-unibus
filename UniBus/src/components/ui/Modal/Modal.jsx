export default function FilterModal({open, onClose, children}) {

    if (!open) return null;

    return (
        <>
            <div className="fixed inset-0 bg-black/50
            bg-opacity-50 flex justify-center items-center w-screen h-screen md:w-auto md:h-auto "
            onClick={onClose}
            >
                <div
                    className="bg-bg-secundary w-screen h-screen md:w-auto md:h-auto 
                    rounded-2xl border-2 border-lilaz-claro flex flex-col justify-center items-center p-5 lg:p-10"
                    onClick={(e) => e.stopPropagation()}
                >
                    {children}
                </div>
            </div>
        </>
    )
}