// VIN (Vehicle Identification Number) Types
export interface VinDetails {
  id: string;
  vin: string;
  make: string;
  model: string;
  year: number;
  color: string;
  mileage: number;
  owner: {
    id: string;
    name: string;
    email: string;
  };
  maintenanceHistory: MaintenanceRecord[];
  createdAt: Date;
  updatedAt: Date;
}

export interface MaintenanceRecord {
  id: string;
  date: Date;
  type: 'oil_change' | 'inspection' | 'repair' | 'other';
  description: string;
  cost: number;
  mileageAtService: number;
}

export interface VinQueryParams {
  vin: string;
  includeHistory?: boolean;
}

export interface VinListResponse {
  vins: VinDetails[];
  total: number;
  page: number;
  pageSize: number;
}
