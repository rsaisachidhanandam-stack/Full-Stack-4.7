import React from 'react';
import { PlusCircle, LayoutGrid } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = ({ title = "Content Studio", subtitle = "Manage and view your creations" }) => {
  return (
    <header className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6 bg-gray-900/50 backdrop-blur-3xl p-8 rounded-[30px] border border-white/5">
      <div>
        <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
           <LayoutGrid className="w-10 h-10 text-indigo-400" />
           {title}
        </h1>
        <p className="text-gray-400 font-medium">{subtitle}</p>
      </div>
      
      <Link 
        to="/create" 
        className="flex items-center gap-2 px-8 py-4 bg-white text-black font-black rounded-2xl hover:bg-gray-200 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-white/5"
      >
        <PlusCircle className="w-5 h-5" />
        NEW POST
      </Link>
    </header>
  );
};

export default Header;
