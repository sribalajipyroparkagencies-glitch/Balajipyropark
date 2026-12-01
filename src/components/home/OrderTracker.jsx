import React, { useState } from 'react';
import { trackOrder } from '../../services/api';

export default function OrderTracker() {
  const [orderId, setOrderId] = useState('');
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!orderId.trim()) return;
    
    setLoading(true);
    setError('');
    setOrder(null);
    
    try {
      const data = await trackOrder(orderId.trim());
      setOrder(data);
    } catch (err) {
      console.error(err);
      setError(err.message || 'No order found with this ID. Please check and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="py-16 bg-white border-b border-gray-100 print:py-0 print:border-none">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h2 className="text-3xl font-black text-navy uppercase tracking-wider mb-4 no-print">Track Your Order & Invoice</h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto no-print">
          Enter the Order ID you received via SMS to track your order status or download a copy of your invoice.
        </p>

        <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4 justify-center max-w-xl mx-auto mb-10 no-print">
          <input 
            type="text" 
            placeholder="Enter your Order ID (e.g. 1024)" 
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            className="flex-1 border-2 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-navy"
            required
          />
          <button 
            type="submit" 
            disabled={loading}
            className="bg-navy text-white px-8 py-3 rounded-lg font-bold hover:bg-yellow hover:text-navy transition-colors disabled:bg-gray-400"
          >
            {loading ? 'Searching...' : 'Track Order'}
          </button>
        </form>

        {error && <div className="text-red-500 font-bold mb-8 no-print">{error}</div>}

        {order && (
          <div className="bg-gray-50 border border-gray-200 p-6 sm:p-10 rounded-xl shadow-lg text-left mt-8 print-section print:shadow-none print:m-0 print:w-full">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b-2 border-navy pb-4 mb-6">
              <div>
                <h3 className="text-2xl font-black text-navy">Sri Balaji Agencies</h3>
                <p className="text-gray-500 text-sm mt-1">Order Invoice</p>
              </div>
              <div className="text-left sm:text-right mt-4 sm:mt-0">
                <p className="font-bold text-gray-800">Order ID: #{order.orderId}</p>
                <p className="text-sm text-gray-500">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="font-bold text-gray-700 border-b pb-1 mb-2">Customer Details</h4>
                <p className="font-bold text-navy">{order.name}</p>
                <p className="text-gray-600 text-sm">{order.phone}</p>
                <p className="text-gray-600 text-sm mt-1 max-w-xs">{order.address}</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-700 border-b pb-1 mb-2">Order Status</h4>
                <p className="font-bold text-sm">
                  Payment: <span className={order.paymentStatus === 'Pending' ? 'text-orange-500' : 'text-green-600'}>{order.paymentStatus}</span>
                </p>
                <p className="font-bold text-sm mt-1">
                  Shipping: <span className={order.shippingStatus === 'Pending' ? 'text-orange-500' : 'text-green-600'}>{order.shippingStatus}</span>
                </p>
              </div>
            </div>

            <table className="w-full text-left border-collapse mb-6 text-sm sm:text-base">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-3">Product</th>
                  <th className="p-3 text-center">Qty</th>
                  <th className="p-3 text-right">Price</th>
                  <th className="p-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {order.items?.map((item, idx) => (
                  <tr key={idx} className="border-b border-gray-200">
                    <td className="p-3 font-medium text-gray-800">{item.name}</td>
                    <td className="p-3 text-center">{item.qty}</td>
                    <td className="p-3 text-right">₹{item.discount_price}</td>
                    <td className="p-3 text-right font-bold">₹{item.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex justify-end border-t-2 border-gray-200 pt-4 mb-8">
              <div className="text-right">
                <p className="text-gray-500 text-sm uppercase font-bold tracking-wider mb-1">Total Amount Paid</p>
                <p className="text-3xl font-black text-green-600">₹{order.paidAmount}</p>
              </div>
            </div>

            <div className="text-center no-print">
              <button 
                onClick={handlePrint} 
                className="bg-green-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-700 transition-colors inline-flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5 4v3H4a2 2 0 00-2 2v3a2 2 0 002 2h1v2a2 2 0 002 2h6a2 2 0 002-2v-2h1a2 2 0 002-2V9a2 2 0 00-2-2h-1V4a2 2 0 00-2-2H7a2 2 0 00-2 2zm8 0H7v3h6V4zm0 8H7v4h6v-4z" clipRule="evenodd" />
                </svg>
                Print Invoice
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
