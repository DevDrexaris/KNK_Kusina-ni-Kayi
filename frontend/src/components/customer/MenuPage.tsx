import { Empty } from '../shared/Empty';
import { PageTitle } from '../shared/PageTitle';
import { ProductImage } from '../shared/ProductImage';
import { ShoppingBag, Search, ChefHat } from 'lucide-react';
import { api, Category, Product } from '../../api';
import { flyToCart } from '../../utils/cart';
import { peso } from '../../utils/format';
import { useEffect, useState } from 'react';

export function MenuPage({ add }: { add: (p: Product) => void }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [cats, setCats] = useState<Category[]>([]);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState(0);
  const [error, setError] = useState('');
  useEffect(() => {
    Promise.all([api.products(), api.categories()])
      .then(([p, c]) => {
        setProducts(p);
        setCats(c);
      })
      .catch((e) => setError(e.message));
  }, []);
  useEffect(() => {
    api
      .products(q)
      .then(setProducts)
      .catch((e) => setError(e.message));
  }, [q]);
  const priority = ['Chicken Adobo', 'Pancit Canton', 'Lumpia', 'Iced Tea', 'Halo-Halo'];
  const shown = products
    .filter((p) => !cat || p.category_id === cat)
    .sort((a, b) => {
      const aIndex = priority.indexOf(a.name);
      const bIndex = priority.indexOf(b.name);
      if (aIndex === -1 && bIndex === -1) return 0;
      if (aIndex === -1) return 1;
      if (bIndex === -1) return -1;
      return aIndex - bIndex;
    });
  return (
    <PageTitle
      title="What are you craving?"
      sub="Comforting Filipino favorites, prepared fresh for your table."
    >
      <div className="toolbar">
        <div className="search">
          <Search />
          <input placeholder="Search the menu" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className="pills">
          <button className={!cat ? 'selected' : ''} onClick={() => setCat(0)}>
            All
          </button>
          {cats.map((c) => (
            <button
              className={cat === c.id ? 'selected' : ''}
              key={c.id}
              onClick={() => setCat(c.id)}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>
      {error && <div className="error">{error}</div>}
      <div className="product-grid">
        {shown.map((p) => {
          const imageName =
            p.image_path
              ?.split('/')
              .pop()
              ?.replace(/\.[^.]+$/, '') || 'fallback';
          return (
            <article className="product-card" key={p.id}>
              <div className={`food-art art-${p.id % 4}`}>
                <ProductImage product={p} className={`food-image food-${imageName}`} />
                <ChefHat />
              </div>
              <div className="product-info">
                <div>
                  <span className="category-label">{p.category_name}</span>
                  <h3>{p.name}</h3>
                </div>
                <strong>{peso(p.price)}</strong>
                <p>{p.description}</p>
                <div className="product-action">
                  <button
                    className="primary"
                    disabled={!p.is_available}
                    onClick={(e) => {
                      add(p);
                      flyToCart(e);
                    }}
                  >
                    {Boolean(p.is_available) && (
                      <ShoppingBag className="add-cart-icon" aria-hidden="true" />
                    )}
                    <span>{p.is_available ? 'Add to cart' : 'Unavailable'}</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {!shown.length && <Empty text="No dishes match your search." />}
    </PageTitle>
  );
}
