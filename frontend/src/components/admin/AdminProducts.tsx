import { EditProduct } from './EditProduct';
import { Modal } from '../shared/Modal';
import { PageTitle } from '../shared/PageTitle';
import { Plus } from 'lucide-react';
import { Sheet } from '../shared/Sheet';
import { api, Category, Product } from '../../api';
import { peso } from '../../utils/format';
import { useEffect, useState } from 'react';

export function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cats, setCats] = useState<Category[]>([]);
  const [editing, setEditing] = useState<Partial<Product> | null>(null);
  const [deleting, setDeleting] = useState<Product | null>(null);
  const load = () =>
    Promise.all([api.products(), api.categories()]).then(([p, c]) => {
      setProducts(p);
      setCats(c);
    });
  useEffect(() => {
    load();
  }, []);
  const save = async () => {
    if (editing) await api.saveProduct(editing);
    setEditing(null);
    load();
  };
  const remove = async () => {
    if (deleting) {
      await api.deleteProduct(deleting.id);
      setDeleting(null);
      load();
    }
  };
  return (
    <PageTitle title="Products" sub="Keep the KnK menu fresh and available.">
      <div className="page-actions">
        <button
          className="primary touch-button"
          onClick={() => setEditing({ is_available: 1, price: 0 })}
        >
          <Plus /> Add product
        </button>
      </div>
      {editing && (
        <Sheet onClose={() => setEditing(null)}>
          <EditProduct
            value={editing}
            cats={cats}
            onChange={setEditing}
            onSave={save}
            onCancel={() => setEditing(null)}
          />
        </Sheet>
      )}
      <section className="panel table-panel">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Available</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>
                  <strong className="food-name">{p.name}</strong>
                  <small>{p.description}</small>
                </td>
                <td>{p.category_name || 'Uncategorized'}</td>
                <td>{peso(p.price)}</td>
                <td>{p.is_available ? 'Yes' : 'No'}</td>
                <td>
                  <button className="text-button touch-button" onClick={() => setEditing(p)}>
                    Edit
                  </button>
                  <button
                    className="text-button danger touch-button"
                    onClick={() => setDeleting(p)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      {deleting && (
        <Modal
          danger
          title="Delete Product"
          message={`Delete ${deleting.name}? This action cannot be undone.`}
          onCancel={() => setDeleting(null)}
          onConfirm={remove}
        />
      )}
    </PageTitle>
  );
}
