import { useEffect, useState, useRef } from "react";
import Card from "../../components/ui/Card/Card.jsx";
import SelectFaculty from "../../components/ui/Select/SelectFaculty.jsx";
import { getRoutes } from "../../services/routeServices.js";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function Dashboard() {

    const [routes, setRoutes] = useState([]);

    useEffect(() => {
        async function fetchData() {
            const data = await getRoutes();
            setRoutes(data);
        }
        fetchData();
    }, []);

    const scrollRef = useRef(null);

    const scrollLeft = () => {
        scrollRef.current.scrollBy({
            left: -300,
            behavior: "smooth"
        });
    }
    const scrollRight = () => {
        scrollRef.current.scrollBy({
            left: 300,
            behavior: "smooth"
        })
    }

    return (
        <div className="bg-background w-screen h-full flex flex-col">

            <main className="px-5 py-22 flex flex-col gap-5 lg:px-55">
                <h1 className="text-white font-semibold text-2xl lg:mt-12 lg:text-3xl">Olá, Geraldo Oliveira</h1>
                <Card
                    Viagem={"Quixada -> Acopiara"}
                    Faculdade={"FASC"}
                    Data={"Hoje - 18:00"}
                    Motorista={"Rafael Santos"}
                />

                <section className="flex flex-col">
                    <div className="w-full border-b-2 flex items-center lg:py-2 lg:gap-230 border-text-secondary/60">
                        <h2 className="w-full text-lg
                    lg:text-3xl font-semibold text-white mt-2">
                            Rotas disponiveis
                        </h2>
                        <SelectFaculty />
                    </div>

                    <div className="relative">
                        <button
                            onClick={scrollLeft}
                            className="hidden lg:flex absolute -left-16 top-1/2 -translate-y-1/2 z-10
                            w-15 h-1/2 rounded-full bg-bg-secundary border border-lilaz-claro items-center justify-center">
                            <FaArrowLeft size={20} color="#FFF" />
                        </button>
                        <div ref={scrollRef} className="flex gap-4 mt-4 overflow-x-auto scroll-smooth no-scrollbar">
                            {routes === 0 ? (
                                <p className="text-white font-medium">Nenhuma rota disponível.</p>
                            ) : (
                                routes.map((route) => (
                                    <Card
                                        key={route.id}
                                        Saida={route.saida}
                                        Destino={route.destino}
                                        Faculdade={route.faculdade}
                                        Vagas={`${route.vagas} vagas`}
                                        Data={route.data}
                                        Motorista={route.motorista}
                                    />
                                ))
                            )};
                        </div>
                        <button
                            onClick={scrollRight}
                            className="hidden lg:flex absolute -right-16 top-1/2 -translate-y-1/2 z-10
                                w-15 h-1/2 rounded-full bg-bg-secundary border border-lilaz-claro items-center justify-center
                            ">
                            <FaArrowRight size={20} color="#FFF" />
                        </button>
                    </div>
                </section>
            </main>

        </div>
    )
}