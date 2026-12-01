import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { createOrder } from '../services/api';

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedItems = [], overallTotal = 0 } = location.state || {};

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    otp: '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOtpLoading, setIsOtpLoading] = useState(false);
  const [isVerifyLoading, setIsVerifyLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState(null);

  useEffect(() => {
    // Recaptcha no longer needed as we're switching to STPL SMS Gateway backend
  }, []);

  if (!selectedItems.length) {
    return (
      <div className="container mx-auto p-8 text-center min-h-[50vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4 text-navy">Your cart is empty</h2>
        <button onClick={() => navigate('/products')} className="bg-navy text-white px-6 py-2 rounded">Back to Products</button>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGetOTP = async () => {
    if (isOtpLoading) return;
    if (formData.phone.length < 10) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }
    
    setIsOtpLoading(true);
    
    try {
      const backendUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${backendUrl}/api/send-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ phone: formData.phone })
      });
      
      const data = await response.json();
      if (data.success) {
        setOtpSent(true);
        alert("OTP sent successfully!");
      } else {
        alert(data.message || "Failed to send OTP.");
      }
    } catch (error) {
      console.error("OTP Error:", error);
      alert("Failed to connect to the OTP server.");
    } finally {
      setIsOtpLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (isVerifyLoading) return;
    if (!formData.otp || formData.otp.length < 6) {
      alert("Please enter a valid OTP.");
      return;
    }
    
    setIsVerifyLoading(true);
    try {
      const backendUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${backendUrl}/api/verify-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ phone: formData.phone, otp: formData.otp })
      });
      
      const data = await response.json();
      if (data.success) {
        setOtpVerified(true);
        alert("Phone number verified successfully!");
      } else {
        alert(data.message || "Invalid OTP. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to connect to the OTP server.");
    } finally {
      setIsVerifyLoading(false);
    }
  };

  const handlePlaceOrder = async () => {
    if (!formData.fullName || !formData.phone || !formData.address) {
      alert("Please fill in at least your Full Name, Phone, and Address.");
      return;
    }
    if (!formData.state) {
      alert("Please select your State (Tamil Nadu or Karnataka).");
      return;
    }
    if (!otpVerified) {
      alert("Please verify your phone number using the OTP before placing the order.");
      return;
    }
    
    if (isSubmitting) return;
    setIsSubmitting(true);
    
    try {
      const orderPayload = {
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        address: `${formData.address}, ${formData.city}, ${formData.state}, ${formData.pincode}`,
        items: selectedItems.map(item => ({
          name: item.name || '',
          discount_price: item.discount_price || 0,
          qty: item.qty || 0,
          total: item.total || 0
        })),
        paidAmount: overallTotal
      };

      const result = await createOrder(orderPayload);
      sessionStorage.removeItem('cartQuantities');
      alert(`Order Placed Successfully! Your Order ID is ${result.orderId}.`);
      navigate('/');
    } catch (error) {
      console.error("Error placing order: ", error);
      alert(error.message || "Failed to place order. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20 pt-8">
      <div className="container mx-auto px-4 max-w-6xl font-sans">
        
        {/* Order Details */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="border-b-2 border-gray-200 mb-4 pb-2">
            <h2 className="text-2xl font-bold text-navy">
              Order Details <span className="text-gray-500 font-normal text-lg">[Minimum of Rs.3000]</span>
            </h2>
          </div>

          <div className="overflow-x-auto border border-gray-300 rounded">
            <table className="w-full text-center border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="py-3 px-2 border-r border-gray-400 font-bold uppercase text-sm">Serial</th>
                  <th className="py-3 px-2 border-r border-gray-400 font-bold uppercase text-sm">Photo</th>
                  <th className="py-3 px-2 border-r border-gray-400 font-bold uppercase text-sm w-[35%]">Name</th>
                  <th className="py-3 px-2 border-r border-gray-400 font-bold uppercase text-sm">Price</th>
                  <th className="py-3 px-2 border-r border-gray-400 font-bold uppercase text-sm">Fill Quantity</th>
                  <th className="py-3 px-2 font-bold uppercase text-sm">Total</th>
                </tr>
              </thead>
              <tbody>
                {selectedItems.map((item, idx) => (
                  <tr key={idx} className="border-b border-gray-300 bg-white">
                    <td className="py-3 px-2 border-r border-gray-300 font-bold text-gray-700">{idx + 1}</td>
                    <td className="py-2 px-2 border-r border-gray-300 flex justify-center items-center">
                      <img src={item.image || '/placeholder.png'} alt={item.name} className="w-16 h-16 object-contain" />
                    </td>
                    <td className="py-3 px-2 border-r border-gray-300 font-bold text-gray-800 uppercase text-sm">{item.name}</td>
                    <td className="py-3 px-2 border-r border-gray-300 text-gray-700">RS {item.discount_price}</td>
                    <td className="py-3 px-2 border-r border-gray-300 font-bold text-navy">{item.qty}</td>
                    <td className="py-3 px-2 font-bold text-navy">RS {item.total}</td>
                  </tr>
                ))}
                <tr className="bg-navy text-white font-bold text-lg">
                  <td colSpan="5" className="py-3 px-4 text-center tracking-widest border-r border-white/20">Total</td>
                  <td className="py-3 px-4">Rs {overallTotal}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Billing Address & Actions */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            
            {/* Form */}
            <div className="w-full md:w-[65%]">
              <div className="border-b-2 border-gray-200 mb-6 pb-2">
                <h2 className="text-2xl font-bold text-navy">Billing Address</h2>
              </div>
              
              <form className="space-y-4">
                <div className="flex flex-col md:flex-row md:items-center">
                  <label className="md:w-[30%] font-bold text-gray-700 mb-1 md:mb-0">Full Name</label>
                  <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="md:w-[70%] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy" />
                </div>
                
                <div className="flex flex-col md:flex-row md:items-center">
                  <label className="md:w-[30%] font-bold text-gray-700 mb-1 md:mb-0">Email Address</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} className="md:w-[70%] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy" />
                </div>
                
                <div className="flex flex-col md:flex-row md:items-start">
                  <label className="md:w-[30%] font-bold text-gray-700 mb-1 md:mb-0 mt-2">Phone Number</label>
                  <div className="md:w-[70%] flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="10-digit Number" disabled={otpVerified || otpSent} className="flex-1 min-w-[120px] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy text-sm disabled:bg-gray-100 disabled:text-gray-500" />
                      {!otpSent && !otpVerified && (
                        <button type="button" onClick={handleGetOTP} disabled={isOtpLoading} className="bg-navy text-white px-4 py-2 font-bold rounded hover:bg-yellow hover:text-navy active:bg-yellow active:text-navy active:scale-95 transition-all duration-75 transform shadow-sm text-sm whitespace-nowrap select-none disabled:opacity-50 disabled:active:scale-100 disabled:cursor-not-allowed">
                          {isOtpLoading ? 'Sending...' : 'GET OTP'}
                        </button>
                      )}
                      {otpSent && !otpVerified && (
                        <>
                          <input type="text" name="otp" value={formData.otp} onChange={handleChange} placeholder="Enter OTP" className="w-[100px] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy text-sm" />
                          <button type="button" onClick={handleVerifyOTP} disabled={isVerifyLoading} className="bg-green-600 text-white px-4 py-2 font-bold rounded hover:bg-green-500 active:bg-green-700 active:scale-95 transition-all duration-75 transform shadow-sm whitespace-nowrap text-sm select-none disabled:opacity-50 disabled:active:scale-100 disabled:cursor-not-allowed">
                            {isVerifyLoading ? 'Verifying...' : 'Verify'}
                          </button>
                        </>
                      )}
                      {otpVerified && (
                        <span className="text-green-700 font-bold text-sm bg-green-50 px-4 py-2 border border-green-200 rounded whitespace-nowrap">✓ Verified</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-center">
                  <label className="md:w-[30%] font-bold text-gray-700 mb-1 md:mb-0">Address</label>
                  <input type="text" name="address" value={formData.address} onChange={handleChange} className="md:w-[70%] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy" />
                </div>
                
                <div className="flex flex-col md:flex-row md:items-center">
                  <label className="md:w-[30%] font-bold text-gray-700 mb-1 md:mb-0">City</label>
                  <input type="text" name="city" value={formData.city} onChange={handleChange} className="md:w-[70%] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy" />
                </div>
                
                <div className="flex flex-col md:flex-row md:items-center">
                  <label className="md:w-[30%] font-bold text-gray-700 mb-1 md:mb-0">State</label>
                  <select 
                    name="state" 
                    value={formData.state} 
                    onChange={handleChange} 
                    className="md:w-[70%] border border-gray-300 rounded px-3 py-2 bg-white text-gray-800 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy cursor-pointer"
                  >
                    <option value="" disabled>Select State</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Karnataka">Karnataka</option>
                  </select>
                </div>
                
                <div className="flex flex-col md:flex-row md:items-center">
                  <label className="md:w-[30%] font-bold text-gray-700 mb-1 md:mb-0">Pin code</label>
                  <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} className="md:w-[70%] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy" />
                </div>
              </form>
            </div>

            {/* Actions */}
            <div className="w-full md:w-[35%] flex justify-end md:mt-16">
              <div className="flex gap-4">
                <button 
                  onClick={() => navigate('/products')}
                  className="bg-gray-200 text-gray-800 px-6 py-2.5 rounded font-bold hover:bg-gray-300 active:scale-95 active:opacity-80 transition-all duration-300 shadow-md"
                >
                  Back
                </button>
                <button 
                  onClick={handlePlaceOrder}
                  disabled={isSubmitting}
                  className="bg-navy text-yellow px-8 py-2.5 rounded font-black hover:bg-yellow hover:text-navy active:bg-yellow active:text-navy active:scale-95 transition-all duration-75 transform shadow-lg disabled:opacity-50 disabled:transform-none disabled:hover:bg-navy disabled:hover:text-yellow text-lg border-2 border-transparent hover:border-navy select-none"
                >
                  {isSubmitting ? "Placing Order..." : "Place Order"}
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
