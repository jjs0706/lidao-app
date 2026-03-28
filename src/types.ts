export interface Record {
  id: string;
  date: string;
  time: string;
  emotion: number;
  tags: string[];
  note: string;
  physicalSignals?: string[];
  crisisLevel?: string;
  photos?: string[];
  voiceMemo?: string;
}

export const STORAGE_KEY = 'lidao_records';

export const getRecords = (): Record[] => {
  const recordsStr = localStorage.getItem(STORAGE_KEY);
  if (recordsStr) {
    return JSON.parse(recordsStr);
  }
  return [];
};

export const saveRecords = (records: Record[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
};

export const addRecord = (record: Record): void => {
  const records = getRecords();
  records.unshift(record);
  saveRecords(records);
};

export const updateRecord = (id: string, updatedRecord: Partial<Record>): void => {
  const records = getRecords();
  const index = records.findIndex(r => r.id === id);
  if (index !== -1) {
    records[index] = { ...records[index], ...updatedRecord };
    saveRecords(records);
  }
};

export const deleteRecord = (id: string): void => {
  const records = getRecords();
  const filteredRecords = records.filter(r => r.id !== id);
  saveRecords(filteredRecords);
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
