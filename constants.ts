
import { Device, DeviceType, EnergyData } from './types';

export const INITIAL_DEVICES: Device[] = [
  { id: '1', name: '客厅顶灯', type: DeviceType.LIGHT, room: '客厅', status: 'on', value: 80 },
  { id: '2', name: '全屋变频空调', type: DeviceType.AC, room: '客厅', status: 'on', value: 24 },
  { id: '3', name: '厨房氛围灯', type: DeviceType.LIGHT, room: '厨房', status: 'off' },
  { id: '4', name: '主卧阅读灯', type: DeviceType.LIGHT, room: '卧室', status: 'off' },
  { id: '5', name: '智能热水器', type: DeviceType.PLUG, room: '浴室', status: 'off' },
  { id: '6', name: '门禁监控摄像头', type: DeviceType.CAMERA, room: '玄关', status: 'on' },
];

export const MOCK_ENERGY_DATA_TODAY: EnergyData[] = [
  { time: '00:00', usage: 1.2 },
  { time: '04:00', usage: 0.8 },
  { time: '08:00', usage: 3.5 },
  { time: '12:00', usage: 2.1 },
  { time: '16:00', usage: 4.8 },
  { time: '20:00', usage: 5.2 },
  { time: '23:59', usage: 1.5 },
];

export const MOCK_ENERGY_DATA_WEEK: EnergyData[] = [
  { time: '周一', usage: 12.5 },
  { time: '周二', usage: 10.8 },
  { time: '周三', usage: 15.2 },
  { time: '周四', usage: 14.1 },
  { time: '周五', usage: 18.5 },
  { time: '周六', usage: 22.0 },
  { time: '周日', usage: 19.5 },
];

export const MOCK_ENERGY_DATA_MONTH: EnergyData[] = [
  { time: '第1周', usage: 85 },
  { time: '第2周', usage: 92 },
  { time: '第3周', usage: 78 },
  { time: '第4周', usage: 95 },
];

export const ROOMS = ['客厅', '厨房', '卧室', '浴室', '玄关'];
