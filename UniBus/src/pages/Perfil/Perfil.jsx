import { useNavigate } from "react-router-dom"
import Avatar from "../../assets/svg/Avatar.svg"

export default function Perfil() {

    const navigate = useNavigate();

    return (
        <>
            <div className="w-screen h-screen bg-background
                flex justify-center items-center">
                <div className="w-full h-[70%] mt-auto lg:mt-0 lg:w-1/3 rounded-t-2xl lg:rounded-2xl
                    bg-bg-secundary border border-text-secondary flex flex-col
                    justify-center items-center">

                    <img src={Avatar} alt="imagem de perfil" className="-mt-25 lg:mt-0 mb-4" />

                    <div className="text-center border-b-2 border-text-secondary/50 w-[90%] mb-4">
                        <h1 className="text-[1.4rem] font-semibold text-white">
                            Geraldo Oliveira
                        </h1>
                        <p className="text-lg text-lilaz-claro font-medium lg:mb-5">Estudante</p>
                    </div>

                    <h2 className="text-white text-lg font-semibold">Dados Pessoais:</h2>

                    <div className="flex flex-col w-[90%] gap-3 mb-5">
                        <div className="flex flex-col">
                            <label className="text-lg text-[#D9D9D9] font-medium">
                                Nome:
                            </label>
                            <input type="text" placeholder="Geraldo Oliveira" disabled
                                className="w-full p-3 border border-text-secondary rounded-lg text-[#D9D9D9]
                                font-medium"
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="text-lg text-[#D9D9D9] font-medium">
                                E-mail:
                            </label>
                            <input type="text" placeholder="Geraldo Oliveira" disabled
                                className="w-full p-3 border border-text-secondary rounded-lg text-[#D9D9D9]
                                font-medium"
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="text-lg text-[#D9D9D9] font-medium">
                                Telefone:
                            </label>
                            <input type="text" placeholder="Geraldo Oliveira" disabled
                                className="w-full p-3 border border-text-secondary rounded-lg text-[#D9D9D9]
                                font-medium"
                            />
                        </div>
                    </div>

                    <div className="flex gap-5 w-[90%] justify-center items-center">
                        <button className="w-1/2 bg-linear-to-r from-[#6F0CB1] to-[#7a1ea4]
                            text-white font-medium cursor-pointer py-3 md:py-4 rounded-2xl shadow-none">
                            Atualizar senha
                        </button>

                        <button 
                        onClick={() => navigate("/")}
                        className="w-1/2 bg-linear-to-r from-[#cf1323] to-[#de143d]
                            text-white font-medium cursor-pointer py-3 md:py-4 rounded-2xl shadow-none">
                            Sair
                        </button>
                    </div>



                </div>
            </div>
        </>
    )
}