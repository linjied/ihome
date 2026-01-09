
import React, { useState, useMemo } from 'react';
import { Thermometer, Droplets, Sun, Wind, Power } from 'lucide-react';
import { Device, DeviceType } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MOCK_ENERGY_DATA_TODAY, MOCK_ENERGY_DATA_WEEK, MOCK_ENERGY_DATA_MONTH } from '../constants';

interface DashboardProps {
  devices: Device[];
  onToggle: (id: string) => void;
}

type TimeRange = 'today' | 'week' | 'month';

const Dashboard: React.FC<DashboardProps> = ({ devices, onToggle }) => {
  const [timeRange, setTimeRange] = useState<TimeRange>('today');

  const activeDevices = devices.filter(d => d.status === 'on').length;

  const currentEnergyData = useMemo(() => {
    switch (timeRange) {
      case 'week': return MOCK_ENERGY_DATA_WEEK;
      case 'month': return MOCK_ENERGY_DATA_MONTH;
      default: return MOCK_ENERGY_DATA_TODAY;
    }
  }, [timeRange]);

  const StatCard = ({ icon: Icon, label, value, unit, color }: any) => (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
      <div className="flex items-center gap-4 mb-3">
        <div className={`p-3 rounded-2xl ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <span className="text-slate-500 font-medium">{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-bold text-slate-800">{value}</span>
        <span className="text-slate-400 font-medium">{unit}</span>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={Thermometer} label="室内温度" value="23.5" unit="°C" color="bg-orange-500" />
        <StatCard icon={Droplets} label="相对湿度" value="48" unit="%" color="bg-blue-500" />
        <StatCard icon={Sun} label="当前光照" value="320" unit="lux" color="bg-yellow-500" />
        <StatCard icon={Power} label="活动设备" value={activeDevices} unit={`/ ${devices.length}`} color="bg-green-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold text-slate-800">能源消耗趋势</h2>
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as TimeRange)}
              className="bg-slate-50 border-none text-slate-500 text-sm rounded-lg px-3 py-2 outline-none cursor-pointer hover:bg-slate-100 transition-colors"
            >
              <option value="today">今天</option>
              <option value="week">本周</option>
              <option value="month">本月</option>
            </select>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={currentEnergyData}>
                <defs>
                  <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="time" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 12}} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 12}} 
                />
                <Tooltip 
                  labelFormatter={(label) => `周期: ${label}`}
                  formatter={(value: number) => [`${value.toFixed(1)} kWh`, '消耗量']}
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    fontSize: '14px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="usage" 
                  stroke="#4f46e5" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorUsage)" 
                  animationDuration={800}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <h2 className="text-xl font-bold text-slate-800 mb-6">快捷控制</h2>
          <div className="space-y-4">
            {devices.slice(0, 4).map(device => (
              <div key={device.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg ${device.status === 'on' ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-200 text-slate-400'}`}>
                    {device.type === DeviceType.LIGHT && <Sun className="w-5 h-5" />}
                    {device.type === DeviceType.AC && <Wind className="w-5 h-5" />}
                    {device.type === DeviceType.PLUG && <Power className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-700 text-sm">{device.name}</p>
                    <p className="text-xs text-slate-400">{device.room}</p>
                  </div>
                </div>
                <button
                  onClick={() => onToggle(device.id)}
                  className={`w-12 h-6 rounded-full transition-colors relative ${device.status === 'on' ? 'bg-indigo-600' : 'bg-slate-300'}`}
                >
                  <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${device.status === 'on' ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
