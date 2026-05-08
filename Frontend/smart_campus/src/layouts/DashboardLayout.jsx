import Sidebar from "../components/Sidebar";

export default function DashboardLayout({children}){

return(

<div className="flex bg-[#020617] text-white min-h-screen">

<Sidebar/>

<div className="flex-1 p-10">

{children}

</div>

</div>

)

}