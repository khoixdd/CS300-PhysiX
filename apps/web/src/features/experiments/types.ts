export type GradeLevel = 'Grade 10' | 'Grade 11' | 'Grade 12';
export type TopicCategory = 'All' | 'Mechanics' | 'Thermodynamics' | 'Optics' | 'Electricity';

export interface ExperimentMetadata {
  id: string;
  title: string;
  gradeLevel: GradeLevel;
  topic: TopicCategory;
  shortDescription: string;
  difficulty: number;
  learningObjectives: string[];
  includedApparatus: string[];
}

export interface MeasurementRecord {
  trialNumber: number;
  length: number;
  mass: number;
  measuredPeriod: number;
  theoreticalPeriod: number;
  errorPercentage: number;
  timestamp: number;
}

export interface GraphDataPoint {
  time: number;
  angle: number;
  kineticEnergy?: number;
  potentialEnergy?: number;
}

export interface ApparatusItem {
  id: string;
  name: string;
  category: 'Supports' | 'Masses' | 'Sensors' | 'Optics';
  icon: string;
  x: number;
  y: number;
  rotation: number;
}
