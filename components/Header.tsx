import React from 'react';
import { Sprout } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-5xl">
        <div className="flex items-center space-x-2">
          <div className="bg-leaf-100 p-2 rounded-lg">
            <Sprout className="w-6 h-6 text-leaf-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">FloraGuard</h1>
            <p className="text-xs text-gray-500 font-medium">AI Plant Doctor</p>
          </div>
        </div>
        <nav>
          <a href="#" className="text-sm font-medium text-gray-600 hover:text-leaf-600 transition-colors">
            About
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;