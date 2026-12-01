import React, { useState, useEffect, useRef } from 'react';
import { getSettings, saveSettings, uploadPdf, getProducts } from '../../services/api';
import { Save, GripVertical, Eye, Bell } from 'lucide-react';
import AnnouncementPopup from '../../components/layout/AnnouncementPopup';
import staticProductsData from '../../data/products.json';

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    facebook: '',
    instagram: '',
    twitter: '',
    youtube: '',
    whatsapp: '',
    phone: '',
    email: '',
    brandName: 'OUR BRANDS',
    hideSubmitButton: false,
    categoryOrderText: '',
    popupEnabled: true,
    popupTitle: '🎉 Diwali Bookings Open!',
    popupMessage: 'Sri Balaji Agencies welcomes you! Explore authentic Sivakasi crackers directly from licensed manufacturers at wholesale rates. Order online today for fast, secure delivery.',
    popupImage: '',
    popupButtonText: 'Explore Crackers',
    popupButtonLink: '/products',
    brandImages: [
      "/Brand/brand1.jpg",
      "/Brand/brand2.jpg",
      "/Brand/brand3.jpg",
      "/Brand/brand4.jpg"
    ]
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [previewPopupOpen, setPreviewPopupOpen] = useState(false);
  
  // Drag and Drop State
  const [categories, setCategories] = useState([]);
  const dragItem = useRef(null);
  const dragOverItem = useRef(null);

  useEffect(() => {
    fetchSettingsAndCategories();
  }, []);

  const fetchSettingsAndCategories = async () => {
    try {
      let currentOrderText = '';
      const data = await getSettings();
      if (data) {
        setSettings(prev => ({ ...prev, ...data, brandImages: data.brandImages || prev.brandImages }));
        currentOrderText = data.categoryOrderText || '';
      }

      // Fetch all categories from products
      const prods = await getProducts();
      const uniqueCategories = Array.from(new Set(prods.map(d => d.category))).filter(Boolean);
      
      // Sync with saved order
      let savedOrder = currentOrderText.split(',').map(s => s.trim()).filter(Boolean);
      const staticOrder = staticProductsData.map(c => c.category);
      
      const missingCats = uniqueCategories.filter(c => !savedOrder.includes(c));
      
      missingCats.sort((a, b) => {
        const indexA = staticOrder.indexOf(a);
        const indexB = staticOrder.indexOf(b);
        if (indexA !== -1 && indexB !== -1) return indexA - indexB;
        if (indexA !== -1) return -1;
        if (indexB !== -1) return 1;
        return a.localeCompare(b);
      });

      const combined = [...savedOrder, ...missingCats];
      
      setCategories(combined);
      setSettings(prev => ({ ...prev, categoryOrderText: combined.join(', ') }));

    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSort = () => {
    const _categories = [...categories];
    const draggedItemContent = _categories.splice(dragItem.current, 1)[0];
    _categories.splice(dragOverItem.current, 0, draggedItemContent);
    dragItem.current = null;
    dragOverItem.current = null;
    setCategories(_categories);
    setSettings(prev => ({ ...prev, categoryOrderText: _categories.join(', ') }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveSettings(settings);
      alert("Settings saved successfully!");
    } catch (e) {
      console.error(e);
      alert("Failed to save settings.");
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleBrandImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 400; // Brands marquee doesn't need huge images
        const MAX_HEIGHT = 400;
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
        setSettings(prev => ({
          ...prev,
          brandImages: [...(prev.brandImages || []), dataUrl]
        }));
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const removeBrandImage = (index) => {
    setSettings(prev => {
      const newImages = [...prev.brandImages];
      newImages.splice(index, 1);
      return { ...prev, brandImages: newImages };
    });
  };

  const handlePopupImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 800;
        const MAX_HEIGHT = 600;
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

        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        setSettings(prev => ({
          ...prev,
          popupImage: dataUrl
        }));
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const removePopupImage = () => {
    setSettings(prev => ({
      ...prev,
      popupImage: ''
    }));
  };

  const handlePdfUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    if (file.type !== 'application/pdf') {
      alert("Please upload a PDF file");
      return;
    }

    setUploadingPdf(true);
    try {
      const downloadURL = await uploadPdf(file);
      const newSettings = { ...settings, pricelistUrl: downloadURL };
      setSettings(newSettings);
      await saveSettings(newSettings);
      alert("Pricelist uploaded and saved successfully!");
    } catch (error) {
      console.error("Error uploading PDF:", error);
      alert("Failed to upload PDF. Please check backend connection.");
    } finally {
      setUploadingPdf(false);
    }
  };

  if (loading) return <div className="p-8">Loading settings...</div>;

  return (
    <div className="bg-white rounded-xl shadow-md p-6 max-w-4xl mx-auto mt-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-navy">Website Settings</h2>
        <button 
          onClick={handleSave} 
          disabled={saving}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 flex items-center gap-2"
        >
          <Save size={20} /> {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Contact Information */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold border-b pb-2 text-gray-700">Contact Info (Home Page)</h3>
          <div>
            <label className="block text-sm font-bold mb-1">Phone Number</label>
            <input type="text" name="phone" value={settings.phone} onChange={handleChange} className="w-full border p-2 rounded outline-none focus:border-blue-500" placeholder="+91 9876543210" />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Email Address</label>
            <input type="email" name="email" value={settings.email} onChange={handleChange} className="w-full border p-2 rounded outline-none focus:border-blue-500" placeholder="contact@sribalajiagencies.com" />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Pricelist PDF</label>
            <div className="flex flex-col gap-2">
              {settings.pricelistUrl && (
                <a href={settings.pricelistUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 text-sm hover:underline font-bold">
                  View Current Pricelist PDF
                </a>
              )}
              <input 
                type="file" 
                accept=".pdf,application/pdf"
                onChange={handlePdfUpload} 
                disabled={uploadingPdf}
                className="w-full border p-2 rounded outline-none text-sm" 
              />
              {uploadingPdf && <span className="text-sm text-blue-600 font-bold animate-pulse">Uploading PDF to database...</span>}
            </div>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold border-b pb-2 text-gray-700">Social Media Links</h3>
          <div>
            <label className="block text-sm font-bold mb-1">WhatsApp Number</label>
            <input type="text" name="whatsapp" value={settings.whatsapp} onChange={handleChange} className="w-full border p-2 rounded outline-none focus:border-green-500" placeholder="9876543210" />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Instagram URL</label>
            <input type="url" name="instagram" value={settings.instagram} onChange={handleChange} className="w-full border p-2 rounded outline-none focus:border-pink-500" placeholder="https://instagram.com/..." />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Facebook URL</label>
            <input type="url" name="facebook" value={settings.facebook} onChange={handleChange} className="w-full border p-2 rounded outline-none focus:border-blue-600" placeholder="https://facebook.com/..." />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Twitter / X URL</label>
            <input type="url" name="twitter" value={settings.twitter} onChange={handleChange} className="w-full border p-2 rounded outline-none focus:border-gray-800" placeholder="https://twitter.com/..." />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">YouTube URL</label>
            <input type="url" name="youtube" value={settings.youtube} onChange={handleChange} className="w-full border p-2 rounded outline-none focus:border-red-600" placeholder="https://youtube.com/..." />
          </div>
        </div>

        {/* Home Page Brand Marquee */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold border-b pb-2 text-gray-700">Brand Marquee (Home Page)</h3>
          <div>
            <label className="block text-sm font-bold mb-1">Marquee Title</label>
            <input type="text" name="brandName" value={settings.brandName} onChange={handleChange} className="w-full border p-2 rounded outline-none focus:border-blue-500" placeholder="OUR BRANDS" />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1 mt-4">Brand Images</label>
            <div className="flex gap-2 flex-wrap mb-2">
              {settings.brandImages?.map((img, idx) => (
                <div key={idx} className="relative group">
                  <img src={img} alt={`Brand ${idx}`} className="h-16 w-16 object-cover rounded shadow" />
                  <button type="button" onClick={() => removeBrandImage(idx)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity">&times;</button>
                </div>
              ))}
            </div>
            <input 
              type="file" 
              accept="image/*"
              onChange={handleBrandImageUpload}
              className="w-full text-sm border p-2 rounded outline-none" 
            />
          </div>
        </div>

        {/* Product Page Controls */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold border-b pb-2 text-gray-700">Product Page Controls</h3>
          
          <div>
            <label className="block text-sm font-bold mb-1">Category Order (Drag to reorder)</label>
            <p className="text-xs text-gray-500 mb-3">Drag and drop the categories below to change their display order on the products page.</p>
            
            <div className="space-y-2 border rounded-lg p-3 bg-gray-50 max-h-[300px] overflow-y-auto">
              {categories.map((cat, index) => (
                <div
                  key={cat}
                  draggable
                  onDragStart={(e) => (dragItem.current = index)}
                  onDragEnter={(e) => (dragOverItem.current = index)}
                  onDragEnd={handleSort}
                  onDragOver={(e) => e.preventDefault()}
                  className="bg-white border p-3 rounded shadow-sm flex items-center gap-3 cursor-move hover:border-blue-400 hover:shadow-md transition-all"
                >
                  <GripVertical className="text-gray-400" size={20} />
                  <span className="font-bold text-gray-700">{cat}</span>
                </div>
              ))}
              {categories.length === 0 && (
                <div className="text-center p-4 text-gray-500 text-sm">No categories found. Add products first.</div>
              )}
            </div>
            {/* Hidden textarea to maintain compatibility with existing logic */}
            <textarea 
              name="categoryOrderText" 
              value={settings.categoryOrderText} 
              onChange={handleChange} 
              className="hidden" 
            ></textarea>
          </div>

          <label className="flex items-center gap-3 cursor-pointer p-4 border rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors mt-4">
            <input 
              type="checkbox" 
              name="hideSubmitButton" 
              checked={settings.hideSubmitButton} 
              onChange={handleChange} 
              className="w-5 h-5 accent-navy"
            />
            <div>
              <span className="font-bold block text-navy">Hide "Submit Enquiry" Button</span>
              <span className="text-sm text-gray-500">Check this box to remove the floating submit/checkout button on the Products page.</span>
            </div>
          </label>
        </div>

        {/* Popup Card Message Section */}
        <div className="md:col-span-2 border-t pt-8 mt-4 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b pb-4">
            <div>
              <div className="flex items-center gap-2">
                <Bell className="text-yellow w-6 h-6 fill-yellow" />
                <h3 className="text-xl font-bold text-navy">Welcome Popup Card Message</h3>
              </div>
              <p className="text-sm text-gray-500 mt-1">
                Display an engaging announcement popup card to visitors when they first open the website.
              </p>
            </div>
            
            <button
              type="button"
              onClick={() => setPreviewPopupOpen(true)}
              className="bg-navy text-yellow hover:bg-yellow hover:text-navy border border-navy px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 shadow-sm transition-all active:scale-95"
            >
              <Eye size={16} /> Preview Popup
            </button>
          </div>

          <label className="flex items-center gap-3 cursor-pointer p-4 border rounded-xl bg-blue-50/50 hover:bg-blue-50 transition-colors">
            <input 
              type="checkbox" 
              name="popupEnabled" 
              checked={settings.popupEnabled === true || settings.popupEnabled === 'true'} 
              onChange={handleChange} 
              className="w-5 h-5 accent-navy"
            />
            <div>
              <span className="font-bold block text-navy">Enable Welcome Popup Card</span>
              <span className="text-sm text-gray-600">When enabled, visitors will see this card when landing on the site.</span>
            </div>
          </label>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Card Title</label>
              <input 
                type="text" 
                name="popupTitle" 
                value={settings.popupTitle || ''} 
                onChange={handleChange} 
                className="w-full border p-2.5 rounded-lg outline-none focus:border-navy focus:ring-1 focus:ring-navy" 
                placeholder="e.g. 🎉 Diwali Bookings Open!" 
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Button Text (Call to Action)</label>
              <input 
                type="text" 
                name="popupButtonText" 
                value={settings.popupButtonText || ''} 
                onChange={handleChange} 
                className="w-full border p-2.5 rounded-lg outline-none focus:border-navy focus:ring-1 focus:ring-navy" 
                placeholder="e.g. Explore Crackers" 
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Button Link URL</label>
              <input 
                type="text" 
                name="popupButtonLink" 
                value={settings.popupButtonLink || ''} 
                onChange={handleChange} 
                className="w-full border p-2.5 rounded-lg outline-none focus:border-navy focus:ring-1 focus:ring-navy" 
                placeholder="e.g. /products or https://wa.me/918870379727" 
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Card Font Style (Neat Typography)</label>
              <select
                name="popupFont"
                value={settings.popupFont || 'font-jakarta'}
                onChange={handleChange}
                className="w-full border p-2.5 rounded-lg outline-none focus:border-navy focus:ring-1 focus:ring-navy font-medium bg-white"
              >
                <option value="font-jakarta">Plus Jakarta Sans (Modern, Clean & Neat - Recommended)</option>
                <option value="font-poppins">Poppins (Rounded, Friendly & Elegant)</option>
                <option value="font-outfit">Outfit (Sharp & Premium Geometric)</option>
                <option value="font-inter">Inter (Classic Minimalist & Crisp)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Card Banner Image (Optional)</label>
              <div className="flex flex-col gap-2">
                {settings.popupImage && (
                  <div className="relative inline-block w-40 h-24 rounded-lg overflow-hidden border shadow-sm group">
                    <img src={settings.popupImage} alt="Popup preview" className="w-full h-full object-cover" />
                    <button 
                      type="button" 
                      onClick={removePopupImage} 
                      className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 shadow hover:bg-red-700 text-xs"
                      title="Remove image"
                    >
                      &times;
                    </button>
                  </div>
                )}
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handlePopupImageUpload} 
                  className="w-full text-sm border p-2 rounded-lg outline-none file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-navy file:text-white hover:file:bg-navy/80" 
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-1">Card Message / Content</label>
              <textarea 
                name="popupMessage" 
                rows="4"
                value={settings.popupMessage || ''} 
                onChange={handleChange} 
                className="w-full border p-2.5 rounded-lg outline-none focus:border-navy focus:ring-1 focus:ring-navy text-sm" 
                placeholder="Write your announcement or welcome message here..."
              ></textarea>
            </div>
          </div>
        </div>
      </div>

      {previewPopupOpen && (
        <AnnouncementPopup 
          forceShow={true} 
          onClosePreview={() => setPreviewPopupOpen(false)} 
        />
      )}
    </div>
  );
}
