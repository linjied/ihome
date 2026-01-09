
export enum DeviceType {
  LIGHT = 'LIGHT',
  AC = 'AC',
  SECURITY = 'SECURITY',
  PLUG = 'PLUG',
  CAMERA = 'CAMERA',
}

export interface Device {
  id: string;
  name: string;
  type: DeviceType;
  room: string;
  status: 'on' | 'off';
  value?: number; // brightness, temperature, etc.
}

export interface EnergyData {
  time: string;
  usage: number;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export type ViewType = 'dashboard' | 'rooms' | 'energy' | 'security' | 'ai';
