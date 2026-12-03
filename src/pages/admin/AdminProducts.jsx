import React, { useState, useEffect } from 'react';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../../services/api';
import { Save, X, Plus, UploadCloud } from 'lucide-react';
import productsData from '../../data/products.json';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isMigrating, setIsMigrating] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [uploadingImage, setUploadingImage] = useState(false);
  const [isCustomCategory, setIsCustomCategory] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const prods = await getProducts();
      setProducts(prods);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleMigrate = async () => {
    if(!window.confirm("This will migrate all products from products.json to MySQL. Continue?")) return;
    setIsMigrating(true);
    try {
      for (const cat of productsData) {
        if (!cat.products) continue;
        for (const prod of cat.products) {
          await createProduct({
            category: cat.category,
            name: prod.name || '',
            image: prod.image || '',
            content: prod.content || '',
            actual_price: prod.actual_price || '0',
            discount_price: prod.discount_price || '0'
          });
        }
      }
      alert("Migration complete!");
      fetchProducts();
    } catch(err) {
      console.error(err);
      alert("Migration failed");
    } finally {
      setIsMigrating(false);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingImage(true);
    
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 500;
        const MAX_HEIGHT = 500;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // Convert to base64 jpeg to save space
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        setEditForm({ ...editForm, image: dataUrl });
        setUploadingImage(false);
      };
      img.onerror = () => {
        alert("Failed to load image.");
        setUploadingImage(false);
      };
      img.src = event.target.result;
    };
    reader.onerror = () => {
      alert("Failed to read file.");
      setUploadingImage(false);
    };
    reader.readAsDataURL(file);
  };

  const startEdit = (product) => {
    setEditingId(product.id);
    setEditForm(product);
    setIsCustomCategory(false);
    setIsModalOpen(true);
  };

  const handleAddEmpty = () => {
    setEditingId(null);
    setEditForm({
      category: "",
      name: "",
      content: "",
      actual_price: "",
      discount_price: "",
      image: "",
      status: "Active"
    });
    setIsCustomCategory(false);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setEditForm({});
  };

  const saveEdit = async () => {
    try {
      if (editingId) {
        await updateProduct(editingId, {
          name: editForm.name,
          category: editForm.category,
          content: editForm.content,
          actual_price: editForm.actual_price,
          discount_price: editForm.discount_price,
          image: editForm.image
        });
        setProducts(products.map(p => p.id === editingId ? { ...p, ...editForm } : p));
      } else {
        const res = await createProduct(editForm);
        setProducts([{ id: res.id, ...editForm }, ...products]);
      }
      closeModal();
    } catch (err) {
      console.error("Error saving", err);
      alert("Failed to save");
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await deleteProduct(id);
      setProducts(products.filter(p => p.id !== id));
    } catch(err) {
      console.error(err);
      alert("Failed to delete product");
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateProduct(id, { status: newStatus });
      setProducts(products.map(p => p.id === id ? { ...p, status: newStatus } : p));
    } catch(err) {
      console.error("Error updating status:", err);
      alert("Failed to update status");
    }
  };

  if (loading) return <div className="p-8 font-bold text-gray-500 flex items-center justify-center min-h-[50vh]">Loading products...</div>;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col h-[calc(100vh-140px)]">
    
      <div className="p-4 border-b flex flex-col md:flex-row justify-between items-start md:items-center bg-gray-50 flex-wrap gap-4 print:hidden">
        <h2 className="text-xl font-bold text-navy">Products Management</h2>
        
        <div className="flex-1 max-w-md w-full flex gap-2">
          <input 
            type="text" 
            placeholder="Search products by name..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy"
          />
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy max-w-[200px]"
          >
            {["All", ...Array.from(new Set(products.map(p => p.category))).filter(Boolean)].map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="flex gap-2 w-full md:w-auto">
          {products.length === 0 && (
            <button 
              onClick={handleMigrate}
              disabled={isMigrating}
              className="bg-yellow text-navy px-4 py-2 rounded font-bold hover:bg-opacity-80 flex items-center justify-center gap-2 flex-1 md:flex-none"
            >
              <UploadCloud size={18} /> {isMigrating ? "Migrating..." : "Migrate JSON to MySQL"}
            </button>
          )}
          <button 
            onClick={handleAddEmpty}
            className="bg-blue-500 text-white px-4 py-2 rounded font-bold hover:bg-blue-600 flex items-center justify-center gap-2 flex-1 md:flex-none"
          >
            <Plus size={18} /> Add Product
          </button>
        </div>
      </div>

      {/* Products Table */}
      <div className="flex-1 overflow-auto bg-white border-t border-gray-200">
        <table className="w-full text-sm text-left border-collapse bg-white">
          <thead className="sticky top-0 bg-gray-50 z-10 shadow-sm border-b-2 border-gray-200">
            <tr>
              <th className="p-3 border-r border-gray-200 font-bold text-gray-700 whitespace-nowrap">SL</th>
              <th className="p-3 border-r border-gray-200 font-bold text-gray-700 whitespace-nowrap">Photo</th>
              <th className="p-3 border-r border-gray-200 font-bold text-gray-700">Product Name</th>
              <th className="p-3 border-r border-gray-200 font-bold text-gray-700 whitespace-nowrap">Old Price</th>
              <th className="p-3 border-r border-gray-200 font-bold text-gray-700 whitespace-nowrap">Current Price</th>
              <th className="p-3 border-r border-gray-200 font-bold text-gray-700">Quantity</th>
              <th className="p-3 border-r border-gray-200 font-bold text-gray-700 whitespace-nowrap">Is Featured?</th>
              <th className="p-3 border-r border-gray-200 font-bold text-gray-700 whitespace-nowrap">Is Active?</th>
              <th className="p-3 border-r border-gray-200 font-bold text-gray-700">Category</th>
              <th className="p-3 font-bold text-gray-700 text-center print:hidden">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.filter(p => {
              const matchSearch = p.name?.toLowerCase().includes(searchTerm.toLowerCase()) || p.category?.toLowerCase().includes(searchTerm.toLowerCase());
              const matchCategory = selectedCategory === 'All' || p.category === selectedCategory;
              return matchSearch && matchCategory;
            }).sort((a,b) => {
              const catCmp = (a.category || '').localeCompare(b.category || '');
              if (catCmp !== 0) return catCmp;
              return (parseFloat(a.discount_price) || 0) - (parseFloat(b.discount_price) || 0);
            }).map((product, idx) => (
              <tr key={product.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                <td className="p-3 border-r border-gray-200 text-center align-middle">{idx + 1}</td>
                <td className="p-2 border-r border-gray-200 text-center align-middle">
                  <div className="w-16 h-16 mx-auto bg-white border border-gray-100 rounded flex items-center justify-center p-1">
                    {product.image ? (
                      <img src={product.image} alt="product" className="max-w-full max-h-full object-contain mix-blend-multiply" />
                    ) : (
                      <span className="text-[10px] text-gray-400">No Img</span>
                    )}
                  </div>
                </td>
                <td className="p-3 border-r border-gray-200 text-gray-800 align-middle">{product.name}</td>
                <td className="p-3 border-r border-gray-200 text-gray-500 align-middle">{product.actual_price}</td>
                <td className="p-3 border-r border-gray-200 text-gray-800 font-medium align-middle">{product.discount_price}</td>
                <td className="p-3 border-r border-gray-200 text-gray-800 align-middle">{product.content || '9991'}</td>
                <td className="p-3 border-r border-gray-200 text-gray-800 align-middle">Yes</td>
                <td className="p-3 border-r border-gray-200 text-gray-800 align-middle">
                  <select 
                    value={product.status || 'Active'} 
                    onChange={(e) => handleStatusChange(product.id, e.target.value)}
                    className="border border-gray-300 rounded px-2 py-1 outline-none text-sm bg-white cursor-pointer"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </td>
                <td className="p-3 border-r border-gray-200 text-gray-600 text-xs uppercase leading-tight align-middle">
                  <p className="mb-0.5 text-gray-500">All products</p>
                  <p className="mb-0.5 text-gray-500">CRACKERS</p>
                  <p className="font-medium text-gray-800">{product.category}</p>
                </td>
                <td className="p-3 text-center align-middle print:hidden">
                  <div className="flex justify-center gap-2">
                    <button onClick={() => startEdit(product)} className="bg-blue-500 text-white px-3 py-1.5 rounded text-xs font-bold hover:bg-blue-600 transition-colors shadow-sm">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(product.id)} className="bg-red-500 text-white px-3 py-1.5 rounded text-xs font-bold hover:bg-red-600 transition-colors shadow-sm">
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {products.length === 0 && !loading && (
              <tr>
                <td colSpan="10" className="p-8 text-center text-gray-500 font-medium">No products found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Edit/Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-lg w-full max-h-[90vh] flex flex-col transform transition-all">
            <div className="p-4 border-b flex justify-between items-center bg-gray-50 rounded-t-lg">
              <h3 className="font-bold text-lg text-navy">{editingId ? 'Edit Product' : 'Add New Product'}</h3>
              <button onClick={closeModal} className="text-gray-500 hover:text-red-500 transition-colors"><X size={24}/></button>
            </div>
            
            <div className="p-5 overflow-y-auto space-y-4">
              <div>
                <label className="text-sm font-bold text-gray-700 block mb-1">Category</label>
                {!isCustomCategory ? (
                  <select 
                    className="w-full border border-gray-300 p-2.5 rounded focus:ring-2 focus:ring-blue-500 outline-none transition-shadow" 
                    value={editForm.category || ''} 
                    onChange={e => {
                      if (e.target.value === 'ADD_NEW') {
                        setIsCustomCategory(true);
                        setEditForm({...editForm, category: ''});
                      } else {
                        setEditForm({...editForm, category: e.target.value});
                      }
                    }}
                  >
                    <option value="" disabled>Select a Category...</option>
                    {Array.from(new Set(products.map(p => p.category))).filter(Boolean).map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                    <option value="ADD_NEW" className="font-bold text-blue-600">+ Add New Category</option>
                  </select>
                ) : (
                  <div className="flex gap-2">
                    <input 
                      type="text"
                      className="flex-1 border border-gray-300 p-2.5 rounded focus:ring-2 focus:ring-blue-500 outline-none transition-shadow" 
                      value={editForm.category || ''} 
                      onChange={e => setEditForm({...editForm, category: e.target.value})} 
                      placeholder="Type new category name..."
                      autoFocus
                    />
                    <button 
                      onClick={() => setIsCustomCategory(false)}
                      className="bg-gray-200 px-4 py-2 rounded text-sm font-bold text-gray-700 hover:bg-gray-300 transition-colors"
                      title="Cancel New Category"
                    >
                      <X size={20} />
                    </button>
                  </div>
                )}
              </div>
              <div>
                <label className="text-sm font-bold text-gray-700 block mb-1">Product Name</label>
                <input className="w-full border border-gray-300 p-2.5 rounded focus:ring-2 focus:ring-blue-500 outline-none transition-shadow" value={editForm.name || ''} onChange={e => setEditForm({...editForm, name: e.target.value})} />
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="text-sm font-bold text-gray-700 block mb-1">Old Price</label>
                  <input type="number" className="w-full border border-gray-300 p-2.5 rounded focus:ring-2 focus:ring-blue-500 outline-none transition-shadow" value={editForm.actual_price || ''} onChange={e => setEditForm({...editForm, actual_price: e.target.value})} />
                </div>
                <div className="flex-1">
                  <label className="text-sm font-bold text-gray-700 block mb-1">Current Price</label>
                  <input type="number" className="w-full border border-gray-300 p-2.5 rounded focus:ring-2 focus:ring-blue-500 outline-none transition-shadow" value={editForm.discount_price || ''} onChange={e => setEditForm({...editForm, discount_price: e.target.value})} />
                </div>
              </div>
              <div>
                <label className="text-sm font-bold text-gray-700 block mb-1">Quantity / Content Info</label>
                <input className="w-full border border-gray-300 p-2.5 rounded focus:ring-2 focus:ring-blue-500 outline-none transition-shadow" value={editForm.content || ''} onChange={e => setEditForm({...editForm, content: e.target.value})} />
              </div>
              <div>
                <label className="text-sm font-bold text-gray-700 block mb-1">Product Image</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none file:mr-4 file:py-1.5 file:px-4 file:rounded file:border-0 file:text-sm file:font-bold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer" 
                />
                {uploadingImage && <p className="text-sm text-blue-500 mt-2 font-medium animate-pulse">Processing image...</p>}
                {editForm.image && !uploadingImage && (
                  <div className="mt-3 h-32 border border-gray-300 rounded flex items-center justify-center p-2 bg-gray-50 relative group">
                    <img src={editForm.image} alt="Preview" className="h-full object-contain mix-blend-multiply" />
                    <button 
                      type="button"
                      onClick={() => setEditForm({...editForm, image: ''})}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Remove image"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="p-4 border-t bg-gray-50 rounded-b-lg flex gap-3 justify-end">
              <button onClick={closeModal} className="px-5 py-2.5 rounded font-bold text-gray-600 bg-gray-200 hover:bg-gray-300 transition-colors">
                Cancel
              </button>
              <button onClick={saveEdit} disabled={uploadingImage} className={`px-5 py-2.5 rounded font-bold text-white flex items-center gap-2 transition-colors shadow-md ${uploadingImage ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}>
                <Save size={18} /> Save Product
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
