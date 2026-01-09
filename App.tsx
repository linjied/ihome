
import React, { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import RoomControl from './components/RoomControl';
import AIAssistant from './components/AIAssistant';
import SecurityCenter from './components/SecurityCenter';
import { ViewType, Device } from './types';
import { INITIAL_DEVICES } from './constants';
import { Bell, Search, User } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [devices, setDevices] = useState<Device[]>(INITIAL_DEVICES);

  const toggleDevice = useCallback((id: string) => {
    setDevices(prev => prev.map(d => 
      d.id === id ? { ...d, status: d.status === 'on' ? 'off' : 'on' } : d
    ));
  }, []);

  const executeActions = useCallback((actions: any[]) => {
    setDevices(prev => {
      const newDevices = [...prev];
      actions.forEach(action => {
        const index = newDevices.findIndex(d => d.id === action.deviceId);
        if (index !== -1) {
          newDevices[index] = {
            ...newDevices[index],
            status: action.status as 'on' | 'off',
            value: action.value !== undefined ? action.value : newDevices[index].value
          };
        }
      });
      return newDevices;
    });
  }, []);

  const getViewTitle = (view: ViewType) => {
    switch (view) {
      case 'dashboard': return '控制面板';
      case 'rooms': return '房间管理';
      case 'energy': return '能源监控';
      case 'security': return '安全中心';
      case 'ai': return 'AI 助手';
      default: return '智家 Pro';
    }
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard devices={devices} onToggle={toggleDevice} />;
      case 'rooms':
        return <RoomControl devices={devices} onToggle={toggleDevice} />;
      case 'ai':
        return <AIAssistant devices={devices} onExecuteActions={executeActions} />;
      case 'security':
        return <SecurityCenter />;
      case 'energy':
        return <div className="p-12 text-center text-slate-400">能源分析模块即将上线...</div>;
      default:
        return <Dashboard devices={devices} onToggle={toggleDevice} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      <Sidebar currentView={currentView} setView={setCurrentView} />

      <main className="flex-1 ml-64 p-8 lg:p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {getViewTitle(currentView)}
            </h2>
            <p className="text-slate-500 font-medium">欢迎回来，管家。家中的一切运行良好。</p>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="搜索设备或场景..." 
                className="bg-white border border-slate-100 rounded-xl py-3 pl-12 pr-6 text-sm text-slate-600 shadow-sm focus:ring-2 focus:ring-indigo-500/10 outline-none w-64 transition-all"
              />
            </div>
            
            <button className="relative p-3 bg-white border border-slate-100 rounded-xl text-slate-500 hover:text-indigo-600 shadow-sm transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>

            <div className="flex items-center gap-3 p-1.5 pl-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
              <span className="text-sm font-bold text-slate-700">超级管理员</span>
              <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600">
                <User className="w-5 h-5" />
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-[1400px] mx-auto">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
