import React, { useState, useEffect } from 'react';
import { getBlogs } from '../services/api';

export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBlog, setSelectedBlog] = useState(null);

  useEffect(() => {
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
    fetchBlogs();
  }, []);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-navy mb-8">Sivakasi Crackers Blog</h1>
      {loading ? (
        <div className="flex justify-center py-20 text-navy font-bold text-xl">Loading Blogs...</div>
      ) : blogs.length === 0 ? (
        <div className="flex justify-center py-20 text-gray-500">No blog posts found. Check back later!</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map(blog => (
            <div key={blog.id} className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
              {blog.image ? (
                <img src={blog.image} alt={blog.title} className="w-full h-48 object-cover" />
              ) : (
                <div className="bg-gray-200 h-48 flex items-center justify-center text-gray-400">No Image</div>
              )}
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="font-bold text-xl mb-2 text-navy">{blog.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3 flex-grow">{blog.excerpt || (blog.content ? blog.content.substring(0, 100) : '')}...</p>
                <button 
                  onClick={() => setSelectedBlog(blog)}
                  className="mt-auto text-yellow font-bold bg-navy py-2 rounded hover:bg-opacity-90 transition-colors w-full"
                >
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Blog Modal */}
      {selectedBlog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden relative">
            
            {/* Close button */}
            <button 
              onClick={() => setSelectedBlog(null)}
              className="absolute top-4 right-4 bg-red-100 hover:bg-red-200 text-red-600 rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg transition-colors z-10"
            >
              ×
            </button>

            {/* Modal Content - Scrollable */}
            <div className="overflow-y-auto w-full h-full">
              {selectedBlog.image && (
                <div className="w-full h-64 sm:h-80 relative">
                  <img src={selectedBlog.image} alt={selectedBlog.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
              )}
              
              <div className="p-6 sm:p-10">
                <h2 className="text-3xl font-black text-navy mb-6">{selectedBlog.title}</h2>
                <div className="prose max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {selectedBlog.content}
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
