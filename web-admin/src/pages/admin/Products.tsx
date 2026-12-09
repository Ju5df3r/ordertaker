import React, { useEffect, useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productsService } from '../../services/productsService';
import { categoriesService } from '../../services/categoriesService';
import { useAuthStore } from '../../store/authStore';
import { Package, Plus, Search, TrendingUp, Layers3, AlertTriangle, PencilLine, Eye, Trash2, ImageIcon } from 'lucide-react';
import Model3DViewer from '../../components/Model3DViewer';

// Auto-calculate sizes when base price changes
const calculateSizes = (basePrice: number) => ({
  small: (basePrice * 0.8).toFixed(2),
  medium: basePrice.toFixed(2),
  large: (basePrice * 1.2).toFixed(2),
});

export default function Products() {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();
  const currentBranchId = Number(user?.branch_id ?? 1);
  const { data, isLoading } = useQuery<any>({
    queryKey: ['products', currentBranchId],
    queryFn: () => productsService.getAll({ branch_id: currentBranchId }),
  });
  const { data: cats } = useQuery<any>({
    queryKey: ['categories', currentBranchId],
    queryFn: () => categoriesService.getAll({ branch_id: currentBranchId }),
  });

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ id: number; name: string } | null>(null);
  const [imagePreview, setImagePreview] = useState('');
  const [modelFileName, setModelFileName] = useState('');
  const [newProduct, setNewProduct] = useState({
    name: '',
    branch_id: String(currentBranchId),
    category_id: '',
    description: '',
    price: '',
    stock: '',
    status: 'draft',
    sizes: {
      small: '',
      medium: '',
      large: '',
    },
  });

  const products: any[] = Array.isArray(data?.data) ? data.data : [];
  const categories: any[] = Array.isArray(cats?.data) ? cats.data : [];
  const matchingCategories = categories.filter((category: any) => {
    const term = search.trim().toLowerCase();
    if (!term) return true;
    return (category.name || '').toLowerCase().includes(term);
  });

  useEffect(() => {
    const term = search.trim().toLowerCase();
    if (!term) return;

    if (matchingCategories.length === 0) {
      setSelectedCategory(null);
      return;
    }

    const firstMatchId = String(matchingCategories[0].id);
    const selectedIsNotInResults = !selectedCategory || !matchingCategories.some((category: any) => String(category.id) === String(selectedCategory));

    if (selectedIsNotInResults) {
      setSelectedCategory(firstMatchId);
    }
  }, [matchingCategories, search, selectedCategory]);

  const createMutation = useMutation({
    mutationFn: (payload: any) => productsService.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      setIsAddModalOpen(false);
      setImagePreview('');
      setModelFileName('');
      setNewProduct({ name: '', branch_id: String(currentBranchId), category_id: '', description: '', price: '', stock: '', status: 'draft', sizes: { small: '', medium: '', large: '' } });
    },
  });

  const updateMutation = useMutation({
    mutationFn: (payload: any) => productsService.update(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      setEditingProduct(null);
      setSelectedProduct(null);
      setImagePreview('');
      setModelFileName('');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => productsService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      setSelectedProduct(null);
      setEditingProduct(null);
      setDeleteTarget(null);
    },
  });

  const filtered = products.filter((product) => {
    const matchesCategory = !selectedCategory || String(product.category_id) === String(selectedCategory);
    const term = search.trim().toLowerCase();
    const matchesSearch = !term || (product.name || '').toLowerCase().includes(term) || (product.description || '').toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  const lowStockCount = products.filter((product) => Number(product.stock ?? product.quantity ?? 0) <= 5).length;
  const averagePrice = products.length
    ? (products.reduce((sum, product) => sum + Number(product.min_price ?? product.price ?? 0), 0) / products.length).toFixed(2)
    : '0.00';

  const resetAddForm = () => {
    setIsAddModalOpen(false);
    setImagePreview('');
    setModelFileName('');
    setNewProduct({ name: '', branch_id: String(currentBranchId), category_id: '', description: '', price: '', stock: '', status: 'draft', sizes: { small: '', medium: '', large: '' } });
  };

  const normalizeImageUrl = (url: string) => {
    if (!url) return '';
    const trimmed = String(url).trim();
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('data:') || trimmed.startsWith('blob:')) return trimmed;
    if (trimmed.startsWith('/')) {
      try {
        return `${window.location.protocol}//${window.location.hostname}${trimmed}`;
      } catch (e) {
        return trimmed;
      }
    }
    return trimmed;
  };

  const handleCreateProduct = (event: React.FormEvent) => {
    event.preventDefault();

    if (!newProduct.name || !newProduct.category_id) {
      return;
    }

    const basePrice = Number(newProduct.price || 0);
    const stockQty = Number(newProduct.stock || 0);
    const selectedImage = imagePreview || '';
    const has3DModel = Boolean(modelFileName);

    // Create sizes based on form input or auto-calculate from base price
    const sizes = [
      { size: 'small', price: Number(newProduct.sizes.small || basePrice * 0.8), calories: 0 },
      { size: 'medium', price: Number(newProduct.sizes.medium || basePrice), calories: 0 },
      { size: 'large', price: Number(newProduct.sizes.large || basePrice * 1.2), calories: 0 },
    ].filter(s => s.price > 0); // Only include sizes with prices

    createMutation.mutate({
      branch_id: Number(newProduct.branch_id || 1),
      category_id: Number(newProduct.category_id),
      name: newProduct.name.trim(),
      description: newProduct.description || 'New product created from admin dashboard.',
      ingredients: '',
      calories: 0,
      is_featured: false,
      is_best_seller: false,
      is_3d_model: has3DModel,
      model_file: modelFileName,
      sort_order: 0,
      is_active: newProduct.status === 'published' ? 1 : 0,
      stock: stockQty,
      ...(selectedImage ? { images: [{ url: selectedImage }] } : {}),
      sizes: sizes,
    });
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    // Upload file to backend immediately and use returned URL
    const form = new FormData();
    form.append('image', file);

    // include stored auth token so backend authorizes upload
    const raw = localStorage.getItem('auth-storage');
    let token = '';
    if (raw) {
      try {
        const authData = JSON.parse(raw);
        token = authData?.state?.token ?? authData?.token ?? '';
      } catch (e) {
        // ignore
      }
    }

    fetch('/api/product-image-upload.php', {
      method: 'POST',
      body: form,
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    })
      .then((res) => res.json())
      .then((result) => {
        if (result?.success && result?.data?.path) {
          setImagePreview(result.data.path);
        } else {
          // fallback to local preview if upload failed
          setImagePreview(URL.createObjectURL(file));
          alert(result?.message || 'Image upload failed');
        }
      })
      .catch(() => {
        setImagePreview(URL.createObjectURL(file));
        alert('Image upload failed');
      });
  };

  const handleModelUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setModelFileName(file.name);
  };

  const handleEditProduct = (product: any) => {
    // Extract sizes if available
    const sizesData = Array.isArray(product.sizes) ? product.sizes : [];
    const smallPrice = sizesData.find((s: any) => s.size === 'small')?.price || '';
    const mediumPrice = sizesData.find((s: any) => s.size === 'medium')?.price || product.min_price || product.price || '';
    const largePrice = sizesData.find((s: any) => s.size === 'large')?.price || '';

    setEditingProduct({
      ...product,
      category_id: product.category_id ?? '',
      name: product.name ?? '',
      description: product.description ?? '',
      price: product.min_price ?? product.price ?? '',
      min_price: product.min_price ?? product.price ?? '',
      stock: product.stock ?? product.quantity ?? 0,
      quantity: product.stock ?? product.quantity ?? 0,
      is_active: Number(product.is_active ?? 1),
      model_file: product.model_file || '',
      sizes: {
        small: smallPrice,
        medium: mediumPrice,
        large: largePrice,
      },
    });
    setImagePreview(product.primary_image || '');
    setModelFileName(product.model_file || '');
    setSelectedProduct(null);
  };

  const handleUpdateProduct = (event: React.FormEvent) => {
    event.preventDefault();

    if (!editingProduct || !editingProduct.id || !editingProduct.name || !editingProduct.category_id) {
      return;
    }

    const stockQty = Number(editingProduct.stock ?? editingProduct.quantity ?? 0);
    const selectedImage = imagePreview || editingProduct.primary_image || '';
    const has3DModel = Boolean(editingProduct.model_file || modelFileName);

    // Build sizes from the editing product state
    const sizes = [
      { size: 'small', price: Number(editingProduct.sizes?.small || 0), calories: 0 },
      { size: 'medium', price: Number(editingProduct.sizes?.medium || editingProduct.price || editingProduct.min_price || 0), calories: 0 },
      { size: 'large', price: Number(editingProduct.sizes?.large || 0), calories: 0 },
    ].filter(s => s.price > 0); // Only include sizes with prices

    const payload = {
      id: Number(editingProduct.id),
      branch_id: Number(editingProduct.branch_id || 1),
      category_id: Number(editingProduct.category_id),
      name: editingProduct.name.trim(),
      description: editingProduct.description || 'Updated product description.',
      ingredients: '',
      calories: 0,
      is_featured: Boolean(editingProduct.is_featured),
      is_best_seller: Boolean(editingProduct.is_best_seller),
      is_3d_model: has3DModel,
      model_file: editingProduct.model_file || modelFileName || '',
      sort_order: Number(editingProduct.sort_order || 0),
      is_active: Number(editingProduct.is_active ?? 1),
      stock: stockQty,
      ...(selectedImage ? { images: [{ url: selectedImage }] } : {}),
      sizes: sizes,
    };

    updateMutation.mutate(payload);
  };

  const handleDeleteProduct = (productId: number, productName: string = 'this product') => {
    setDeleteTarget({ id: productId, name: productName });
  };

  const confirmDeleteProduct = () => {
    if (!deleteTarget) return;
    deleteMutation.mutate(deleteTarget.id);
  };

  const renderProductCard = (product: any, index: number) => {
    const productId = String(product.id ?? product.product_id ?? product.name ?? index);
    const stock = Number(product.stock ?? product.quantity ?? 0);
    const status = stock <= 5 ? 'Low stock' : 'In stock';
    const productImage = normalizeImageUrl(product.primary_image || '');

    return (
      <article key={productId} className="product-card admin-product-card" onClick={() => setSelectedProduct(product)}>
        <div className="product-visual">
          <div className="product-glow" />
          <div className="product-mockup-shell">
            <div className="product-mockup-shadow" />
            {productImage ? <img className="product-image" src={productImage} alt={product.name} /> : null}
          </div>
          <span className="product-label">{product.category_name || 'Catalog'}</span>
          <span className="product-badge">₱{product.min_price ?? product.price ?? '—'}</span>
        </div>

        <div className="product-body">
          <div className="product-topline">
            <span className={`product-status ${stock <= 5 ? 'is-low' : 'is-good'}`}>{status}</span>
          </div>
          <h4 className="product-title">{product.name}</h4>
          <p className="product-description">
            {product.description ? (product.description.length > 95 ? `${product.description.slice(0, 95)}...` : product.description) : 'No description added yet.'}
          </p>

          <div className="admin-product-meta">
            <div>
              <span className="meta-label">Stock</span>
              <strong>{stock}</strong>
            </div>
            <div>
              <span className="meta-label">Status</span>
              <strong>{product.is_active === 0 ? 'Hidden' : 'Live'}</strong>
            </div>
          </div>

          <div className="product-footer admin-footer">
            <span className="product-meta">Manage item</span>
            <div className="admin-card-actions">
              <button className="admin-action-btn" onClick={(event) => { event.stopPropagation(); setSelectedProduct(product); }}>
                <Eye className="h-3.5 w-3.5" />
                View
              </button>
              <button className="admin-action-btn primary" onClick={(event) => { event.stopPropagation(); handleEditProduct(product); }}>
                <PencilLine className="h-3.5 w-3.5" />
                Edit
              </button>
              <button className="admin-action-btn danger" onClick={(event) => { event.stopPropagation(); handleDeleteProduct(Number(product.id), product.name); }}>
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="admin-product-shell">
      <div className="admin-product-header">
        <div>
          <p className="admin-kicker">Inventory</p>
          <h2>Product Management</h2>
        </div>
        <button className="admin-primary-btn" onClick={() => setIsAddModalOpen(true)}>
          <Plus className="h-4 w-4" />
          Add product
        </button>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="icon-wrap amber"><Package className="h-5 w-5" /></div>
          <div>
            <span>Total products</span>
            <strong>{products.length}</strong>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="icon-wrap emerald"><TrendingUp className="h-5 w-5" /></div>
          <div>
            <span>Low stock</span>
            <strong>{lowStockCount}</strong>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="icon-wrap violet"><Layers3 className="h-5 w-5" /></div>
          <div>
            <span>Categories</span>
            <strong>{categories.length}</strong>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="icon-wrap orange"><AlertTriangle className="h-5 w-5" /></div>
          <div>
            <span>Avg. price</span>
            <strong>₱{averagePrice}</strong>
          </div>
        </div>
      </div>

      <div className="product-dashboard-layout">
        <aside className="product-sidebar-panel">
          <div className="admin-toolbar product-toolbar-side">
            <div className="search-wrap">
              <Search className="h-4 w-4" />
              <input
                type="text"
                placeholder="Search products"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <div className="category-filter-row">
              <button className={`category-btn ${selectedCategory === null ? 'active' : ''}`} onClick={() => setSelectedCategory(null)}>
                All items
              </button>
              {matchingCategories.map((category: any) => (
                <button
                  key={category.id}
                  className={`category-btn ${String(selectedCategory) === String(category.id) ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(String(category.id))}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="product-main-panel">
          <div className="product-grid admin-grid">
            {isLoading ? (
              Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="product-card admin-product-card loading-card">
                  <div className="skeleton image" />
                  <div className="skeleton line short" />
                  <div className="skeleton line" />
                  <div className="skeleton line" />
                </div>
              ))
            ) : filtered.length > 0 ? (
              filtered.map((product: any, index: number) => renderProductCard(product, index))
            ) : (
              <div className="empty-state">
                <Package className="h-12 w-12" />
                <h3>No products found</h3>
                <p>Try another search term or add a new product from the button above.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {selectedProduct && (
        <div className="product-modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <div className="product-modal admin-preview-modal" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProduct(null)} aria-label="Close preview">
              ×
            </button>

            <div className="product-modal-visual">
              <Model3DViewer
                modelUrl={normalizeImageUrl(selectedProduct.model_file || '')}
                imageUrl={normalizeImageUrl(selectedProduct.primary_image || '')}
                width="100%"
                height="400px"
              />
            </div>

            <div className="product-modal-content">
              <div className="product-panel-tag">Product details</div>
              <h3>{selectedProduct.name}</h3>
              <p>{selectedProduct.description || 'No description available for this product.'}</p>

              <div className="admin-preview-grid">
                <div>
                  <span>Category</span>
                  <strong>{selectedProduct.category_name || 'Uncategorized'}</strong>
                </div>
                <div>
                  <span>Price</span>
                  <strong>₱{selectedProduct.min_price ?? selectedProduct.price ?? '—'}</strong>
                </div>
                <div>
                  <span>Stock</span>
                  <strong>{selectedProduct.stock ?? selectedProduct.quantity ?? 0}</strong>
                </div>
                <div>
                  <span>Status</span>
                  <strong>{selectedProduct.is_active === 0 ? 'Hidden' : 'Published'}</strong>
                </div>
              </div>

              <div className="product-modal-actions">
                <button className="product-cta modal-primary" onClick={() => handleEditProduct(selectedProduct)}>
                  Edit product
                </button>
                <button className="product-ghost" onClick={() => handleDeleteProduct(Number(selectedProduct.id), selectedProduct.name)}>
                  Delete
                </button>
                <button className="product-ghost" onClick={() => setSelectedProduct(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div className="product-modal-backdrop confirm-backdrop" onClick={() => setDeleteTarget(null)}>
          <div className="confirm-dialog" onClick={(event) => event.stopPropagation()}>
            <div className="confirm-icon">!</div>
            <h3>Delete product</h3>
            <p>
              Are you sure you want to delete <strong>{deleteTarget.name}</strong>?
            </p>

            <div className="confirm-actions">
              <button type="button" className="confirm-cancel" onClick={() => setDeleteTarget(null)}>
                Cancel
              </button>
              <button type="button" className="confirm-delete" onClick={confirmDeleteProduct} disabled={deleteMutation.isPending}>
                {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      {editingProduct && (
        <div className="product-modal-backdrop" onClick={() => setEditingProduct(null)}>
          <div className="admin-add-modal" onClick={(event) => event.stopPropagation()}>
            <div className="admin-modal-header">
              <div>
                <p className="admin-kicker">Edit</p>
                <h3>Update product</h3>
              </div>
              <button className="modal-close" onClick={() => setEditingProduct(null)} aria-label="Close edit product form">×</button>
            </div>

            <form onSubmit={handleUpdateProduct} className="admin-form-grid">
              <label>
                Product name
                <input
                  value={editingProduct.name || ''}
                  onChange={(event) => setEditingProduct((prev: any) => ({ ...prev, name: event.target.value }))}
                  placeholder="e.g. Dark Roast Latte"
                  required
                />
              </label>

              <label>
                Category
                <select
                  value={editingProduct.category_id || ''}
                  onChange={(event) => setEditingProduct((prev: any) => ({ ...prev, category_id: event.target.value }))}
                  required
                >
                  <option value="">Select category</option>
                  {categories.map((category: any) => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </select>
              </label>

              <label className="full-width">
                Description
                <textarea
                  value={editingProduct.description || ''}
                  onChange={(event) => setEditingProduct((prev: any) => ({ ...prev, description: event.target.value }))}
                  placeholder="Describe the product and its ingredients"
                  rows={4}
                />
              </label>

              <div className="admin-upload-grid full-width">
                <div className="upload-box">
                  <input id="edit-product-image-upload" type="file" accept="image/*" onChange={handleImageUpload} />
                  <label htmlFor="edit-product-image-upload">
                    <Package className="h-5 w-5" />
                    <div>
                      <strong>{imagePreview ? 'Image selected' : 'Update product image'}</strong>
                      <span>{imagePreview ? 'Replace the preview image' : 'PNG, JPG, WEBP'}</span>
                    </div>
                  </label>
                  {imagePreview && <img src={imagePreview} alt="Product preview" className="upload-preview" />}
                </div>

                <div className="upload-box">
                  <input id="edit-product-model-upload" type="file" accept=".glb,.gltf,.obj,.fbx,.stl" onChange={handleModelUpload} />
                  <label htmlFor="edit-product-model-upload">
                    <Layers3 className="h-5 w-5" />
                    <div>
                      <strong>{modelFileName ? '3D model ready' : 'Update 3D model'}</strong>
                      <span>{modelFileName || 'GLB, GLTF, OBJ, FBX'}</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* 3D Preview in Edit Modal */}
              {(imagePreview || editingProduct.primary_image || modelFileName || editingProduct.model_file) && (
                <div className="full-width">
                  <Model3DViewer
                    modelUrl={modelFileName || editingProduct.model_file}
                    imageUrl={imagePreview || editingProduct.primary_image || ''}
                    width="100%"
                    height="300px"
                  />
                </div>
              )}

              <label>
                Base price (medium)
                <input
                  type="number"
                  value={editingProduct.min_price ?? editingProduct.price ?? ''}
                  onChange={(event) => {
                    const basePrice = Number(event.target.value);
                    const calculatedSizes = calculateSizes(basePrice);
                    setEditingProduct((prev: any) => ({
                      ...prev,
                      min_price: event.target.value,
                      price: event.target.value,
                      sizes: calculatedSizes,
                    }));
                  }}
                  min="0"
                  step="0.01"
                />
              </label>

              <div className="full-width">
                <div className="admin-stat-card" style={{ marginBottom: '1rem' }}>
                  <div className="icon-wrap orange"><Layers3 className="h-5 w-5" /></div>
                  <div>
                    <span>Size Pricing</span>
                    <strong>Individual size prices</strong>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                  <label>
                    Small
                    <input
                      type="number"
                      value={editingProduct.sizes?.small || ''}
                      onChange={(event) => setEditingProduct((prev: any) => ({ ...prev, sizes: { ...prev.sizes, small: event.target.value } }))}
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                    />
                  </label>
                  <label>
                    Medium
                    <input
                      type="number"
                      value={editingProduct.sizes?.medium || editingProduct.min_price || editingProduct.price || ''}
                      onChange={(event) => setEditingProduct((prev: any) => ({ ...prev, sizes: { ...prev.sizes, medium: event.target.value } }))}
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                    />
                  </label>
                  <label>
                    Large
                    <input
                      type="number"
                      value={editingProduct.sizes?.large || ''}
                      onChange={(event) => setEditingProduct((prev: any) => ({ ...prev, sizes: { ...prev.sizes, large: event.target.value } }))}
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                    />
                  </label>
                </div>
              </div>

              <label>
                Stock
                <input
                  type="number"
                  value={editingProduct.stock ?? editingProduct.quantity ?? 0}
                  onChange={(event) => setEditingProduct((prev: any) => ({ ...prev, stock: event.target.value, quantity: event.target.value }))}
                  min="0"
                />
              </label>

              <label>
                Product status
                <select
                  value={editingProduct.is_active === 1 ? 'published' : 'draft'}
                  onChange={(event) => setEditingProduct((prev: any) => ({ ...prev, is_active: event.target.value === 'published' ? 1 : 0 }))}
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </label>

              <div className="admin-form-actions full-width">
                <button type="button" className="product-ghost" onClick={() => setEditingProduct(null)}>
                  Cancel
                </button>
                <button type="submit" className="product-cta modal-primary" disabled={updateMutation.isPending}>
                  {updateMutation.isPending ? 'Saving...' : 'Save changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isAddModalOpen && (
        <div className="product-modal-backdrop" onClick={() => resetAddForm()}>
          <div className="admin-add-modal" onClick={(event) => event.stopPropagation()}>
            <div className="admin-modal-header">
              <div>
                <p className="admin-kicker">Create</p>
                <h3>Add product</h3>
              </div>
              <button className="modal-close" onClick={() => resetAddForm()} aria-label="Close add product form">
                ×
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="admin-form-grid">
              <label>
                Product name
                <input value={newProduct.name} onChange={(event) => setNewProduct((prev) => ({ ...prev, name: event.target.value }))} placeholder="e.g. Dark Roast Latte" required />
              </label>

              <label>
                Category
                <select value={newProduct.category_id} onChange={(event) => setNewProduct((prev) => ({ ...prev, category_id: event.target.value }))} required>
                  <option value="">Select category</option>
                  {categories.map((category: any) => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </select>
              </label>

              <label className="full-width">
                Description
                <textarea value={newProduct.description} onChange={(event) => setNewProduct((prev) => ({ ...prev, description: event.target.value }))} placeholder="Describe the product and its ingredients" rows={4} />
              </label>

              <div className="admin-upload-grid full-width">
                <div className="upload-box">
                  <input id="product-image-upload" type="file" accept="image/*" onChange={handleImageUpload} />
                  <label htmlFor="product-image-upload">
                    <ImageIcon className="h-5 w-5" />
                    <div>
                      <strong>{imagePreview ? 'Image selected' : 'Upload product image'}</strong>
                      <span>{imagePreview ? 'Replace the preview image' : 'PNG, JPG, WEBP'}</span>
                    </div>
                  </label>
                  {imagePreview && <img src={imagePreview} alt="Selected product preview" className="upload-preview" />}
                </div>

                <div className="upload-box">
                  <input id="product-model-upload" type="file" accept=".glb,.gltf,.obj,.fbx,.stl" onChange={handleModelUpload} />
                  <label htmlFor="product-model-upload">
                    <Layers3 className="h-5 w-5" />
                    <div>
                      <strong>{modelFileName ? '3D model ready' : 'Upload 3D model'}</strong>
                      <span>{modelFileName || 'GLB, GLTF, OBJ, FBX'}</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* 3D Preview in Add Modal */}
              {(imagePreview || modelFileName) && (
                <div className="full-width">
                  <Model3DViewer
                    modelUrl={modelFileName}
                    imageUrl={imagePreview}
                    width="100%"
                    height="300px"
                  />
                </div>
              )}

              <label>
                Base price (medium)
                <input type="number" value={newProduct.price} onChange={(event) => {
                  const basePrice = Number(event.target.value);
                  const calculatedSizes = calculateSizes(basePrice);
                  setNewProduct((prev) => ({
                    ...prev,
                    price: event.target.value,
                    sizes: calculatedSizes,
                  }));
                }} placeholder="0.00" min="0" step="0.01" />
              </label>

              <div className="full-width">
                <div className="admin-stat-card" style={{ marginBottom: '1rem' }}>
                  <div className="icon-wrap orange"><Layers3 className="h-5 w-5" /></div>
                  <div>
                    <span>Size Pricing</span>
                    <strong>Auto-calculated from base price</strong>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                  <label>
                    Small (80%)
                    <input type="number" value={newProduct.sizes.small} onChange={(event) => setNewProduct((prev) => ({ ...prev, sizes: { ...prev.sizes, small: event.target.value } }))} placeholder="Auto" min="0" step="0.01" />
                  </label>
                  <label>
                    Medium (100%)
                    <input type="number" value={newProduct.sizes.medium} onChange={(event) => setNewProduct((prev) => ({ ...prev, sizes: { ...prev.sizes, medium: event.target.value } }))} placeholder="Auto" min="0" step="0.01" />
                  </label>
                  <label>
                    Large (120%)
                    <input type="number" value={newProduct.sizes.large} onChange={(event) => setNewProduct((prev) => ({ ...prev, sizes: { ...prev.sizes, large: event.target.value } }))} placeholder="Auto" min="0" step="0.01" />
                  </label>
                </div>
              </div>

              <label>
                Stock
                <input type="number" value={newProduct.stock} onChange={(event) => setNewProduct((prev) => ({ ...prev, stock: event.target.value }))} placeholder="0" min="0" />
              </label>

              <label>
                Product status
                <select value={newProduct.status} onChange={(event) => setNewProduct((prev) => ({ ...prev, status: event.target.value }))}>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </label>

              <div className="admin-form-actions full-width">
                <button type="button" className="product-ghost" onClick={() => resetAddForm()}>
                  Cancel
                </button>
                <button type="submit" className="product-cta modal-primary" disabled={createMutation.isPending}>
                  {createMutation.isPending ? 'Saving...' : 'Save product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
