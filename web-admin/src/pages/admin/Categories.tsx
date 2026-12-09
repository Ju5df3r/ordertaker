import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { categoriesService } from '../../services/categoriesService';
import { useAuthStore } from '../../store/authStore';
import { FolderPlus, PencilLine, Search, Trash2, Sparkles, Layers3, PackageCheck } from 'lucide-react';

export default function Categories() {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();
  const currentBranchId = Number(user?.branch_id ?? 1);
  const { data, isLoading } = useQuery({
    queryKey: ['categories', currentBranchId],
    queryFn: () => categoriesService.getAll({ branch_id: currentBranchId }),
  });

  const categories: any[] = Array.isArray(data?.data) ? data.data : [];
  const [query, setQuery] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ id: number; name: string } | null>(null);
  const [form, setForm] = useState({
    name: '',
    description: '',
    icon: '',
    image: '',
  });

  const createMutation = useMutation({
    mutationFn: (payload: any) => categoriesService.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries(['categories']);
      resetForm();
    },
  });

  const updateMutation = useMutation({
    mutationFn: (payload: any) => categoriesService.update(payload),
    onSuccess: () => {
      queryClient.invalidateQueries(['categories']);
      resetForm();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => categoriesService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries(['categories']);
      setDeleteTarget(null);
      if (editingId !== null && editingId === Number(deleteTarget?.id)) {
        resetForm();
      }
    },
  });

  const resetForm = () => {
    setEditingId(null);
    setForm({ name: '', description: '', icon: '', image: '' });
  };

  const filteredCategories = categories.filter((category) => {
    const term = query.trim().toLowerCase();
    if (!term) return true;
    return (category.name || '').toLowerCase().includes(term) || (category.description || '').toLowerCase().includes(term);
  });

  const totalProducts = categories.reduce((sum, category) => sum + Number(category.product_count || 0), 0);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const payload = {
      branch_id: currentBranchId,
      name: form.name.trim(),
      description: form.description.trim(),
      icon: form.icon || '',
      image: form.image || '',
      sort_order: 0,
    };

    if (!payload.name) return;

    if (editingId !== null) {
      updateMutation.mutate({ id: editingId, ...payload, branch_id: currentBranchId });
      return;
    }

    createMutation.mutate(payload);
  };

  const handleEdit = (category: any) => {
    setEditingId(category.id);
    setForm({
      name: category.name || '',
      description: category.description || '',
      icon: category.icon || '',
      image: category.image || '',
    });
  };

  const handleDelete = (id: number, name: string) => {
    setDeleteTarget({ id, name });
  };

  const handleImageSource = (source: string) => {
    setForm((current) => ({
      ...current,
      image: source,
      icon: source,
    }));
  };

  const confirmDeleteCategory = () => {
    if (!deleteTarget) return;
    deleteMutation.mutate(deleteTarget.id);
  };

  return (
    <div className="admin-product-shell">
      <div className="admin-product-header">
        <div>
          <p className="admin-kicker">Catalog</p>
          <h2>Categories</h2>
        </div>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="icon-wrap amber"><Layers3 className="h-5 w-5" /></div>
          <div>
            <span>Total categories</span>
            <strong>{categories.length}</strong>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="icon-wrap emerald"><PackageCheck className="h-5 w-5" /></div>
          <div>
            <span>Products linked</span>
            <strong>{totalProducts}</strong>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="icon-wrap violet"><Sparkles className="h-5 w-5" /></div>
          <div>
            <span>Featured groups</span>
            <strong>{categories.filter((category) => Number(category.product_count || 0) > 0).length}</strong>
          </div>
        </div>
      </div>

      {deleteTarget && (
        <div className="product-modal-backdrop confirm-backdrop" onClick={() => setDeleteTarget(null)}>
          <div className="confirm-dialog" onClick={(event) => event.stopPropagation()}>
            <div className="confirm-icon">!</div>
            <h3>Delete category</h3>
            <p>
              Are you sure you want to delete <strong>{deleteTarget.name}</strong>?
            </p>

            <div className="confirm-actions">
              <button type="button" className="confirm-cancel" onClick={() => setDeleteTarget(null)}>
                Cancel
              </button>
              <button type="button" className="confirm-delete" onClick={confirmDeleteCategory} disabled={deleteMutation.isPending}>
                {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="admin-categories-layout">
        <section className="admin-categories-panel">
          <div className="admin-toolbar">
            <div className="search-wrap">
              <Search className="h-4 w-4" />
              <input
                type="text"
                placeholder="Search categories"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
          </div>

          <div className="admin-category-list">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="admin-category-card loading-card">
                  <div className="skeleton image small" />
                  <div className="skeleton line" />
                  <div className="skeleton line short" />
                </div>
              ))
            ) : filteredCategories.length > 0 ? (
              filteredCategories.map((category: any) => (
                <article className="admin-category-card" key={category.id}>
                  <div className="category-visual" aria-label={category.name}>
                    {category.image || category.icon ? (
                      <img src={category.image || category.icon} alt={category.name} className="category-image" />
                    ) : (
                      <span className="category-fallback">☕</span>
                    )}
                  </div>

                  <div className="category-details">
                    <div className="category-header-row">
                      <h3>{category.name}</h3>
                      <span className="category-badge">{category.product_count || 0} items</span>
                    </div>

                    <p>
                      {category.description || 'No description added yet for this category.'}
                    </p>

                    <div className="category-footer-row">
                      <span className="category-status">{Number(category.product_count || 0) > 0 ? 'Active' : 'Empty'}</span>
                      <div className="admin-card-actions">
                        <button className="admin-action-btn" onClick={() => handleEdit(category)}>
                          <PencilLine className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button className="admin-action-btn danger" onClick={() => handleDelete(category.id, category.name)}>
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="empty-state">
                <FolderPlus className="h-12 w-12" />
                <h3>No categories found</h3>
                <p>Try a different search or create a new category using the form.</p>
              </div>
            )}
          </div>
        </section>

        <aside className="admin-category-form-panel">
          <div className="admin-modal-header">
            <div>
              <p className="admin-kicker">Manage</p>
              <h3>{editingId !== null ? 'Edit category' : 'Add category'}</h3>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="admin-form-grid single-column">
            <label>
              Category image URL
              <input
                value={form.image || ''}
                onChange={(event) => handleImageSource(event.target.value)}
                placeholder="https://example.com/category.jpg"
              />
            </label>

            <label>
              Category name
              <input
                value={form.name}
                onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                placeholder="e.g. Signature Drinks"
                required
              />
            </label>

            <label>
              Description
              <textarea
                value={form.description}
                onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
                rows={4}
                placeholder="Describe this category"
              />
            </label>

            <div className="admin-form-actions full-width">
              {editingId !== null && (
                <button type="button" className="product-ghost" onClick={resetForm}>
                  Cancel
                </button>
              )}
              <button type="submit" className="product-cta modal-primary" disabled={createMutation.isPending || updateMutation.isPending}>
                {createMutation.isPending || updateMutation.isPending
                  ? editingId !== null ? 'Updating...' : 'Saving...'
                  : editingId !== null ? 'Update category' : 'Save category'}
              </button>
            </div>
          </form>
        </aside>
      </div>
    </div>
  );
}
