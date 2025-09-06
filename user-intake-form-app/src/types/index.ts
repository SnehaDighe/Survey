export interface DemographicInfo {
  name: string;
  age: number;
  gender: string;
  address: string;
}

export interface HealthInfo {
  allergies: string[];
  medications: string[];
  medicalConditions: string[];
}

export interface FinancialInfo {
  income: number;
  expenses: number;
  savings: number;
}

export interface UserIntakeForm {
  demographic: DemographicInfo;
  health: HealthInfo;
  financial: FinancialInfo;
}