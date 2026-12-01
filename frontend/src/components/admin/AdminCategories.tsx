import { Modal } from '../shared/Modal';
import { PageTitle } from '../shared/PageTitle';
import { Plus } from 'lucide-react';
import { Sheet } from '../shared/Sheet';
import { api, Category } from '../../api';
import { useEffect, useState } from 'react';

export function AdminCategories() {
  const [cats, setCats] = useState<Category[]>([]);
  const [edit, setEdit] = useState<Partial<Category> | null>(null);
  const [deleting, setDeleting] = useState<Category | null>(null);
  const load = () => api.categories().then(setCats);
  useEffect(() => {
    load();
  }, []);
  const save = async () => {
    if (edit) await api.saveCategory(edit);
    setEdit(null);
    load();
  };
  const remove = async () => {
    if (deleting) {
      try {
        await api.deleteCategory(deleting.id);
        setDeleting(null);
        load();
      } catch (e) {
        alert((e as Error).message);
      }
    }
  };
  return (
    <PageTitle title="Categories" sub="Organize the menu into simple, helpful groups.">
      <div className="page-actions">
        <button className="primary touch-button" onClick={() => setEdit({})}>
          <Plus /> Add category
        </button>
      </div>
      {edit && (
        <Sheet onClose={() => setEdit(null)}>
          <div className="form-panel">
            <h2>{edit.id ? 'Edit category' : 'New category'}</h2>
            <label>
              Name
              <input
                value={edit.name || ''}
                onChange={(e) => setEdit({ ...edit, name: e.target.value })}
              />
            </label>
            <label>
              Description
              <textarea
                value={edit.description || ''}
                onChange={(e) => setEdit({ ...edit, description: e.target.value })}
              />
            </label>
            <button className="primary touch-button" onClick={save}>
              Save category
            </button>{' '}
            <button className="secondary touch-button" onClick={() => setEdit(null)}>
              Cancel
            </button>
          </div>
        </Sheet>
      )}
      <div className="category-list">
        {cats.map((c) => (
          <div className="panel category-row" key={c.id}>
            <div>
              <h3>{c.name}</h3>
              <p>{c.description}</p>
            </div>
            <div>
              <button className="text-button touch-button" onClick={() => setEdit(c)}>
                Edit
              </button>
              <button className="text-button danger touch-button" onClick={() => setDeleting(c)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      {deleting && (
        <Modal
          danger
          title="Delete Category"
          message={`Delete ${deleting.name}? This action cannot be undone.`}
          onCancel={() => setDeleting(null)}
          onConfirm={remove}
        />
      )}
    </PageTitle>
  );
}
