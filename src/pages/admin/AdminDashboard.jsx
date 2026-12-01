import React, { useEffect, useState } from 'react';
import { useNavigate, Routes, Route, Link, useLocation } from 'react-router-dom';
import { getAdminStats, adminLogout } from '../../services/api';
import { LayoutDashboard, ShoppingCart, Package, LogOut, Settings, Image as ImageIcon, Menu, X } from 'lucide-react';
import AdminOrders from './AdminOrders';
import AdminProducts from './AdminProducts';
import AdminBlogs from './AdminBlogs';
import AdminGallery from './AdminGallery';
import AdminSettings from './AdminSettings';
import AdminSecurity from './AdminSecurity';
import { PenTool, Shield } from 'lucide-react';

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [stats, setStats] = useState({ total: 0, pending: 0, completed: 0 });
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }
    const savedUser = localStorage.getItem('adminUser');
    if (savedUser) {
      try { setUser(JSON.parse(savedUser)); } catch (e) {}
    }
    fetchStats();
    setLoading(false);
  }, [navigate]);

  const fetchStats = async () => {
    try {
      const data = await getAdminStats();
      setStats({
        total: data.total || 0,
        pending: data.pending || 0,
        completed: data.completed || 0,
        totalRevenue: data.totalRevenue || 0
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const handleLogout = () => {
    adminLogout();
    navigate('/admin/login');
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center font-bold text-navy">Loading Admin Panel...</div>;
  }

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
    { name: 'Orders', path: '/admin/orders', icon: <ShoppingCart size={20} /> },
    { name: 'Products', path: '/admin/products', icon: <Package size={20} /> },
    { name: 'Gallery', path: '/admin/gallery', icon: <ImageIcon size={20} /> },
    { name: 'Blogs', path: '/admin/blogs', icon: <PenTool size={20} /> },
    { name: 'Settings', path: '/admin/settings', icon: <Settings size={20} /> },
    { name: 'Security', path: '/admin/security', icon: <Shield size={20} /> },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100 font-sans print:block print:h-auto print:bg-white">
      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`fixed md:static inset-y-0 left-0 transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 transition-transform duration-300 ease-in-out w-64 bg-navy text-white flex flex-col shadow-xl z-30 print:hidden`}>
        <div className="flex justify-between items-center p-6 border-b border-white/10 text-center md:block relative">
          <div className="w-full text-center">
            <h2 className="text-2xl font-black text-yellow tracking-wider">ADMIN</h2>
            <p className="text-xs text-white/70 mt-1">Sri Balaji Agencies</p>
          </div>
          <button className="md:hidden text-white hover:text-yellow absolute right-4 top-6" onClick={() => setSidebarOpen(false)}>
            <X size={24} />
          </button>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
                  isActive 
                  ? 'bg-yellow text-navy shadow-md' 
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="text-sm truncate mb-4 px-2 text-white/60">
            {user?.email}
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white py-2.5 rounded-lg transition-colors font-bold"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden print:overflow-visible print:h-auto w-full">
        {/* Top Header */}
        <header className="bg-white shadow-sm h-16 flex items-center justify-between px-4 md:px-8 z-10 print:hidden">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)} 
              className="md:hidden text-gray-600 hover:text-navy"
            >
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-bold text-gray-800">
              {navItems.find(i => location.pathname === i.path || (i.path !== '/admin' && location.pathname.startsWith(i.path)))?.name || 'Dashboard'}
            </h1>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto print:overflow-visible print:h-auto p-6 lg:p-8">
          <Routes>
            <Route path="/" element={
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-blue-500">
                  <h3 className="text-gray-500 font-medium mb-1">Total Orders</h3>
                  <p className="text-3xl font-black text-navy">{stats.total}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-yellow">
                  <h3 className="text-gray-500 font-medium mb-1">Pending Orders</h3>
                  <p className="text-3xl font-black text-navy">{stats.pending}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-green-500">
                  <h3 className="text-gray-500 font-medium mb-1">Completed</h3>
                  <p className="text-3xl font-black text-navy">{stats.completed}</p>
                </div>
              </div>
            } />
            <Route path="/orders" element={<AdminOrders />} />
            <Route path="/products" element={<AdminProducts />} />
            <Route path="/gallery" element={<AdminGallery />} />
            <Route path="/blogs" element={<AdminBlogs />} />
            <Route path="/settings" element={<AdminSettings />} />
            <Route path="/security" element={<AdminSecurity />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
