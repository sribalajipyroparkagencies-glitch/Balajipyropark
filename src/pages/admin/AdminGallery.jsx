import React, { useState, useEffect } from 'react';
import { getGallery, createGalleryItem, updateGalleryItem, deleteGalleryItem } from '../../services/api';
import { Plus, Trash2, Image as ImageIcon, Video, Edit2 } from 'lucide-react';

export default function AdminGallery() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [type, setType] = useState('photo'); // 'photo' or 'video'
  const [videoUrl, setVideoUrl] = useState('');
  const [photoData, setPhotoData] = useState('');
  const [title, setTitle] = useState('');

  const importOldVideos = async () => {
    if(!window.confirm("This will import the old default videos into the database. Continue?")) return;
    const oldVideos = [
      "https://www.youtube.com/embed/FrLyIWrqbEY",
      "https://www.youtube.com/embed/E6IuNuup7_w?si=-9tln_nwfkJhPB_A",
      "https://www.youtube.com/embed/vEjIYb13LdY?si=GkY_YpVeGj1rAdqn",
      "https://www.youtube.com/embed/AtctQKlepJU",
      "https://www.youtube.com/embed/9-YrVDusLMk",
      "https://www.youtube-nocookie.com/embed/T2vqd6lj-_0",
      "https://www.youtube.com/embed/rJsgf6SFxE4?controls=0",
      "https://www.youtube.com/embed/sz9emNbiMzk?controls=0",
      "https://www.youtube.com/embed/VpPPsYSMdZA?controls=0",
      "https://www.youtube.com/embed/Z8WJJB6JlUE?rel=0",
      "https://www.youtube.com/embed/Qr3NixBMeHk",
      "https://www.youtube.com/embed/GCCJTVtVlUQ"
    ];
    setLoading(true);
    try {
      for (let url of oldVideos) {
        await createGalleryItem({
          type: 'video',
          url: url,
          title: 'Old Cracker Demo'
        });
      }
      fetchGallery();
      alert("Old videos imported! You can now manage and rename them.");
    } catch (e) {
      alert("Failed to import old videos.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const data = await getGallery();
      setItems(data);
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
        setPhotoData(dataUrl);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    try {
      let finalUrl = type === 'photo' ? photoData : videoUrl;
      
      // Auto-convert standard youtube links to embed links
      if (type === 'video') {
        let videoId = '';
        if (finalUrl.includes('youtube.com/watch?v=')) {
          videoId = finalUrl.split('watch?v=')[1].split('&')[0];
        } else if (finalUrl.includes('youtu.be/')) {
          videoId = finalUrl.split('youtu.be/')[1].split('?')[0];
        } else if (finalUrl.includes('youtube.com/shorts/')) {
          videoId = finalUrl.split('shorts/')[1].split('?')[0];
        }
        
        if (videoId) {
          finalUrl = `https://www.youtube.com/embed/${videoId}`;
        }
      }

      const dataToSave = {
        type,
        url: finalUrl,
        title: title.trim(),
        createdAt: new Date().toISOString()
      };
      
      if(!dataToSave.url) {
        alert("Please provide an image or video link");
        return;
      }

      await createGalleryItem(dataToSave);
      fetchGallery();
      setIsModalOpen(false);
      setPhotoData('');
      setVideoUrl('');
      setTitle('');
    } catch (e) {
      alert("Failed to save to gallery");
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Delete this media?")) return;
    try {
      await deleteGalleryItem(id);
      fetchGallery();
    } catch (e) {
      alert("Failed to delete media");
    }
  };

  const handleEditTitle = async (id, currentTitle) => {
    const newTitle = window.prompt("Enter new title:", currentTitle || "");
    if (newTitle !== null && newTitle.trim() !== currentTitle) {
      try {
        await updateGalleryItem(id, { title: newTitle.trim() });
        fetchGallery();
      } catch (e) {
        alert("Failed to update title");
      }
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col h-[calc(100vh-140px)]">
      <div className="p-4 border-b flex justify-between items-center bg-gray-50">
        <h2 className="text-xl font-bold text-navy">Manage Gallery</h2>
        <div className="flex gap-2">
          <button onClick={importOldVideos} className="bg-gray-200 text-gray-700 px-3 py-2 rounded font-bold hover:bg-gray-300 text-sm flex items-center">
            Import Old Videos
          </button>
          <button onClick={() => setIsModalOpen(true)} className="bg-blue-500 text-white px-4 py-2 rounded font-bold hover:bg-blue-600 flex items-center gap-2">
            <Plus size={18} /> Add Media
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4">
        {loading ? <p>Loading...</p> : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {items.map(item => (
              <div key={item.id} className="border rounded-lg overflow-hidden relative group">
                {item.type === 'photo' ? (
                  <img src={item.url} className="w-full h-32 object-cover" alt="gallery" />
                ) : (
                  <div className="w-full h-32 bg-black flex flex-col items-center justify-center relative p-2 text-center">
                    <Video className="text-white/50 w-8 h-8 mb-1" />
                    <span className="text-white text-xs font-bold line-clamp-2 px-1">{item.title || "Untitled Video"}</span>
                    <span className="absolute bottom-1 right-2 text-[10px] text-white bg-red-600 px-1 rounded">YT</span>
                  </div>
                )}
                
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-4 transition-opacity">
                  <button onClick={() => handleEditTitle(item.id, item.title)} className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transform hover:scale-110" title="Edit Title">
                    <Edit2 size={20}/>
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transform hover:scale-110" title="Delete Media">
                    <Trash2 size={20}/>
                  </button>
                </div>
              </div>
            ))}
            {items.length === 0 && <p className="col-span-full text-center text-gray-500 py-8">No media added yet.</p>}
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h3 className="font-bold text-xl mb-4 text-navy">Add New Media</h3>
            
            <div className="flex gap-4 mb-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" checked={type === 'photo'} onChange={() => setType('photo')} />
                <span className="font-bold flex items-center gap-1"><ImageIcon size={16}/> Photo</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" checked={type === 'video'} onChange={() => setType('video')} />
                <span className="font-bold flex items-center gap-1"><Video size={16}/> YouTube Video</span>
              </label>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-bold mb-1 text-gray-700">Title / Name</label>
              <input 
                type="text" 
                value={title} 
                onChange={e => setTitle(e.target.value)} 
                placeholder={type === 'video' ? "e.g., 1000 Wala Mega Burst" : "e.g., Shop Display"} 
                className="w-full border p-2 rounded outline-none focus:border-navy"
              />
            </div>

            {type === 'photo' ? (
              <div className="mb-6">
                <label className="block text-sm font-bold mb-2 text-gray-700">Upload Photo</label>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full text-sm border p-2 rounded" />
                {photoData && <img src={photoData} className="mt-4 h-32 w-full object-cover rounded" alt="preview" />}
              </div>
            ) : (
              <div className="mb-6">
                <label className="block text-sm font-bold mb-2 text-gray-700">YouTube Embed Link</label>
                <input 
                  type="text" 
                  placeholder="https://www.youtube.com/embed/..." 
                  className="w-full border p-2 rounded outline-none focus:border-navy"
                  value={videoUrl}
                  onChange={e => setVideoUrl(e.target.value)}
                />
                <p className="text-xs text-gray-500 mt-1">Must be an embed link, not a standard watch link.</p>
              </div>
            )}

            <div className="flex justify-end gap-2">
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-gray-200 rounded font-bold hover:bg-gray-300">Cancel</button>
              <button onClick={handleSave} className="px-4 py-2 bg-blue-500 text-white rounded font-bold hover:bg-blue-600">Save to Gallery</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
