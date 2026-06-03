export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'member';
  active: boolean;
  lastSeen: string;
}

export interface Metric {
  label: string;
  value: number;
  delta: number;
}

export interface Alert {
  id: number;
  severity: 'low' | 'medium' | 'high';
  message: string;
  acknowledged: boolean;
}
