import imgBus from "../../../assets/svg/Bus.svg"
import Button from "../Button/Button.jsx"

export default function Card({Viagem, Faculdade, Data, Motorista}){
    return (
        <>
            <div className="bg-[#1E293B] flex flex-col border border-text-secondary gap-2 rounded-2xl
                lg:w-[40%]
            ">
                <div className="w-full px-3 py-2 flex gap-5 text-center items-center border-b border-text-secondary">
                    <img src={imgBus} alt="icon bus.svg" />
                    <h2 className="text-white font-semibold text-lg">Próxima viagem</h2>
                </div>
                <div className="flex flex-col px-2 py-2 gap-3">
                    <div className="px-2 flex flex-col gap-1">
                        <h2 className="text-white text-[1.3em] font-semibold">{Viagem}</h2>
                        <p className="text-lilaz-claro text-md font-medium">Faculdade: {Faculdade}</p>
                        <p className="text-md text-text-secondary font-medium">{Data}</p>
                        <p className="text-md text-text-secondary font-medium">Motorista {Motorista}</p>
                    </div>
                    <Button>Status: confirmado</Button>
                </div>
            </div>
        </>
    )
}