export interface DiseaseResult {
  id: string;
  disease_name: string;
  plant_type: string;
  confidence: number;
  description: string;
  causes: string[];
  symptoms: string[];
  remedies: string[];
  prevention: string[];
  severity: 'low' | 'medium' | 'high';
  image_url?: string;
}

export interface DetectionRequest {
  image_base64: string;
}

export interface DetectionResponse {
  success: boolean;
  result?: DiseaseResult;
  error?: string;
}
