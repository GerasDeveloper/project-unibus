import { Link, useNavigate } from "react-router-dom"
import Button from "../../../components/ui/Button/Button.jsx"

//Icons
import { FaArrowLeft, FaLock } from "react-icons/fa";
import { MdAlternateEmail } from "react-icons/md"
import Input from "../../../components/ui/Input/Input.jsx";
import { useState } from "react";
import { fakeLogin } from "../../../services/authServices.js";

export default function Login() {

    const navigate = useNavigate();
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    async function handleLogin() {
        setLoading(true)
        setError("")

        try {
            const res = await fakeLogin(email, password);

            localStorage.setItem("token", res.token);

            navigate("/dashboard", { replace: true });

        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    }


    return (
        <>
            <main className="bg-background min-h-screen w-full flex lg:items-center lg:justify-center">

                <div className="w-full lg:max-w-4xl lg:flex lg:bg-bg-secundary lg:rounded-3xl lg:shadow-xl overflow-hidden">

                    <div className="hidden lg:flex w-1/2 bg-bg-secundary flex-col lg:h-100 justify-center p-20">
                        <Link to={"/"}>
                            <FaArrowLeft className="text-white mb-10" size={24} />
                        </Link>

                        <h1 className="text-white text-3xl font-semibold mb-4">
                            Bem-vindo de volta
                        </h1>

                        <p className="text-text-secondary">
                            Entre para acessar o sistema de transporte
                        </p>
                    </div>

                    <div className="w-full lg:w-1/2 lg:mt-10">

                        <div className="w-full bg-bg-secundary rounded-bl-3xl shadow-lg lg:hidden">
                            <div className="w-full flex flex-col justify-center">
                                <Link to={"/"} className="px-5 py-7">
                                    <FaArrowLeft color="#FFF" size={30} />
                                </Link>

                                <h1 className="text-white text-2xl px-5 font-semibold">
                                    Bem-vindo de volta
                                </h1>

                                <p className="text-text-secondary px-5 py-3 text-md font-semibold">
                                    Entre para acessar o sistema de transporte
                                </p>
                            </div>
                        </div>

                        <div className="p-5 py-30 flex flex-col gap-5 md:p-50 lg:p-10">
                            <Input 
                            placeholder="E-mail" 
                            icon={<MdAlternateEmail />}
                            value={email} 
                            onChange={(e) => 
                                setEmail(e.target.value)}
                            />
                            <Input 
                            type="password" 
                            placeholder="Senha" 
                            icon={<FaLock />} 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}

                            />

                            <div className="flex gap-1 text-white font-medium">
                                <input type="checkbox"/>
                                <p>Lembrar-se</p>
                            </div>
                        </div>

                        <div className="flex flex-col px-5 md:px-50 lg:px-10">
                            <Button onClick={handleLogin}>
                                {loading ? "Entrando..." : "Entrar"}
                            </Button>
                            <p className="text-white font-medium text-end p-5">
                                Esqueceu a senha?
                            </p>
                        </div>

                    </div>
                </div>

            </main>
        </>
    )
}