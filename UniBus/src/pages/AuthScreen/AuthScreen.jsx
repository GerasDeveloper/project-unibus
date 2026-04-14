import { Link, useNavigate } from "react-router-dom"
import imgBackground from "../../assets/img/background.png"
import Button from "../../components/ui/Button/Button"

//Icons
import { FaArrowRight } from "react-icons/fa";

export default function AuthScreen() {
    const navigate = useNavigate();


    return (
        <>
            <div className="min-h-screen bg-background flex flex-col lg:flex-row">
                <div className="relative w-full h-screen lg:w-1/2">
                    <img
                        src={imgBackground}
                        className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-black/50"></div>

                    <div className="absolute inset-0 flex flex-col justify-center items-center px-6 lg:px-40">

                        <h1 className="text-2xl lg:text-4xl font-bold text-white mt-60 lg:mt-0">
                            Comece sua jornada universitária com transporte organizado.
                        </h1>

                        <p className="mt-4 text-sm lg:text-2xl text-gray-300 mb-10">
                            Encontre rotas de ônibus, reserve sua vaga e acompanhe em tempo real.
                        </p>


                        <div className="lg:hidden md:mt-10 flex flex-col justify-center items-center">
                            <Button onClick={() => {navigate("/login")}}>Entrar</Button>

                            <div className="w-full max-w-sm flex items-center my-6">
                                <div className="flex-1 h-px bg-gray-400"></div>
                                <span className="mx-3 text-gray-400 text-sm">ou</span>
                                <div className="flex-1 h-px bg-gray-400"></div>
                            </div>

                            <Link 
                            to={"/register"}
                            className="flex items-center gap-2 text-white font-bold">
                                Criar conta <FaArrowRight color="#7128C3" />
                            </Link>
                        </div>


                    </div>
                </div>

                <div className="hidden lg:flex w-1/2 items-center justify-center">

                    <div className="w-full max-w-md bg-bg-secundary p-8 rounded-3xl flex flex-col items-center">

                        <h2 className="text-3xl text-white font-semibold mb-8">
                            Bem-vindo de volta
                        </h2>

                        <div className="flex flex-col px-5 md:px-50 lg:px-10">
                            <Button onClick={() => {navigate("/login")}}>Entrar</Button>
                        </div>

                        <div className="w-full flex items-center my-6">
                            <div className="flex-1 h-px bg-gray-500"></div>
                            <span className="mx-4 text-gray-500">ou</span>
                            <div className="flex-1 h-px bg-gray-500"></div>
                        </div>

                        <Link 
                        to={"/register"}
                        className="flex items-center gap-2 text-white font-bold">
                            Criar conta <FaArrowRight color="#7128C3"/>
                        </Link>

                    </div>
                </div>
            </div>
        </>
    )
}