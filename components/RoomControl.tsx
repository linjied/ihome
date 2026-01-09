
import React, { useState } from 'react';
import { Device, DeviceType } from '../types';
import { ROOMS } from '../constants';
import { Lightbulb, Wind, Camera, Power, Plus } from 'lucide-react';

interface RoomControlProps {
  devices: Device[];
  onToggle: (id: string) => void;
}

const RoomControl: React.FC<RoomControlProps> = ({ devices, onToggle }) => {
  const [selectedRoom, setSelectedRoom] = useState(ROOMS[0]);

  const filteredDevices = devices.filter(d => d.room === selectedRoom);

  const getIcon = (type: DeviceType, status: string) => {
    const color = status === 'on' ? 'text-indigo-600' : 'text-slate-400';
    switch (type) {
      case DeviceType.LIGHT: return <Lightbulb className={`w-6 h-6 ${color}`} />;
      case DeviceType.AC: return <Wind className={`w-6 h-6 ${color}`} />;
      case DeviceType.CAMERA: return <Camera className={`w-6 h-6 ${color}`} />;
      default: return <Power className={`w-6 h-6 ${color}`} />;
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
        {ROOMS.map(room => (
          <button
            key={room}
            onClick={() => setSelectedRoom(room)}
            className={`px-6 py-3 rounded-2xl whitespace-nowrap font-medium transition-all ${
              selectedRoom === room 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                : 'bg-white text-slate-500 hover:bg-slate-50'
            }`}
          >
            {room}
          </button>
        ))}
        <button className="p-3 rounded-2xl bg-white border border-dashed border-slate-300 text-slate-400 hover:border-indigo-400 hover:text-indigo-500">
          <Plus className="w-6 h-6" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredDevices.map(device => (
          <div 
            key={device.id}
            className={`p-6 rounded-3xl border transition-all ${
              device.status === 'on' 
                ? 'bg-white border-indigo-100 shadow-md' 
                : 'bg-slate-50 border-slate-100 grayscale-[0.5]'
            }`}
          >
            <div className="flex justify-between items-start mb-6">
              <div className={`p-4 rounded-2xl ${device.status === 'on' ? 'bg-indigo-50' : 'bg-slate-200'}`}>
                {getIcon(device.type, device.status)}
              </div>
              <button
                onClick={() => onToggle(device.id)}
                className={`w-14 h-8 rounded-full transition-colors relative ${device.status === 'on' ? 'bg-indigo-600' : 'bg-slate-300'}`}
              >
                <div className={`absolute top-1 left-1 bg-white w-6 h-6 rounded-full shadow-sm transition-transform ${device.status === 'on' ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>
            
            <h3 className="text-lg font-bold text-slate-800 mb-1">{device.name}</h3>
            <p className="text-slate-400 text-sm mb-4 capitalize">{device.status === 'on' ? '运行中' : '已关闭'}</p>

            {device.status === 'on' && device.value !== undefined && (
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-semibold text-slate-500">
                  <span>{device.type === DeviceType.AC ? '目标温度' : '亮度调节'}</span>
                  <span>{device.value}{device.type === DeviceType.AC ? '°C' : '%'}</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-indigo-600 h-full rounded-full transition-all" 
                    style={{ width: `${device.type === DeviceType.AC ? (device.value - 16) * 6.25 : device.value}%` }} 
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoomControl;
