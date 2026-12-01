import React, { useState, useEffect } from 'react';
import { getBlogs, createBlog, updateBlog, deleteBlog } from '../../services/api';
import { Plus, Trash2, Edit } from 'lucide-react';

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ title: '', content: '', image: '', excerpt: '' });

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const data = await getBlogs();
      setBlogs(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 1200;
        const MAX_HEIGHT = 1200;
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

        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        setFormData({ ...formData, image: dataUrl });
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    try {
      if (editingId) {
        await updateBlog(editingId, formData);
      } else {
        await createBlog(formData);
      }
      fetchBlogs();
      setIsModalOpen(false);
    } catch (e) {
      console.error(e);
      alert("Failed to save blog");
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Delete this blog?")) return;
    try {
      await deleteBlog(id);
      fetchBlogs();
    } catch (e) {
      console.error(e);
      alert("Failed to delete blog");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col h-[calc(100vh-140px)]">
      <div className="p-4 border-b flex justify-between items-center bg-gray-50">
        <h2 className="text-xl font-bold text-navy">Manage Blogs</h2>
        <button onClick={() => { setEditingId(null); setFormData({title:'', content:'', image:'', excerpt:''}); setIsModalOpen(true); }} className="bg-blue-500 text-white px-4 py-2 rounded font-bold hover:bg-blue-600 flex items-center gap-2">
          <Plus size={18} /> Add Blog
        </button>
      </div>

      <div className="flex-1 overflow-auto p-4">
        {loading ? <p>Loading...</p> : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {blogs.map(blog => (
              <div key={blog.id} className="border rounded-lg p-4 shadow-sm relative group">
                {blog.image && <img src={blog.image} className="w-full h-32 object-cover rounded mb-3" alt="blog" />}
                <h3 className="font-bold text-lg">{blog.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{blog.excerpt}</p>
                <div className="flex gap-2">
                  <button onClick={() => { setEditingId(blog.id); setFormData(blog); setIsModalOpen(true); }} className="bg-gray-200 p-2 rounded hover:bg-gray-300 text-navy"><Edit size={16}/></button>
                  <button onClick={() => handleDelete(blog.id)} className="bg-red-100 p-2 rounded hover:bg-red-200 text-red-600"><Trash2 size={16}/></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6">
            <h3 className="font-bold text-xl mb-4">{editingId ? 'Edit Blog' : 'New Blog'}</h3>
            <input className="w-full border p-2 rounded mb-3 outline-none" placeholder="Blog Title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
            <input className="w-full border p-2 rounded mb-3 outline-none" placeholder="Short Excerpt" value={formData.excerpt} onChange={e => setFormData({...formData, excerpt: e.target.value})} />
            <textarea className="w-full border p-2 rounded mb-3 outline-none h-32" placeholder="Full Blog Content..." value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} />
            
            <div className="mb-4">
              <label className="block text-sm font-bold mb-1">Cover Image</label>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full text-sm" />
              {formData.image && <img src={formData.image} className="mt-2 h-20 object-cover rounded" alt="preview" />}
            </div>

            <div className="flex justify-end gap-2">
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-gray-200 rounded font-bold hover:bg-gray-300">Cancel</button>
              <button onClick={handleSave} className="px-4 py-2 bg-blue-500 text-white rounded font-bold hover:bg-blue-600">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
