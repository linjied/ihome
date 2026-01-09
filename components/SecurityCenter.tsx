
import React from 'react';
import { Camera, Shield, Bell, Lock } from 'lucide-react';

const SecurityCenter: React.FC = () => {
  const alerts = [
    { time: '上午 10:45', event: '正门已由 John 开启', type: 'info' },
    { time: '上午 08:20', event: '花园检测到不明移动', type: 'warning' },
    { time: '上午 07:00', event: '夜间模式已自动解除', type: 'info' },
  ];

  return (
    <div className="space-y-8 animate-in zoom-in-95 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-indigo-600 p-8 rounded-3xl text-white flex justify-between items-center shadow-lg shadow-indigo-100">
          <div>
            <p className="text-indigo-100 mb-1">系统状态</p>
            <h2 className="text-2xl font-bold">已布防且安全</h2>
          </div>
          <Shield className="w-12 h-12 text-indigo-200 opacity-50" />
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-100 flex justify-between items-center shadow-sm">
          <div>
            <p className="text-slate-400 mb-1">门锁状态</p>
            <h2 className="text-2xl font-bold text-slate-800">4 / 4 已锁定</h2>
          </div>
          <Lock className="w-10 h-10 text-slate-200" />
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-100 flex justify-between items-center shadow-sm">
          <div>
            <p className="text-slate-400 mb-1">未读通知</p>
            <h2 className="text-2xl font-bold text-slate-800">3 条新提醒</h2>
          </div>
          <div className="relative">
            <Bell className="w-10 h-10 text-slate-200" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-slate-800 px-2">实时监控</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative group rounded-3xl overflow-hidden aspect-video bg-slate-900 border border-slate-800">
              <img src="https://picsum.photos/400/225?random=1" className="w-full h-full object-cover opacity-60 transition-opacity group-hover:opacity-100" />
              <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1 rounded-lg">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span className="text-white text-xs font-medium uppercase tracking-wider">玄关门口</span>
              </div>
            </div>
            <div className="relative group rounded-3xl overflow-hidden aspect-video bg-slate-900 border border-slate-800">
              <img src="https://picsum.photos/400/225?random=2" className="w-full h-full object-cover opacity-60 transition-opacity group-hover:opacity-100" />
              <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1 rounded-lg">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span className="text-white text-xs font-medium uppercase tracking-wider">后院围栏</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <h2 className="text-xl font-bold text-slate-800 mb-6">安全日志</h2>
          <div className="space-y-6">
            {alerts.map((alert, i) => (
              <div key={i} className="flex gap-4 items-start pb-6 border-b border-slate-50 last:border-0 last:pb-0">
                <div className={`p-2 rounded-lg mt-1 ${alert.type === 'warning' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'}`}>
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-700">{alert.event}</p>
                  <p className="text-xs text-slate-400">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityCenter;
