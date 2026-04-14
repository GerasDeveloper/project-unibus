import { useEffect, useState } from "react";
import CardRoutes from "../../components/ui/Card/CardRoutes.jsx";
import { getRoutes } from "../../services/routeServices.js";
import SelectFaculty from "../../components/ui/Select/SelectFaculty.jsx";
import Button from "../../components/ui/Button/Button.jsx";

// Icons
import { IoFilterSharp } from "react-icons/io5";
import FilterModal from "../../components/ui/Modal/Modal.jsx";
import { IoMdClose } from "react-icons/io";

export default function Rotas() {

    const [openModal, setOpenModal] = useState(false);
    const [routes, setRoutes] = useState();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            const date = await getRoutes();
            setRoutes(date);
            setLoading(false);
        }
        fetchData();
    }, []);

    return (
        <>
            <div className="bg-background w-screen h-screen flex justify-center 
                items-center flex-col gap-5"
            >

                <main className="w-full p-5 lg:p-20">

                    <div className="w-full border-b-2 flex items-center lg:p-2 lg:gap-220 border-text-secondary/60">
                        <h2 className="w-full text-lg lg:text-3xl font-semibold text-white mt-2">
                            Rotas Disponiveis:
                        </h2>

                        <button className="flex text-md lg:text-lg text-white gap-5 justify-center items-center
                            bg-linear-to-r from-[#6F0CB1] to-[#7a1ea4] py-2 px-4 lg:py-3 lg:px-5 mb-2 lg:mb-0 rounded-2xl cursor-pointer"
                            onClick={() => setOpenModal(true)}
                        >
                            Filtros
                            <IoFilterSharp size={25} color="#FFF" />
                        </button>
                    </div>

                    <section className="flex flex-col overflow-y-auto h-[65vh] mt-5 lg:mt-0 lg:-mb-5 lg:grid-cols-3 lg:overflow-hidden lg:grid lg:gap-5">
                        {loading ? (
                            <p className="text-white font-medium">Carregando...</p>
                        ) : routes.length === 0 ? (
                            <p className="text-white font-medium">Nenhuma rota disponível.</p>
                        ) : (
                            routes.map((route) => (
                                <CardRoutes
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
                    </section>

                    <FilterModal open={openModal} onClose={() => setOpenModal(false)}>

                        <button
                            className="absolute top-5 right-5 rounded-full p-2 bg-bg-secundary border border-lilaz-claro lg:hidden"
                            onClick={() => setOpenModal(false)}
                        >
                            <IoMdClose size={30} color="#FFF" />
                        </button>

                        <h2 className="text-2xl font-semibold text-center text-white">
                            Filtros:
                        </h2>

                        <div className="flex flex-col lg:grid lg:grid-cols-2 justify-center items-center gap-5
                         mt-10 w-full px-5 lg:px-15">

                            <div className="w-full flex flex-col gap-3">
                                <div className="flex flex-col gap-1">
                                    <label htmlFor="motorista" className="text-lg text-white">Motorista:</label>
                                    <input
                                        type="text"
                                        placeholder="Nome do motorista"
                                        className="w-full border border-white rounded-lg px-3 py-2 text-white"
                                    />
                                </div>

                                <div className="flex flex-col gap-1">
                                    <label htmlFor="faculdade" className="text-lg text-white">Faculdade:</label>
                                    <SelectFaculty />
                                </div>

                                <div className="flex flex-col gap-1">
                                    <label htmlFor="Data" className="text-lg text-white">Data:</label>
                                    <input
                                        type="date"
                                        className="w-full border border-white rounded-lg px-3 py-2 text-white"
                                    />
                                </div>
                            </div>

                            <div className="w-full flex flex-col gap-5">
                                <div className="flex flex-col gap-1">
                                    <label htmlFor="Saida" className="text-lg text-white">Saida:</label>
                                    <input
                                        type="text"
                                        placeholder="Saida"
                                        className="w-full border border-white rounded-lg px-3 py-2 text-white"
                                    />
                                </div>
                                <div className="flex flex-col gap-1 mb-20">
                                    <label htmlFor="Destino" className="text-lg text-white">Destino:</label>
                                    <input
                                        type="text"
                                        placeholder="Destino"
                                        className="w-full border border-white rounded-lg px-3 py-2 text-white"
                                    />
                                </div>
                            </div>
                            
                            <Button>
                                Aplicar Filtros
                            </Button>

                        </div>

                    </FilterModal>

                </main>

            </div>
        </>
    )
}