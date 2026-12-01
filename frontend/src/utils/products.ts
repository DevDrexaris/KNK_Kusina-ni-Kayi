import { Order, Product } from '../api';

export const PRODUCT_FALLBACK = '/assets/foods/knk-food-fallback.svg';

export const isOrderRated = (order: Order) =>
  Number(order.is_rated) === 1 ||
  Boolean(order.rating_id) ||
  (order.rating !== null && order.rating !== undefined);

export const productImageUrl = (product: Product) => {
  const path = String(product.image_path || '').trim();
  return path ? (path.startsWith('/') ? path : `/assets/foods/${path}`) : PRODUCT_FALLBACK;
};
