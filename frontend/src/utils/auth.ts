import { User } from '../api';

export const isAuthenticatedUser = (value: unknown): value is User =>
  typeof value === 'object' &&
  value !== null &&
  'id' in value &&
  typeof value.id === 'number' &&
  'name' in value &&
  typeof value.name === 'string' &&
  'role' in value &&
  ['customer', 'admin', 'staff', 'rider'].includes(String(value.role));
