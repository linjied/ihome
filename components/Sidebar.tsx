
import React from 'react';
import { LayoutDashboard, Bed, Zap, ShieldCheck, Cpu, Settings } from 'lucide-react';
import { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const menuItems = [
    { id: 'dashboard' as ViewType, icon: LayoutDashboard, label: '控制面板' },
    { id: 'rooms' as ViewType, icon: Bed, label: '房间管理' },
    { id: 'energy' as ViewType, icon: Zap, label: '能源监控' },
    { id: 'security' as ViewType, icon: ShieldCheck, label: '安全中心' },
    { id: 'ai' as ViewType, icon: Cpu, label: 'AI 助手' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-slate-200 p-6 flex flex-col z-20">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
          <Cpu className="text-white w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-slate-800">智家<span className="text-indigo-600">Pro</span></h1>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
              currentView === item.id
                ? 'bg-indigo-50 text-indigo-600 shadow-sm'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-slate-100">
        <button className="w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:text-slate-700 rounded-xl">
          <Settings className="w-5 h-5" />
          <span className="font-medium">系统设置</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
