import { PRODUCT_FALLBACK, productImageUrl } from '../../utils/products';
import { Product } from '../../api';
import { useEffect, useState } from 'react';

export function ProductImage({
  product,
  className = 'food-image',
}: {
  product: Product;
  className?: string;
}) {
  const [src, setSrc] = useState(productImageUrl(product));
  useEffect(() => setSrc(productImageUrl(product)), [product.image_path]);
  return (
    <img
      className={className}
      src={src}
      alt={product.name}
      loading="lazy"
      onError={() => {
        if (src !== PRODUCT_FALLBACK) setSrc(PRODUCT_FALLBACK);
      }}
    />
  );
}
