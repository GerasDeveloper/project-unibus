import { Link } from "react-router-dom";
import { useState } from "react";

//Icons
import { IoMdMenu, IoMdClose } from "react-icons/io";

export default function SideBar({open, setOpen}) {

    return (
        <>
            {open && (
                <div 
                    className="fixed inset-0 bg-background z-40 lg:hidden"
                    onClick={() => setOpen(false)}
                >

                    <aside 
                        className={`fixed top-0 left-0  h-screen w-65 z-50 bg-bg-secundary
                            border-r  border-lilaz-claro transform transition-transform duration-300
                            ${open ? "translate-x-0" : "-translate-x-full"} rounded-r-2xl
                            lg:static lg:translate-x-0
                            `}>
                        <button
                            className="px-50 py-6 lg:hidden"
                            onClick={() => setOpen(false)}
                        >
                            <IoMdClose size={30} color="#FFF"/>
                        </button>

                        <nav className="flex flex-col gap-7 text-white justify-center mt-40
                            items-center font-semibold
                        ">
                            <Link to={"/dashboard"}>Home</Link>
                            <Link to={"/rotes"}>Rotas</Link>
                            <Link to={"/minhas-rotas"}>Minhas Rotas</Link>
                        </nav>

                    </aside>

                </div>
            )}
        </>
    )
}