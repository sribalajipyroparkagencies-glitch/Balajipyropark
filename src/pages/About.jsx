import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { MapPin, Phone, Mail, ShieldCheck, Award, Truck, ThumbsUp, Sparkles } from 'lucide-react';

export default function About() {
  const features = [
    {
      title: "Direct from Sivakasi",
      description: "Authentic products shipped straight from the fireworks capital.",
      icon: <Truck className="w-8 h-8 text-yellow" />
    },
    {
      title: "Premium Quality Guaranteed",
      description: "Every item is rigorously tested for proper functionality and safety.",
      icon: <Award className="w-8 h-8 text-yellow" />
    },
    {
      title: "Safe & Secure Packaging",
      description: "Packed securely in corrugated boxes to prevent moisture and transit damage.",
      icon: <ShieldCheck className="w-8 h-8 text-yellow" />
    },
    {
      title: "Competitive Pricing",
      description: "Get exactly what you pay for without middleman margins.",
      icon: <ThumbsUp className="w-8 h-8 text-yellow" />
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-0">
      <Helmet>
        <title>About Sri Balaji Agencies | Authorized Sivakasi Fireworks Dealer</title>
        <meta name="description" content="Learn about Sri Balaji Agencies, a highly reputed and authorized wholesale dealer of Sivakasi fireworks. We guarantee 100% genuine and safe Diwali crackers." />
        <meta name="keywords" content="about Sri Balaji Agencies, genuine Sivakasi crackers, authorized fireworks dealer Sivakasi, buy crackers safely, Diwali cracker manufacturers" />
      </Helmet>

      {/* Premium Split Hero Section */}
      <div className="flex flex-col lg:flex-row min-h-[500px]">
        {/* Text Side */}
        <div className="lg:w-1/2 bg-navy flex items-center justify-center p-8 lg:p-16 relative overflow-hidden">
          {/* Subtle background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-yellow/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow/5 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

          <div className="relative z-10 max-w-xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow/10 border border-yellow/20 text-yellow mb-6 text-sm font-bold tracking-widest uppercase">
              <Sparkles className="w-4 h-4" />
              Sivakasi's Finest
            </div>
            <h1 className="text-4xl lg:text-6xl font-black text-white leading-tight mb-6">
              About <span className="text-yellow">Sri Balaji</span> <br />Agencies
            </h1>
            <p className="text-lg text-gray-300 font-light leading-relaxed mb-8">
              Welcome to your trusted wholesale and retail supplier of high-quality crackers and fireworks, based directly in Anuppankulam, Sivakasi.
            </p>
          </div>
        </div>

        {/* Image Side */}
        <div className="lg:w-1/2 min-h-[300px] lg:min-h-full relative">
          <img
            src="/images/about_hero2.png"
            alt="Family celebrating Diwali"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Inner shadow overlay for smooth blending */}
          <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]"></div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 max-w-6xl -mt-10 relative z-20 pb-20">

        {/* Our Profile Card */}
        <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] p-8 md:p-12 mb-16 border border-gray-100">
          <h2 className="text-3xl font-black text-navy mb-8 flex items-center gap-4">
            <span className="w-12 h-1.5 bg-yellow rounded-full"></span>
            Our Profile
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-5 text-gray-600 text-lg leading-relaxed text-justify">
              <p>
                We have been serving customers nationwide with a wide variety of fireworks for all major festivals, weddings, and special occasions. Our reputation is built on delivering joy through brilliant, high-quality products.
              </p>
              <p>
                As an authorized dealer, we strictly follow all safety regulations and guidelines set by the government. All our products are sourced from licensed manufacturers, ensuring that you receive fireworks that are not only spectacular but also completely safe when used as directed.
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-8 border border-gray-100 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow/10 rounded-bl-full transform transition-transform group-hover:scale-110"></div>
              <h3 className="text-2xl font-bold text-navy mb-4 relative z-10">Our Mission</h3>
              <p className="text-gray-600 relative z-10 italic">
                "To provide premium quality Sivakasi crackers directly to our customers at the most competitive wholesale prices, ensuring your celebrations are both grand and affordable without ever compromising on safety."
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us Grid */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-navy mb-4">Why Choose Us?</h2>
            <p className="text-gray-500">The Sri Balaji Agencies Guarantee</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                <div className="w-16 h-16 bg-navy/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-navy transition-colors duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Store Information / Address */}
        <div className="bg-navy rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-yellow/10 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow/10 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3"></div>

          <div className="relative z-10">
            <h2 className="text-3xl font-black text-center mb-12">Get In Touch With Us</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors">
                <div className="w-16 h-16 bg-yellow rounded-full flex items-center justify-center mb-6 text-navy shadow-[0_0_20px_rgba(242,195,0,0.4)]">
                  <MapPin className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-xl text-yellow mb-3">Our Location</h3>
                <p className="text-gray-300">
                  Sri Balaji Agencies,<br />
                  Anuppankulam,<br />
                  Sivakasi, Tamil Nadu - India
                </p>
              </div>

              <div className="flex flex-col items-center text-center p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors">
                <div className="w-16 h-16 bg-yellow rounded-full flex items-center justify-center mb-6 text-navy shadow-[0_0_20px_rgba(242,195,0,0.4)]">
                  <Phone className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-xl text-yellow mb-3">Call Us</h3>
                <p className="text-gray-300 mb-2">Sales & Enquiries:</p>
                <a href="tel:+918870379763" className="text-white text-xl font-bold hover:text-yellow transition-colors">
                  +91 88703 79763
                </a>
              </div>

              <div className="flex flex-col items-center text-center p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors">
                <div className="w-16 h-16 bg-yellow rounded-full flex items-center justify-center mb-6 text-navy shadow-[0_0_20px_rgba(242,195,0,0.4)]">
                  <Mail className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-xl text-yellow mb-3">Email Us</h3>
                <p className="text-gray-300 mb-2">Support:</p>
                <a href="mailto:sribalajipyroparkagencies@gmail.com" className="text-white font-medium hover:text-yellow transition-colors text-sm break-all">
                  sribalajipyroparkagencies@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Modern CTA */}
      <div className="bg-yellow py-12">
        <div className="container mx-auto px-4 text-center flex flex-col md:flex-row items-center justify-center gap-6">
          <h3 className="text-2xl font-black text-navy">View Our Latest Collection & Start Your Order</h3>
          <Link to="/products" className="bg-navy text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-navy transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1">
            Browse Products Now
          </Link>
        </div>
      </div>

    </div>
  );
}
