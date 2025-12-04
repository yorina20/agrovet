// src/alerts/types/alert.type.ts
export type Severity = 'low' | 'medium' | 'high' | 'critical';

export interface ProductAlert {
  type: string;
  message: string;
  severity: Severity;
  priority: number; // 1 = más urgente
}

export interface ProductAlertResult {
  productId: number;
  name: string;
  stock: number;
  expiration_date?: Date | null;
  alerts: ProductAlert[];
}
