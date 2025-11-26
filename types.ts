export interface DiseaseAnalysis {
  is_plant: boolean;
  disease_name: string;
  confidence: number;
  description: string;
  symptoms: string[];
  causes: string[];
  organic_treatment: string[];
  chemical_treatment: string[];
  prevention: string[];
}

export interface AnalysisState {
  status: 'idle' | 'analyzing' | 'success' | 'error';
  data: DiseaseAnalysis | null;
  error: string | null;
  imagePreview: string | null;
}