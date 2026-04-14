import { useState } from "react";
import SideBar from "../SideBar/SideBar";
import { Link } from "react-router-dom";
import Logo from "../../../assets/svg/Logo.svg"
import { IoMdMenu } from "react-icons/io";
import imgPerfil from "../../../assets/svg/Avatar.svg"

export default function Header({ UserName, cargo, setOpen }) {

    return (
        <>
            <header className="bg-azul-escuro w-full h-20 lg:h-30 border-b-2 
            border-[#A9A9A9]/50 shadow-lg fixed flex justify-between items-center">

                <button className="lg:hidden ml-5" onClick={() => setOpen(true)}>
                    <IoMdMenu size={35} color="#FFF" />
                </button>

                <img src={Logo} alt="imagem logo da UniBus" className="hidden lg:block lg:ml-5" />

                <div className="hidden lg:block">
                    <nav className="flex gap-8 text-lg text-white font-medium
                    ">
                        <Link to={"/dashboard"}
                            className="relative px-3 py-2 text-white group">
                            Home

                            <span className="absolute left-0 bottom-0 w-0 h-1 bg-lilaz-claro 
                                transition-all duration-300 group-hover:w-full"></span>
                        </Link>

                        <Link to={"/rotes"}
                            className="relative px-3 py-2 text-white group">
                            Rotas


                            <span className="absolute left-0 bottom-0 w-0 h-1 bg-lilaz-claro 
                                transition-all duration-300 group-hover:w-full"></span>
                        </Link>

                        <Link to={"/minhas-rotas"}
                            className="relative px-3 py-2 text-white group">
                            Minhas Viagens

                            <span className="absolute left-0 bottom-0 w-0 h-1 bg-lilaz-claro 
                                transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                    </nav>
                </div>

                <Link
                    to={"/perfil"}
                    className="px-4 flex gap-4 items-center">
                    <div>
                        <h5 className="text-white text-[1.2rem] font-semibold">{UserName}</h5>
                        <p className="text-green-500 font-medium text-end">{cargo}</p>
                    </div>
                    <img src={imgPerfil} className="w-12 h-12 lg:w-15 lg:h-15 " />
                </Link>
            </header>
        </>
    )
}