import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import { getProducts } from '../services/api';
import staticProductsData from '../data/products.json';
import { Helmet } from 'react-helmet-async';
import { useSettings } from '../contexts/SettingsContext';

export default function Products() {
  const navigate = useNavigate();
  const [productsData, setProductsData] = useState([]);
  const [loading, setLoading] = useState(true);

  const [quantities, setQuantities] = useState(() => {
    const saved = sessionStorage.getItem('cartQuantities');
    return saved ? JSON.parse(saved) : {};
  });
  const [zoomedImage, setZoomedImage] = useState(null);
  const { settings } = useSettings();

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    sessionStorage.setItem('cartQuantities', JSON.stringify(quantities));
  }, [quantities]);

  const fetchProducts = async () => {
    try {
      const prods = await getProducts();

      // Group by category
      const grouped = {};
      prods.forEach(p => {
        if (p.status === 'Inactive') return; // Hide inactive products
        const cat = p.category || "Uncategorized";
        if (!grouped[cat]) grouped[cat] = { category: cat, products: [] };
        grouped[cat].products.push(p);
      });

      // Restore the original category order
      const categoryOrder = staticProductsData.map(c => c.category);

      const finalData = Object.values(grouped).map(catData => {
        catData.products.sort((a, b) => {
          return (parseFloat(a.discount_price) || 0) - (parseFloat(b.discount_price) || 0);
        });
        return catData;
      }).filter(cat => cat.products && cat.products.length > 0); // Remove empty categories

      setProductsData(finalData);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const sortedProductsData = useMemo(() => {
    if (!productsData.length) return [];

    let categoryOrder = staticProductsData.map(c => c.category);
    if (settings.categoryOrderText) {
      categoryOrder = settings.categoryOrderText.split(',').map(s => s.trim()).filter(Boolean);
    }

    return [...productsData].sort((a, b) => {
      const indexA = categoryOrder.findIndex(cat => cat.toLowerCase() === a.category.toLowerCase());
      const indexB = categoryOrder.findIndex(cat => cat.toLowerCase() === b.category.toLowerCase());

      if (indexA !== -1 && indexB !== -1) return indexA - indexB;
      if (indexA !== -1) return -1;
      if (indexB !== -1) return 1;
      return a.category.localeCompare(b.category);
    });
  }, [productsData, settings.categoryOrderText]);

  const handleQuantityChange = (categoryIndex, productIndex, value) => {
    const qty = parseInt(value, 10);
    setQuantities(prev => ({
      ...prev,
      [`${categoryIndex}-${productIndex}`]: isNaN(qty) || qty < 0 ? 0 : qty
    }));
  };

  const calculateTotal = (categoryIndex, productIndex, discountPrice) => {
    const qty = quantities[`${categoryIndex}-${productIndex}`] || 0;
    return qty * discountPrice;
  };

  const overallTotal = useMemo(() => {
    let total = 0;
    sortedProductsData.forEach((category, cIdx) => {
      category.products.forEach((product, pIdx) => {
        const qty = quantities[`${cIdx}-${pIdx}`] || 0;
        total += qty * (parseFloat(product.discount_price) || 0);
      });
    });
    return total;
  }, [quantities]);

  const totalItems = useMemo(() => {
    let count = 0;
    Object.values(quantities).forEach(qty => count += qty);
    return count;
  }, [quantities]);

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      <Helmet>
        <title>Sivakasi Crackers Price List 2024 | Wholesale Crackers Catalog</title>
        <meta name="description" content="Explore the Sivakasi crackers price list and wholesale cracker catalog from Sri Balaji Agencies. Find quality Diwali crackers at competitive prices and enquire today." />
        <meta name="keywords" content="Sivakasi crackers price list, wholesale crackers catalog, Sivakasi crackers wholesale, Diwali crackers price list, buy Sivakasi crackers, crackers price list, Sivakasi firecrackers" />
        <link rel="canonical" href="https://thesivakasicrackers.in/products" />
      </Helmet>

      {/* Banner Section */}
      <div
        className="bg-navy py-12 text-center text-white bg-cover bg-center"
        style={{ backgroundImage: 'url(/assets/uploads/banner_cart.jpg)', backgroundColor: '#1A215D' }}
      >
        <h1 className="text-4xl font-bold uppercase tracking-wider">Sivakasi Crackers Price List – Wholesale Crackers Catalog</h1>
        <p className="mt-2 text-white/80 text-sm">Quality firecrackers at wholesale prices directly from Sivakasi</p>
      </div>

      <div className="container max-w-7xl mx-auto px-2 sm:px-4 py-8">
        <form id="balaji-cart-form">
          <div className="bg-white rounded-lg shadow-xl overflow-hidden">
            {/* Fully Responsive Unified Table Header */}
            <div className="grid grid-cols-12 bg-navy text-white font-bold text-[11px] sm:text-[13px] md:text-sm uppercase tracking-wide items-stretch border-b border-gray-300">
              <div className="col-span-2 text-center py-2 md:py-3 border-r border-white/20 flex items-center justify-center">Image</div>
              <div className="col-span-4 text-left py-2 md:py-3 px-1 md:px-2 border-r border-white/20 flex items-center">Products</div>
              <div className="col-span-2 text-center py-2 md:py-3 border-r border-white/20 flex items-center justify-center">Price</div>
              <div className="col-span-2 text-center py-2 md:py-3 border-r border-white/20 flex items-center justify-center">Qty</div>
              <div className="col-span-2 text-center py-2 md:py-3 flex items-center justify-center">Amount</div>
            </div>

            {/* Loading State */}
            {loading ? (
              <div className="p-8 text-center text-gray-500 font-bold">Loading products from database...</div>
            ) : (
              sortedProductsData.map((category, cIdx) => (
                <div key={cIdx} className="mb-0">
                {/* Category Header */}
                <div className="bg-yellow text-navy font-bold text-center py-2 text-[11px] sm:text-sm md:text-base border-y border-gray-300 sticky top-0 z-10 uppercase tracking-wide">
                  {category.category}
                </div>

                <div className="divide-y divide-gray-200 border-x border-b border-gray-200 bg-[#FFFCF6]">
                  {category.products.map((product, pIdx) => (
                    <div key={pIdx} className="grid grid-cols-12 items-stretch hover:bg-white transition-colors duration-200 min-h-[85px]">
                      
                      {/* Photo */}
                      <div className="col-span-2 flex items-center justify-center p-0 md:p-2 border-r border-gray-200">
                        <div 
                          className="w-full md:w-16 aspect-square md:aspect-auto md:h-16 overflow-hidden cursor-pointer"
                          onClick={() => product.image && setZoomedImage(product.image)}
                        >
                          {product.image ? (
                            <img src={product.image} alt={product.name} className="w-full h-full object-contain" loading="lazy" />
                          ) : (
                            <div className="w-full h-full bg-gray-100 flex items-center justify-center text-[8px] md:text-xs text-gray-400">No Img</div>
                          )}
                        </div>
                      </div>

                      {/* Name & Content */}
                      <div className="col-span-4 flex flex-col justify-center p-1 md:p-2 border-r border-gray-200">
                        <div className="text-gray-800 text-[15px] sm:text-base md:text-base leading-tight break-words pr-0.5">{product.name}</div>
                        <div className="text-[#9A0059] text-[15px] sm:text-[15px] md:text-sm leading-tight mt-1 pr-0.5">{product.content}</div>
                      </div>

                      {/* Prices */}
                      <div className="col-span-2 flex flex-col items-center justify-center p-1 border-r border-gray-200 gap-1.5 md:gap-1">
                        <span className="line-through text-red-500 text-[15px] sm:text-[15px] md:text-sm leading-none">₹{product.actual_price}</span>
                        <span className="text-green-700 text-[15px] sm:text-base md:text-base leading-none">₹{product.discount_price}</span>
                      </div>

                      {/* Qty */}
                      <div className="col-span-2 flex items-center justify-center p-1 border-r border-gray-200">
                        <input 
                          type="number" 
                          min="0"
                          className="w-full max-w-[46px] md:max-w-[70px] h-[36px] md:h-auto md:py-1 border border-gray-300 rounded-[2px] px-0.5 md:px-2 text-center focus:outline-none focus:border-navy text-[15px] sm:text-base md:text-base m-0 bg-white"
                          value={quantities[`${cIdx}-${pIdx}`] || ''}
                          onChange={(e) => handleQuantityChange(cIdx, pIdx, e.target.value)}
                        />
                      </div>

                      {/* Total */}
                      <div className="col-span-2 flex items-center justify-center text-gray-800 text-[15px] sm:text-base md:text-base p-1 text-center break-all">
                        ₹{calculateTotal(cIdx, pIdx, product.discount_price)}
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            )))}
          </div>
        </form>
      </div>

      {/* Sticky Bottom Cart Summary */}
      {!settings.hideSubmitButton && (
        <div className="fixed bottom-0 left-0 right-0 bg-[#FFC107] border-t border-gray-300 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50 p-2 md:p-4">
          <div className="container max-w-7xl mx-auto flex items-center justify-between gap-3 px-2 sm:px-6">

            <div className="flex flex-col md:flex-row items-start md:items-center gap-1 md:gap-4 text-black font-bold text-sm sm:text-lg md:text-xl">
              <span>Grand Total : Rs. {overallTotal.toLocaleString()}</span>
              {overallTotal > 0 && overallTotal < 3000 && (
                <span className="text-[10px] sm:text-xs text-red-600">(Min. order ₹3000)</span>
              )}
            </div>

            <button
              className={`font-bold py-2 px-6 sm:px-10 rounded text-sm sm:text-lg shadow-md transition-colors ${overallTotal >= 3000
                  ? 'bg-[#9A0059] text-white hover:bg-opacity-90'
                  : 'bg-gray-400 text-gray-200 cursor-not-allowed'
                }`}
              onClick={() => {
                if (overallTotal >= 3000) {
                  const selectedItems = [];
                  sortedProductsData.forEach((category, cIdx) => {
                    category.products.forEach((product, pIdx) => {
                      const qty = quantities[`${cIdx}-${pIdx}`] || 0;
                      if (qty > 0) {
                        selectedItems.push({
                          ...product,
                          qty,
                          total: qty * (parseFloat(product.discount_price) || 0)
                        });
                      }
                    });
                  });
                  navigate('/checkout', { state: { selectedItems, overallTotal } });
                }
              }}
              disabled={overallTotal < 3000}
            >
              {overallTotal > 0 && overallTotal < 3000 ? `Add ₹${3000 - overallTotal}` : 'Submit'}
            </button>
          </div>
        </div>
      )}

      {/* Image Zoom Modal */}
      {zoomedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setZoomedImage(null)}
        >
          <button
            onClick={() => setZoomedImage(null)}
            className="absolute top-4 right-4 md:top-8 md:right-8 bg-white/10 hover:bg-white/20 text-white rounded-full p-2 transition-colors z-50"
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={zoomedImage}
            alt="Product Zoom"
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl transform transition-transform duration-300 scale-100 md:hover:scale-[1.02]"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

    </div>
  );
}

