import { Category, Product } from '../../api';

export function EditProduct({
  value,
  cats,
  onChange,
  onSave,
  onCancel,
}: {
  value: Partial<Product>;
  cats: Category[];
  onChange: (v: Partial<Product>) => void;
  onSave: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="form-panel">
      <h2>{value.id ? 'Edit product' : 'New product'}</h2>
      <div className="form-grid">
        <label>
          Name
          <input
            value={value.name || ''}
            onChange={(e) => onChange({ ...value, name: e.target.value })}
          />
        </label>
        <label>
          Price
          <input
            type="number"
            step=".01"
            value={value.price || 0}
            onChange={(e) => onChange({ ...value, price: Number(e.target.value) })}
          />
        </label>
        <label>
          Category
          <select
            value={value.category_id || ''}
            onChange={(e) => onChange({ ...value, category_id: Number(e.target.value) || null })}
          >
            <option value="">Uncategorized</option>
            {cats.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Availability
          <select
            value={value.is_available ?? 1}
            onChange={(e) => onChange({ ...value, is_available: Number(e.target.value) })}
          >
            <option value="1">Available</option>
            <option value="0">Unavailable</option>
          </select>
        </label>
      </div>
      <label>
        Image path (optional)
        <input
          value={value.image_path || ''}
          onChange={(e) => onChange({ ...value, image_path: e.target.value })}
          placeholder="/assets/foods/new-filipino-dish.webp"
        />
        <small className="field-hint">
          Place images in frontend/public/assets/foods/ first, then enter the local asset path.
        </small>
      </label>
      <label>
        Description
        <textarea
          value={value.description || ''}
          onChange={(e) => onChange({ ...value, description: e.target.value })}
        />
      </label>
      <button className="primary" onClick={onSave}>
        Save product
      </button>{' '}
      <button className="secondary" onClick={onCancel}>
        Cancel
      </button>
    </div>
  );
}
