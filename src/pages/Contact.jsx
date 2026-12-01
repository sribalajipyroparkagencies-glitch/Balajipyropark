import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { submitContact } from '../services/api';
import { Helmet } from 'react-helmet-async';
import { useSettings } from '../contexts/SettingsContext';

export default function Contact() {
  const { settings } = useSettings();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle, submitting, success, error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Construct WhatsApp message
    const whatsappNumber = settings.whatsapp || "8870379727";
    const text = `*New Contact Inquiry*\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Email:* ${formData.email || 'Not Provided'}\n\n*Message:*\n${formData.message}`;
    const whatsappUrl = `https://wa.me/91${whatsappNumber}?text=${encodeURIComponent(text)}`;

    try {
      // Save to MySQL for your database records
      await submitContact(formData);
      
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
      
      // Redirect to WhatsApp
      window.open(whatsappUrl, '_blank');
      
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error("Error adding document: ", error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      <Helmet>
        <title>Contact Sri Balaji Agencies | Order Sivakasi Crackers Wholesale</title>
        <meta name="description" content="Contact Sri Balaji Agencies for Sivakasi crackers, wholesale orders and Diwali fireworks. Enquire today for quality crackers and competitive prices." />
        <meta name="keywords" content="contact Sri Balaji Agencies, order Sivakasi crackers, Sivakasi fireworks phone number, buy crackers direct Sivakasi, Diwali fireworks enquiry, Sivakasi crackers wholesale" />
        <link rel="canonical" href="https://thesivakasicrackers.in/contact/" />
      </Helmet>

      {/* Banner Section */}
      <div 
        className="bg-navy py-16 text-center text-white bg-cover bg-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-navy opacity-95"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy"></div>
        
        <div className="relative z-10 container mx-auto px-4">
          {/* SEO H1 */}
          <h1 className="sr-only">Contact Sri Balaji Agencies for Sivakasi Crackers</h1>
          
          <div className="font-['Kaushan_Script'] text-5xl md:text-6xl lg:text-[80px] mb-4 text-yellow drop-shadow-lg transform -rotate-2">Contact Us</div>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-medium mt-4">
            Have questions about our fireworks or wholesale orders? We are here to help light up your celebrations!
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
          
          {/* Left Column: Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="font-['Montserrat'] text-3xl md:text-4xl font-black text-navy mb-2 uppercase tracking-wide">Get in Touch</h2>
              <p className="text-gray-600 text-lg">Reach out to us directly or drop by our main office in Sivakasi.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {/* Address Card */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex items-start gap-5 hover:shadow-xl transition-shadow group">
                <div className="w-14 h-14 bg-navy/5 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-yellow transition-colors duration-300">
                  <MapPin className="w-7 h-7 text-navy" />
                </div>
                <div>
                  <h3 className="font-bold text-navy text-lg mb-1">Our Location</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Sivakasi,<br />
                    Tamil Nadu, India
                  </p>
                </div>
              </div>

              {/* Phone Card */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex items-start gap-5 hover:shadow-xl transition-shadow group">
                <div className="w-14 h-14 bg-navy/5 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-yellow transition-colors duration-300">
                  <Phone className="w-7 h-7 text-navy" />
                </div>
                <div>
                  <h3 className="font-bold text-navy text-lg mb-1">Call Us Directly</h3>
                  <p className="text-gray-600 leading-relaxed font-medium">
                    +91 {settings.phone || "88703 79727"}
                  </p>
                </div>
              </div>

              {/* Email Card */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex items-start gap-5 hover:shadow-xl transition-shadow group">
                <div className="w-14 h-14 bg-navy/5 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-yellow transition-colors duration-300">
                  <Mail className="w-7 h-7 text-navy" />
                </div>
                <div>
                  <h3 className="font-bold text-navy text-lg mb-1">Email Support</h3>
                  <p className="text-gray-600 leading-relaxed mb-2">Send us your quotation requests anytime.</p>
                  <a href={`mailto:${settings.email || "sribalajipyroparkagencies@gmail.com"}`} className="font-bold text-navy hover:text-yellow transition-colors break-all">
                    {settings.email || "sribalajipyroparkagencies@gmail.com"}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-yellow"></div>
            <h2 className="font-['Montserrat'] text-3xl md:text-4xl font-black text-navy mb-6 uppercase tracking-wide">Send a Message</h2>
            
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center py-12 text-center animate-fade-in">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-navy mb-2">Message Sent!</h3>
                <p className="text-gray-600">Thank you for reaching out. Our team will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Your Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full border-2 border-gray-200 p-3 rounded-xl focus:border-yellow focus:ring-4 focus:ring-yellow/20 transition-all outline-none bg-gray-50 focus:bg-white" 
                      placeholder="Enter your name" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full border-2 border-gray-200 p-3 rounded-xl focus:border-yellow focus:ring-4 focus:ring-yellow/20 transition-all outline-none bg-gray-50 focus:bg-white" 
                      placeholder="+91" 
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-200 p-3 rounded-xl focus:border-yellow focus:ring-4 focus:ring-yellow/20 transition-all outline-none bg-gray-50 focus:bg-white" 
                    placeholder="Enter your email" 
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Your Message</label>
                  <textarea 
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-200 p-3 rounded-xl h-32 focus:border-yellow focus:ring-4 focus:ring-yellow/20 transition-all outline-none bg-gray-50 focus:bg-white resize-none" 
                    placeholder="Tell us what you need..."
                  ></textarea>
                </div>
                
                {status === 'error' && (
                  <p className="text-red-500 text-sm font-bold">Something went wrong. Please try again.</p>
                )}

                <button 
                  disabled={status === 'submitting'}
                  className="w-full bg-navy text-white font-black text-lg px-6 py-4 rounded-xl hover:bg-yellow hover:text-navy transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed transform hover:-translate-y-1"
                >
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  <Send className="w-5 h-5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Embedded Google Map */}
        <div className="mt-16 w-full rounded-2xl overflow-hidden shadow-lg border-4 border-white bg-white">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3936.0384193441996!2d77.83892949999999!3d9.4180309!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06cb766a041ec9%3A0xd54efd2d25c0b91e!2sSri%20Balaji%20Agencies!5e0!3m2!1sen!2sin!4v1788870919094!5m2!1sen!2sin" 
            width="100%" 
            height="450" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="strict-origin-when-cross-origin"
          ></iframe>
        </div>

        {/* SEO Content Section */}
        <div className="mt-20 bg-white p-8 md:p-12 rounded-3xl shadow-md border border-gray-100">
          <h2 className="text-2xl font-bold text-navy mb-4">Contact Sri Balaji Agencies for Sivakasi Crackers</h2>
          <p className="text-gray-700 leading-relaxed mb-8">
            Looking for <a href="/products" className="text-navy font-semibold hover:text-yellow transition-colors">Sivakasi crackers</a>, fireworks or wholesale crackers? Contact Sri Balaji Agencies for product enquiries, bulk orders and Diwali crackers. Our team can help you with available products and order-related information based on your requirements.
          </p>

          <h2 className="text-2xl font-bold text-navy mb-4">Sivakasi Crackers Wholesale Enquiries</h2>
          <p className="text-gray-700 leading-relaxed mb-8">
            Sri Balaji Agencies provides assistance for customers looking for Sivakasi fireworks, <a href="/products" className="text-navy font-semibold hover:text-yellow transition-colors">Diwali crackers</a> and <a href="/products" className="text-navy font-semibold hover:text-yellow transition-colors">wholesale crackers</a>. For bulk orders, you can share your required products and approximate quantity with our team to get relevant information.
          </p>

          <h2 className="text-2xl font-bold text-navy mb-4">Enquire About Sivakasi Fireworks</h2>
          <p className="text-gray-700 leading-relaxed mb-8">
            Whether you are planning for Diwali, family celebrations or other special occasions, you can contact us to enquire about quality crackers and fireworks. We aim to make the enquiry and ordering process simple and convenient.
          </p>

          <h2 className="text-2xl font-bold text-navy mb-4">Why Contact Sri Balaji Agencies?</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-8">
            <li>Sivakasi crackers and fireworks enquiries</li>
            <li>Wholesale and bulk order assistance</li>
            <li>Diwali crackers information</li>
            <li>Product and order support</li>
            <li>Easy enquiry process</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-8">
            If you are searching for Sivakasi crackers online or a supplier for wholesale requirements, get in touch with Sri Balaji Agencies and share your requirements with us.
          </p>

          <h2 className="text-2xl font-bold text-navy mb-4">Contact Us</h2>
          <p className="text-gray-700 leading-relaxed">
            For Sivakasi crackers, fireworks and wholesale enquiries, <a href="/contact" className="text-navy font-semibold hover:text-yellow transition-colors">contact Sri Balaji Agencies</a> today. We are ready to assist you with your product and order requirements.
          </p>
        </div>

      </div>
    </div>
  );
}
