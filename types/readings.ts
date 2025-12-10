export interface Reading {
  id: string;
  voltage: number;
  polymerType: string;
  concentration: number;
  timestamp: Date;
}

export interface ThingSpeakResponse {
  channel: {
    id: number;
    name: string;
  };
  feeds: Array<{
    created_at: string;
    entry_id: number;
    field1?: string;
    field2?: string;
    field3?: string;
  }>;
}

export interface AppSettings {
  mockMode: boolean;
  refreshInterval: number;
}
