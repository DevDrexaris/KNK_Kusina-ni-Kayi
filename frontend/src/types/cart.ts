import type { Product } from './api';

export type CartItem = { product: Product; quantity: number; imageUrl: string };
export type AddressDraft = {
  label: 'Home' | 'Work' | 'Other';
  recipient_name: string;
  contact_number: string;
  delivery_address: string;
  is_default: number;
};
export type CheckoutForm = {
  customer_name: string;
  contact_number: string;
  delivery_address: string;
};
