import { Link, useNavigate } from "react-router-dom";
import Input from "../../../components/ui/Input/Input";
import Button from "../../../components/ui/Button/Button";

//Icons
import { FaArrowLeft, FaLock, FaUser } from "react-icons/fa";
import { MdAlternateEmail } from "react-icons/md";
import { BsFillTelephoneFill } from "react-icons/bs";

export default function Register() {

    const navigate = useNavigate();

    return (
        <main className="bg-background min-h-screen flex lg:items-center lg:justify-center">

            <div className="w-full lg:max-w-5xl lg:flex lg:bg-bg-secundary lg:rounded-3xl lg:shadow-xl overflow-hidden">

                <div className="hidden lg:flex w-1/2 flex-col justify-center p-10 lg:-mt-50">

                    <Link to="/" className="mb-6 lg:py-10">
                        <FaArrowLeft className="text-white" size={24} />
                    </Link>

                    <h1 className="text-white text-3xl font-semibold mb-4">
                        Crie sua conta
                    </h1>

                    <p className="text-text-secondary">
                        Cadastre-se para acessar o sistema de transporte universitário.
                    </p>

                </div>

                <div className="w-full lg:w-1/2 flex flex-col justify-center">

                    <div className="w-full bg-bg-secundary rounded-bl-3xl shadow-lg lg:hidden">
                        <div className="w-full flex flex-col justify-center">
                            <Link to={"/"} className="px-5 py-7">
                                <FaArrowLeft color="#FFF" size={30} />
                            </Link>

                            <h1 className="text-white text-2xl px-5 py-5 font-semibold">
                                Criar conta
                            </h1>
                        </div>
                    </div>

                    <div className="p-5 py-10 mb-10 flex flex-col gap-5 md:p-50 lg:p-10">
                        <Input placeholder="Nome" icon={<FaUser />} />
                        <Input placeholder="E-mail" icon={<MdAlternateEmail />} />
                        <Input placeholder="Telefone" icon={<BsFillTelephoneFill />} />
                        <Input type="password" placeholder="Senha" icon={<FaLock />} />
                        <Input type="password" placeholder="Confirmar senha" icon={<FaLock />} />
                    </div>

                    <div className="flex flex-col px-5 md:px-50 lg:px-10 pb-6">

                        <Button onClick={() => {navigate("/home")}}>Cadastrar-se</Button>

                        <p className="text-sm text-text-secondary text-center mt-4">
                            Já tem uma conta?{" "}
                            <Link
                                to="/login"
                                className="text-[#892EC5] font-semibold"
                            >
                                Entrar
                            </Link>
                        </p>

                    </div>

                </div>
            </div>
        </main>
    )
}