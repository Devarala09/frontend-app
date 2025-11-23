import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface TransactionRequest {
  merchant_name: string;
  amount?: number;
  transaction_date?: string;
}

export interface PredictionResponse {
  predicted_category: string;
  confidence: number;
  is_high_confidence: boolean;
  top_predictions: Array<{ category: string; confidence: number }>;
  explanation?: string;
}

export interface BatchPredictionRequest {
  transactions: TransactionRequest[];
}

export interface FeedbackRequest {
  transaction_id: string;
  correct_category: string;
  comment?: string;
}

export const categorizeTransaction = async (
  transaction: TransactionRequest
): Promise<PredictionResponse> => {
  const response = await api.post<PredictionResponse>('/predict', transaction);
  return response.data;
};

export const batchCategorizeTransactions = async (
  transactions: TransactionRequest[]
): Promise<{ predictions: PredictionResponse[] }> => {
  const response = await api.post('/predict/batch', { transactions });
  return response.data;
};

export const getCategories = async (): Promise<{ categories: string[] }> => {
  const response = await api.get('/categories');
  return response.data;
};

export const getHealthStatus = async (): Promise<{
  status: string;
  model_trained: boolean;
}> => {
  const response = await api.get('/health');
  return response.data;
};

export default api;
