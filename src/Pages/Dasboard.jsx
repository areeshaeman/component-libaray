import React from "react";
import Card from "../components/Card";
import { Package, ShoppingCart, BarChart3, Boxes } from "lucide-react";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="flex   bg-[#070617] ">
        <Sidebar/>

        <div className="ml-60 bg-[#070617]  h-auto">
            <Outlet/>
          
        </div>

    </div>
  );
};

export default Dashboard;
