import { FaArrowRight, FaCalendarAlt } from "react-icons/fa";
import { TbClockHour5Filled } from "react-icons/tb";
import { IoLocation } from "react-icons/io5";
import { BsPerson } from "react-icons/bs";
import IconBus from "../../../assets/svg/Bus.svg";
import  Button from "../Button/Button.jsx";

export default function CardProxViagem({saida, destino, Faculdade, Data, Motorista, Hora}) {
    return (
        <>
            <div className="w-auto lg:w-1/2 h-auto bg-linear-to-b to-[#191A78] from-[#15223F] flex flex-col gap-5 px-5 py-3 
                items-center justify-center border-2 rounded-2xl border-lilaz-claro">

                <div className="flex items-center gap-3 w-[90%] border-b-2 py-2 border-white">
                    <img src={IconBus} alt="icon bus" />
                    <h1 className="text-white text-lg lg:text-2xl font-bold">Próxima Viagem</h1>
                </div>

                <div className="flex flex-col gap-1 items-start w-[90%]">
                    <h2 className="flex w-70 lg:w-auto items-center gap-2 text-lg lg:text-2xl font-bold text-white">
                        {saida}
                        <FaArrowRight color="#FFF"/>
                        {destino}
                    </h2>

                    <p className="text-sm lg:text-lg flex text-lilaz-claro items-center gap-1 font-bold">
                        <IoLocation />
                        Faculdade: {Faculdade}
                    </p>
                    <p className="text-white text-sm lg:text-lg flex items-center gap-1">
                        <FaCalendarAlt />
                        {Data}</p>
                    <p className="text-white text-sm lg:text-lg flex items-center gap-1">
                        <TbClockHour5Filled />
                        {Hora}
                    </p>
                    <p className="text-white text-sm lg:text-lg flex items-center gap-1">
                        <BsPerson />
                        Motorista: {Motorista}
                    </p>
                </div>
                <div className="w-[90%]">
                    <Button variant="outline" className="text-lilaz-claro border-lilaz-claro">
                        Cancelar Reserva
                    </Button>
                </div>
            </div>
        </>
    )
}