export default function SelectFaculty({value, onChange}){
    return (
        <>
            <div className="w-full flex flex-col gap-2">
                <select  
                    value={value}
                    onChange={onChange}
                    className="w-45 h-11 px-4 rounded-xl bg-bg-secundary text-text-secondary
                        border border-text-secondary/50 outline-none focus:border-[#892EC5]" 
                >
                    <option value="" disabled>
                        Faculdade:
                    </option>
                    <option value="FASC">FASC</option>
                    <option value="UFC">UFC-Quixadá</option>
                    <option value="UECE">UECE</option>
                    <option value="UNIFIC">UNIFIC</option>
                </select>
            </div>
        </>
    )
}