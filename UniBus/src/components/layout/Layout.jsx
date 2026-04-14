import { Outlet } from "react-router-dom";
import Header from "./Header/Header";
import SideBar from "./SideBar/SideBar";
import { useState } from "react";

export default function Layout() {
    const [open, setOpen] = useState(false);
    return (
        <>
            <div className="min-h-screen flex flex-col">

                <Header setOpen={setOpen} UserName={"Geraldo Pinho"} cargo={"Estudante"}/>

                <div className="flex flex-1">
                    <SideBar open={open} setOpen={setOpen}/>

                    <main className="flex-1 m-0">
                        <Outlet />
                    </main>
                </div>

            </div>
        </>
    )
}