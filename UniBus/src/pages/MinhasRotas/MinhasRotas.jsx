import CardProxViagem from "../../components/ui/Card/CardProxViagem";

export default function MinhasRotas() {
    return (
        <>
            <div className="w-full h-full bg-background flex items-center justify-center flex-col">
                <CardProxViagem 
                saida="São Paulo" 
                destino="Rio de Janeiro" 
                Faculdade={"FASC"}
                Data={"Hoje"}
                Hora={"17:00"}
                Motorista={"João Silva"}
                />
            </div>
        </>
    )
}