export interface Member {
  id: string;
  member_id: string;
  name: string;
  age: number;
  mobile: string;
  valid_from: string;
  valid_until: string;
  status: 'active' | 'expired' | 'inactive';
}

export interface ScanLog {
  id: string;
  member_id: string;
  partner_id: string;
  scan_time: string;
  result: 'APPROVED' | 'EXPIRED' | 'INVALID' | 'INACTIVE';
}

export interface Partner {
  id: string;
  name: string;
  location: string;
}
