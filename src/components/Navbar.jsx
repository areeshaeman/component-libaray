import { Search, Bell, Sun } from "lucide-react";
import { Link } from "react-router-dom";

const Topbar = () => {
  return (
    <div className="w-full flex justify-between items-center p-2 bg-[#070617]   shadow-[0_0px_40px_rgba(0,0,0,0.60)]   text-white border-b-1 border-white-500  fixed w-full  z-10">
      <h1 className="text-xl font-semibold">ComponentVault</h1>

      <div className="flex items-center gap-4">
       
        <Link to={'/dashboard'}>Docs</Link>
        <Sun className="cursor-pointer" />
        <Bell className="cursor-pointer" />

        <img
          src="https://i.pravatar.cc/40"
          className="w-10 h-10 rounded-full"
          alt="profile"
        />
      </div>
    </div>
  );
};

export default Topbar;
