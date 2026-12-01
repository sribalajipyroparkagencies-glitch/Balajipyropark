import React, { useState, useEffect } from 'react';
import { Printer, Trash2, X } from 'lucide-react';
import { getAdminOrders, updateOrderStatus, deleteOrder, deleteMultipleOrders } from '../../services/api';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filtering and Pagination
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesLimit, setEntriesLimit] = useState(10);
  const [fromId, setFromId] = useState('');
  const [toId, setToId] = useState('');

  // Modals and Printing
  const [viewingOrder, setViewingOrder] = useState(null); // For Full View
  const [printingIds, setPrintingIds] = useState(null); // null means print all

  useEffect(() => {
    fetchOrders();

    const handleAfterPrint = () => setPrintingIds(null);
    window.addEventListener('afterprint', handleAfterPrint);
    return () => window.removeEventListener('afterprint', handleAfterPrint);
  }, []);

  const fetchOrders = async () => {
    try {
      const fetchedOrders = await getAdminOrders();
      setOrders(fetchedOrders);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleSelect = (id) => {
    setSelectedOrders(prev => 
      prev.includes(id) ? prev.filter(orderId => orderId !== id) : [...prev, id]
    );
  };

  // --- Deletion Functions ---
  const handleDeleteDoc = async (docId, orderId) => {
    try {
      await deleteOrder(orderId);
      setOrders(prev => prev.filter(o => o.orderId !== orderId));
    } catch (error) {
      console.error("Error deleting order:", error);
      alert("Failed to delete order");
    }
  };

  const handleDeleteAll = async () => {
    if(window.confirm("Are you sure you want to delete ALL orders?")) {
      try {
        const ids = orders.map(o => o.orderId);
        await deleteMultipleOrders(ids);
        setOrders([]);
        setSelectedOrders([]);
      } catch (err) {
        console.error(err);
        alert("Failed to delete all orders");
      }
    }
  };

  const handleSelectedDelete = async () => {
    if(selectedOrders.length === 0) return alert("No orders selected");
    if(window.confirm(`Delete ${selectedOrders.length} selected orders?`)) {
      try {
        await deleteMultipleOrders(selectedOrders);
        setOrders(prev => prev.filter(o => !selectedOrders.includes(o.orderId)));
        setSelectedOrders([]);
      } catch (err) {
        console.error(err);
        alert("Failed to delete selected orders");
      }
    }
  };

  const handleRangeDelete = async () => {
    if(!fromId || !toId) return alert("Please enter both From Order ID and To Order ID");
    const toDelete = orders.filter(o => {
      const targetVal = o.orderNumber !== undefined ? o.orderNumber : parseInt(o.orderId, 10);
      const fromNum = parseInt(fromId, 10);
      const toNum = parseInt(toId, 10);
      
      if (!isNaN(targetVal) && !isNaN(fromNum) && !isNaN(toNum)) {
        return targetVal >= fromNum && targetVal <= toNum;
      }
      return o.orderId >= fromId && o.orderId <= toId;
    });
    if(toDelete.length === 0) return alert("No orders found in this range");
    if(window.confirm(`Delete ${toDelete.length} orders in range?`)) {
      try {
        const ids = toDelete.map(o => o.orderId);
        await deleteMultipleOrders(ids);
        setOrders(prev => prev.filter(o => !ids.includes(o.orderId)));
      } catch (err) {
        console.error(err);
        alert("Failed to delete orders in range");
      }
    }
  };

  // --- Printing Functions ---
  const triggerPrint = (idsToPrint = null) => {
    setPrintingIds(idsToPrint);
    setTimeout(() => {
      window.print();
    }, 500); // 500ms allows React enough time to render large tables before the browser captures it
  };

  const handlePrintAll = () => triggerPrint(orders.map(o => o.orderId));
  
  const handleSelectedPrint = () => {
    if(selectedOrders.length === 0) return alert("No orders selected");
    triggerPrint(selectedOrders);
  };

  const handleRangePrint = () => {
    if(!fromId || !toId) return alert("Please enter both From Order ID and To Order ID");
    const toPrint = orders.filter(o => {
      const targetVal = o.orderNumber !== undefined ? o.orderNumber : parseInt(o.orderId, 10);
      const fromNum = parseInt(fromId, 10);
      const toNum = parseInt(toId, 10);
      
      if (!isNaN(targetVal) && !isNaN(fromNum) && !isNaN(toNum)) {
        return targetVal >= fromNum && targetVal <= toNum;
      }
      return o.orderId >= fromId && o.orderId <= toId;
    }).map(o => o.orderId);
    if(toPrint.length === 0) return alert("No orders found in this range");
    triggerPrint(toPrint);
  };

  const handleRowPrint = (orderId) => {
    triggerPrint([orderId]);
  };

  // --- Other Actions ---
  const handleSendMessage = (phone, orderId) => {
    const text = encodeURIComponent(`Hello, your order #${orderId} from Sri Balaji Agencies is being processed.`);
    window.open(`https://wa.me/91${phone}?text=${text}`, '_blank');
  };

  const handleMakeCompleted = async (order) => {
    const newStatus = order.shippingStatus === 'Completed' ? 'Pending' : 'Completed';
    try {
      await updateOrderStatus(order.orderId, { shippingStatus: newStatus });
      setOrders(orders.map(o => o.orderId === order.orderId ? { ...o, shippingStatus: newStatus } : o));
    } catch(err) {
      console.error(err);
      alert("Failed to update status");
    }
  };

  const handlePaymentStatus = async (order) => {
    const newStatus = order.paymentStatus === 'Paid' ? 'Pending' : 'Paid';
    try {
      await updateOrderStatus(order.orderId, { paymentStatus: newStatus });
      setOrders(orders.map(o => o.orderId === order.orderId ? { ...o, paymentStatus: newStatus } : o));
    } catch(err) {
      console.error(err);
      alert("Failed to update payment status");
    }
  };

  // --- Filtering ---
  const filteredOrders = orders.filter(order => {
    // 1. Range Filter (fromId and toId)
    if (fromId || toId) {
      const targetVal = order.orderNumber !== undefined ? order.orderNumber : parseInt(order.orderId, 10);
      const fromNum = fromId ? parseInt(fromId, 10) : -Infinity;
      const toNum = toId ? parseInt(toId, 10) : Infinity;
      
      if (!isNaN(targetVal)) {
        if (targetVal < fromNum || targetVal > toNum) {
          return false;
        }
      } else {
        // Fallback for non-numeric IDs
        if (fromId && order.orderId < fromId) return false;
        if (toId && order.orderId > toId) return false;
      }
    }

    // 2. Text Search Filter
    if(searchTerm) {
      const term = searchTerm.toLowerCase();
      return (
        String(order.orderId).toLowerCase().includes(term) ||
        (order.orderNumber !== undefined && String(order.orderNumber).includes(term)) ||
        (order.name && order.name.toLowerCase().includes(term)) ||
        (order.phone && order.phone.includes(term))
      );
    }
    return true;
  });

  // If printing, show ONLY the requested IDs and bypass the slice limit entirely
  const displayedOrders = printingIds 
    ? orders.filter(o => printingIds.includes(o.orderId))
    : filteredOrders.slice(0, entriesLimit);


  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden print:overflow-visible print:shadow-none relative">
      {/* Top Action Bar */}
      <div className="p-4 border-b flex flex-wrap justify-between items-center bg-gray-50 gap-4 print:hidden">
        <div className="flex gap-2 w-full md:w-auto">
          <button onClick={handleDeleteAll} className="bg-red-500 text-white px-3 py-1.5 rounded text-sm font-bold hover:bg-red-600 flex-1 md:flex-none">Delete All</button>
          <button onClick={handlePrintAll} className="bg-blue-500 text-white px-3 py-1.5 rounded text-sm font-bold hover:bg-blue-600 flex flex-1 md:flex-none items-center justify-center gap-2">
            <Printer size={16} /> Print All
          </button>
        </div>
        <div className="flex gap-2 items-center">
          <input type="text" placeholder="From Order ID" value={fromId} onChange={e => setFromId(e.target.value)} className="border px-2 py-1.5 rounded text-sm w-32 outline-none focus:border-navy" />
          <input type="text" placeholder="To Order ID" value={toId} onChange={e => setToId(e.target.value)} className="border px-2 py-1.5 rounded text-sm w-32 outline-none focus:border-navy" />
          <button onClick={handleRangePrint} className="bg-blue-500 text-white px-3 py-1.5 rounded text-sm font-bold hover:bg-blue-600">PRINT</button>
          <button onClick={handleRangeDelete} className="bg-red-500 text-white px-3 py-1.5 rounded text-sm font-bold hover:bg-red-600">DELETE</button>
        </div>
        <div className="flex gap-2">
          <button onClick={handleSelectedDelete} className="bg-red-500 text-white px-3 py-1.5 rounded text-sm font-bold hover:bg-red-600">Selected Delete</button>
          <button onClick={handleSelectedPrint} className="bg-blue-500 text-white px-3 py-1.5 rounded text-sm font-bold hover:bg-blue-600">Selected Print</button>
        </div>
      </div>

      <div className="p-4 flex flex-col md:flex-row justify-between items-start md:items-center bg-white border-b gap-4 print:hidden">
        <div className="flex items-center gap-2 text-sm w-full md:w-auto">
          <span>Show</span>
          <select value={entriesLimit} onChange={e => setEntriesLimit(Number(e.target.value))} className="border rounded px-2 py-1 outline-none">
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
            <option value={9999}>All</option>
          </select>
          <span>entries</span>
        </div>
        <div className="flex items-center gap-2 text-sm w-full md:w-auto">
          <span className="whitespace-nowrap">Search:</span>
          <input type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Name, phone, or ID..." className="border px-2 py-1 rounded outline-none focus:border-navy" />
        </div>
      </div>

      {/* Orders Table */}
      <div className={`overflow-x-auto print:overflow-visible ${viewingOrder ? 'print:hidden' : ''}`}>
        <table className="w-full text-sm text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b">
              <th className="p-3 border-r font-bold text-gray-700 whitespace-nowrap">SL.</th>
              <th className="p-3 border-r font-bold text-gray-700">Customer Details</th>
              <th className="p-3 border-r font-bold text-gray-700">Product Details</th>
              <th className="p-3 border-r font-bold text-gray-700">Payment Information</th>
              <th className="p-3 border-r font-bold text-gray-700">Paid Amount</th>
              <th className="p-3 border-r font-bold text-gray-700">Payment Status</th>
              <th className="p-3 border-r font-bold text-gray-700">Shipping Status</th>
              <th className="p-3 border-r font-bold text-gray-700 print:hidden">Action</th>
              <th className="p-3 font-bold text-gray-700 text-center print:hidden">select</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="9" className="p-4 text-center font-bold text-gray-500">Loading Orders...</td></tr>
            ) : displayedOrders.length === 0 ? (
              <tr><td colSpan="9" className="p-4 text-center font-bold text-gray-500">No orders found.</td></tr>
            ) : displayedOrders.map((order, idx) => (
              <tr 
                key={order.orderId} 
                className="border-b hover:bg-[#e6ffcc] bg-[#dcedc8] transition-colors"
              >
                <td className="p-3 border-r align-top">{idx + 1}</td>
                <td className="p-3 border-r align-top">
                  <div className="space-y-1 text-xs">
                    <p><strong>Store Name:</strong> {order.storeName || 'N/A'}</p>
                    <p><strong>Order No:</strong> {order.orderNumber !== undefined ? order.orderNumber : 'N/A'}</p>
                    <p><strong>Order Id:</strong> {order.orderId || 'N/A'}</p>
                    <p><strong>Date:</strong> {order.createdAt ? new Date(order.createdAt).toLocaleString() : 'N/A'}</p>
                    <p><strong>Name:</strong> {order.name}</p>
                    <p><strong>Email:</strong> {order.email}</p>
                    <p><strong>Phone:</strong> {order.phone}</p>
                    <p><strong>Address:</strong><br/>{order.address}</p>
                    <button onClick={() => handleSendMessage(order.phone, order.orderId)} className="w-full mt-2 bg-orange-400 text-white font-bold py-1.5 rounded hover:bg-orange-500 print:hidden">
                      Send Message
                    </button>
                  </div>
                </td>
                <td className="p-3 border-r align-top print:hidden">
                  <button onClick={() => setViewingOrder(order)} className="bg-orange-400 text-white px-4 py-1 rounded font-bold hover:bg-orange-500 text-xs">Full View</button>
                </td>
                <td className="p-3 border-r align-top"></td>
                <td className="p-3 border-r align-top">₹{order.paidAmount}</td>
                <td className="p-3 border-r align-top">
                  <div className="flex flex-col gap-2">
                    <span className={`font-bold ${order.paymentStatus === 'Paid' ? 'text-green-700' : 'text-red-600'}`}>{order.paymentStatus}</span>
                    <button onClick={() => handlePaymentStatus(order)} className={`text-white px-2 py-1 rounded font-bold text-xs w-max print:hidden ${order.paymentStatus === 'Paid' ? 'bg-gray-500 hover:bg-gray-600' : 'bg-green-600 hover:bg-green-700'}`}>
                      {order.paymentStatus === 'Paid' ? 'Mark Pending' : 'Mark as Paid'}
                    </button>
                  </div>
                </td>
                <td className="p-3 border-r align-top">
                  <div className="flex flex-col gap-2">
                    <span className={`font-bold ${order.shippingStatus === 'Completed' ? 'text-green-700' : 'text-gray-700'}`}>{order.shippingStatus}</span>
                    <button onClick={() => handleMakeCompleted(order)} className={`text-white px-2 py-1 rounded font-bold text-xs w-max print:hidden ${order.shippingStatus === 'Completed' ? 'bg-gray-500 hover:bg-gray-600' : 'bg-orange-400 hover:bg-orange-500'}`}>
                      {order.shippingStatus === 'Completed' ? 'Mark Pending' : 'Make Completed'}
                    </button>
                  </div>
                </td>
                <td className="p-3 border-r align-top text-center print:hidden">
                  <button 
                    onClick={() => handleRowPrint(order.orderId)}
                    className="bg-blue-500 text-white px-3 py-1.5 rounded font-bold hover:bg-blue-600 text-xs w-full mb-2 flex items-center justify-center gap-1"
                  >
                    <Printer size={14} /> Print
                  </button>
                  <button 
                    onClick={() => {
                      if(window.confirm("Delete this order?")) handleDeleteDoc(order.docId, order.orderId);
                    }}
                    className="bg-red-500 text-white px-3 py-1.5 rounded font-bold hover:bg-red-600 text-xs w-full flex items-center justify-center gap-1"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </td>
                <td className="p-3 align-top text-center print:hidden">
                  <input 
                    type="checkbox" 
                    checked={selectedOrders.includes(order.orderId)}
                    onChange={() => toggleSelect(order.orderId)}
                    className="w-4 h-4 cursor-pointer"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Full View Modal / Invoice */}
      {viewingOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 print:p-0 print:bg-white print:static print:block">
          <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] flex flex-col print:shadow-none print:max-w-full print:max-h-full overflow-hidden">
            
            {/* Modal Header */}
            <div className="p-4 border-b flex justify-between items-center bg-gray-50 print:hidden">
              <h3 className="font-bold text-lg text-navy">Order Details #{viewingOrder.orderId}</h3>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => window.print()}
                  className="bg-blue-500 text-white px-4 py-1.5 rounded font-bold hover:bg-blue-600 text-sm flex items-center gap-2"
                >
                  <Printer size={16} /> Print Invoice
                </button>
                <button onClick={() => setViewingOrder(null)} className="text-gray-500 hover:text-red-500">
                  <X size={24}/>kj
                </button>
              </div>
            </div>

            {/* Modal / Print Body */}
            <div className="p-6 overflow-y-auto print:overflow-visible print:p-0">
              
              {/* Invoice Header (Shows mainly in print, or nicely on screen) */}
              <div className="mb-8 border-b pb-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-2xl font-black text-navy uppercase">Sri Balaji Agencies</h2>
                    <p className="text-sm text-gray-600">Sivakasi Crackers Wholesale</p>
                  </div>
                  <div className="text-right">
                    <h2 className="text-xl font-bold text-gray-800">INVOICE</h2>
                    <p className="text-sm font-bold text-navy">Order #{viewingOrder.orderId}</p>
                    <p className="text-xs text-gray-500">Date: {viewingOrder.createdAt ? new Date(viewingOrder.createdAt).toLocaleString() : 'N/A'}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div>
                    <h3 className="font-bold text-gray-700 border-b pb-1 mb-2">Customer Details</h3>
                    <p className="text-sm font-bold text-navy">{viewingOrder.name}</p>
                    <p className="text-sm text-gray-600">{viewingOrder.phone}</p>
                    <p className="text-sm text-gray-600">{viewingOrder.email}</p>
                    <p className="text-sm text-gray-600 mt-1">{viewingOrder.address}</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-700 border-b pb-1 mb-2">Order Info</h3>
                    <p className="text-sm"><span className="font-bold">Payment Status:</span> {viewingOrder.paymentStatus}</p>
                    <p className="text-sm"><span className="font-bold">Shipping Status:</span> {viewingOrder.shippingStatus}</p>
                    <p className="text-sm"><span className="font-bold">Total Amount:</span> ₹{viewingOrder.paidAmount}</p>
                  </div>
                </div>
              </div>

              <h3 className="font-bold text-gray-700 mb-3">Order Items</h3>
              {viewingOrder.items && viewingOrder.items.length > 0 ? (
                <table className="w-full text-sm text-left border-collapse border border-gray-200">
                  <thead>
                    <tr className="bg-gray-100 text-gray-700">
                      <th className="p-3 border border-gray-200">Product Name</th>
                      <th className="p-3 border border-gray-200 text-center">Unit Price</th>
                      <th className="p-3 border border-gray-200 text-center">Qty</th>
                      <th className="p-3 border border-gray-200 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {viewingOrder.items.map((item, i) => (
                      <tr key={i} className="border-b border-gray-200">
                        <td className="p-3 border border-gray-200 font-medium">{item.name}</td>
                        <td className="p-3 border border-gray-200 text-center">₹{item.discount_price}</td>
                        <td className="p-3 border border-gray-200 text-center">{item.qty}</td>
                        <td className="p-3 border border-gray-200 text-right font-bold">₹{item.total}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-gray-50">
                      <td colSpan="3" className="p-3 border border-gray-200 text-right font-bold text-gray-700">Grand Total:</td>
                      <td className="p-3 border border-gray-200 text-right font-black text-navy text-lg">₹{viewingOrder.paidAmount}</td>
                    </tr>
                  </tfoot>
                </table>
              ) : (
                <p className="text-gray-500 italic">No products recorded for this order.</p>
              )}
              
              <div className="mt-12 text-center text-sm text-gray-500 hidden print:block">
                <p>Thank you for your business!</p>
                <p>Sri Balaji Agencies - Sivakasi</p>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
