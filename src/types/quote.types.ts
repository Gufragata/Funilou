import { PartKey, DamageActionType, DamageCategoryId } from './vehicle.types';

export interface Customer {
  id: string;
  shopId: string;
  name: string;
  cpf: string;       // Formatted as 000.000.000-00
  phone: string;     // Formatted as (00) 00000-0000
  createdAt: string;
  updatedAt: string;
}

export interface Vehicle {
  id: string;
  shopId: string;
  customerId: string;
  plate: string;     // ABC1D23 or ABC-1234
  brand: string;
  model: string;
  year: string;
  color: string;
  otherItems?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ItemPhoto {
  id: string;
  quoteItemId: string;
  dataUrl: string; // Base64 data URL or remote storage URL
  createdAt: string;
}

export interface QuoteItem {
  id: string;
  partKey: PartKey;
  partLabel: string;
  isStructural: boolean;
  damageType: DamageActionType;
  category: DamageCategoryId;
  description: string;
  price: number;
  notes?: string;
  photos: string[]; // array of base64 data URLs or uploaded URLs
}

export type QuoteStatus = 'draft' | 'sent' | 'approved' | 'rejected';

export type PaymentMethod = 'pix' | 'credit' | 'debit' | 'cash';

export interface Quote {
  id: string;
  quoteNumber: number;
  shopId: string;
  customer: Customer;
  vehicle: Vehicle;
  items: QuoteItem[];
  status: QuoteStatus;
  validUntil: string;
  notes?: string;
  deposit: number;
  paymentTerms: PaymentMethod;
  responsibleName: string;
  totalAmount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CategorySummary {
  category: DamageCategoryId;
  label: string;
  subtotal: number;
  itemCount: number;
  items: QuoteItem[];
}

export interface QuoteCalculations {
  bodyworkSubtotal: number;
  paintSubtotal: number;
  partReplacementSubtotal: number;
  totalAmount: number;
  deposit: number;
  balance: number;
}
