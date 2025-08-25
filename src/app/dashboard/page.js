'use client';
import {React, useState} from "react";
import Sidebar from "../../../components/Sidebar";
import Header from "../../../components/Header";
import Dashboard from "../../../components/Dashboard";
import Projects from "../../../components/Projects"; 
import ListInterns from "../../../components/ListInterns";
import Deadlines from "../../../components/Deadlines";
export default function DashboardPage() {
     const [activeComponent, setActiveComponent] = useState("Dashboard");
     const [sidebarOpen, setSidebarOpen] = useState(false);
     const toggleSidebar = () => {
        setSidebarOpen((prev) => !prev);
     }
    const rendreContent = () => {
        switch (activeComponent) {
            case 'Interships':
            return <Projects/>;
            case 'Interns':
                return<ListInterns />;
            case 'Deadlines':
                return <Deadlines/>;
           
                default: 
                return <Dashboard/>
        }
    };
return(
   
<div className="container-wraper" style={{display:"flex"}}>
    <Sidebar open={sidebarOpen} 
    onClose={() => setSidebarOpen(false)} 
    onSelect={setActiveComponent}/>
    <div style={{ flex:1 }}>
    <Header toggleSidebar={toggleSidebar}/>
        {rendreContent()}
    </div>
</div>
);
}
