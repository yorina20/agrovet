export interface EntryDetail {
  productId: number;
  quantity: number;
  price: number;
  lot: string;
  expirationDate: string;
}

export interface Entry {
  providerId: number;
  userId: number;
  date: string;
  observation: string;
  details: EntryDetail[];
}
