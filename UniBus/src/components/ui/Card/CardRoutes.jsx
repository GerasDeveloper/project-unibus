import { FaArrowRight } from "react-icons/fa";
import Button from "../Button/Button";

export default function CardRoutes({Saida, Destino, Faculdade, Vagas, Data, Motorista}) {
    return (
        <>
            <div className="w-full bg-[#1E293B] rounded-2xl mt-5 flex flex-col
                justify-center items-center">
                <div className="flex text-[1.3rem] justify-center items-center gap-3 text-white
                font-semibold py-3">
                    {Saida} <FaArrowRight size={20} color="#FFF" /> {Destino}
                </div>
                <div className="grid grid-cols-2 gap-3 py-2">
                    <p className="text-lilaz-claro font-semibold text-md">Faculdade: {Faculdade}</p>
                    <p className="text-text-secondary font-semibold">Vagas: {Vagas}</p>
                    <p className="text-text-secondary font-medium">{Data}</p>
                    <p className="text-text-secondary font-medium">Motorista: {Motorista}</p>
                </div>
                <div className="mb-4 mt-5">
                    <Button children={"Status: selecionar"}/>
                </div>
            </div>
        </>
    )
}