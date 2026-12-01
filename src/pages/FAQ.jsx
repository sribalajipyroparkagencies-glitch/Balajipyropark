import React, { useState } from 'react';
import { ChevronDown, Sparkles, ShieldCheck, Truck } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const faqs = [
  {
    question: "Can I buy Sivakasi crackers online?",
    answer: "Yes, you can easily buy Sivakasi crackers online through Sri Balaji Agencies. You can explore our extensive range of fireworks, view our wholesale prices, and submit your order directly on our website or via WhatsApp."
  },
  {
    question: "Do you offer wholesale cracker prices?",
    answer: "Yes, we are a direct wholesale supplier. By ordering directly from Sri Balaji Agencies in Sivakasi, you bypass middlemen and get factory-direct wholesale cracker prices. To ensure you get the absolute best rates, we maintain a minimum order value of ₹3,000."
  },
  {
    question: "What types of Diwali crackers are available?",
    answer: "We offer a massive variety of premium Sivakasi crackers and fireworks for Diwali and other celebrations. Our catalog includes sparklers, ground chakkars, flower pots, sky rockets, aerial shots, fancy fireworks, and special family combo packs."
  },
  {
    question: "How will my order be delivered to my city?",
    answer: "Due to safety regulations, explosives and fireworks cannot be shipped via standard postal couriers. Instead, your order is securely packed and dispatched through trusted, registered public transport logistics from Sivakasi. Once the goods reach your city, you will need to collect the parcel from the transport agency's local hub."
  },
  {
    question: "How can I check the latest cracker price list?",
    answer: "You can view our entire cracker price list directly on our Products page. If you have specific wholesale enquiries or bulk orders, you can contact Sri Balaji Agencies directly for custom pricing and availability."
  },
  {
    question: "How do you ensure the crackers don't get damaged during transit?",
    answer: "We use a rigorous 3-layer packaging process. The crackers are sealed in moisture-proof bags, packed tightly into heavy-duty corrugated boxes, and strapped securely. This ensures that even on long journeys across India, your Diwali crackers remain completely dry and intact."
  },
  {
    question: "How can I track my fireworks shipment?",
    answer: "Once your order is packed and dispatched from Sivakasi, our team will instantly send you the Lorry Receipt (LR) copy via WhatsApp. You can use this LR number to track the movement of your parcel directly with the transport agency."
  },
  {
    question: "How can I contact Sri Balaji Agencies?",
    answer: "For any questions regarding Sivakasi crackers, wholesale enquiries, prices, or online orders, you can contact Sri Balaji Agencies through the phone numbers and WhatsApp links provided on our Contact page."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      <Helmet>
        <title>Sivakasi Crackers Online | Wholesale Prices | Sri Balaji Agencies</title>
        <meta name="description" content="Find answers to common questions about Sivakasi crackers, wholesale prices, online orders, delivery, quality and fireworks from Sri Balaji Agencies." />
        <link rel="canonical" href="https://thesivakasicrackers.in/faq/" />
      </Helmet>

      <div className="bg-gray-50 min-h-screen pb-24">
        
        {/* Banner Section */}
        <div className="bg-navy py-16 text-center text-white bg-cover bg-center relative overflow-hidden">
          <div className="absolute inset-0 bg-navy opacity-95"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy"></div>
          
          <div className="relative z-10 container mx-auto px-4">
            <div className="font-['Kaushan_Script'] text-5xl md:text-6xl lg:text-[80px] mb-4 text-yellow drop-shadow-lg transform -rotate-2">
              Order With Trust
            </div>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-medium mt-4">
              Everything you need to know about our secure packaging, safe delivery logistics, and authentic Sivakasi products.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16 max-w-4xl">
          
          {/* Trust Badges */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-4">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-navy text-lg mb-2">100% Authentic</h3>
              <p className="text-gray-600 text-sm">Directly from Sivakasi factories, fully licensed and certified.</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4">
                <Truck className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-navy text-lg mb-2">Safe Transport</h3>
              <p className="text-gray-600 text-sm">Dispatched strictly via registered explosives logistics.</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-yellow/10 text-yellow rounded-full flex items-center justify-center mb-4">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-navy text-lg mb-2">Premium Quality</h3>
              <p className="text-gray-600 text-sm">Moisture-proof packing ensures massive bursts upon lighting.</p>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            <h1 className="font-['Montserrat'] text-3xl md:text-4xl font-black text-navy mb-8 uppercase tracking-wide text-center">
              Frequently Asked Questions About Sivakasi Crackers
            </h1>
            
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden shadow-sm hover:shadow-md ${openIndex === index ? 'border-yellow ring-1 ring-yellow/30' : 'border-gray-200'}`}
              >
                <button
                  className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                >
                  <span className={`font-bold text-lg pr-8 transition-colors ${openIndex === index ? 'text-navy' : 'text-gray-800'}`}>
                    {faq.question}
                  </span>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 ${openIndex === index ? 'bg-yellow text-navy rotate-180' : 'bg-gray-100 text-gray-500'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>
                
                <div 
                  className={`px-6 transition-all duration-300 ease-in-out origin-top ${openIndex === index ? 'py-5 border-t border-gray-100 opacity-100 max-h-96' : 'max-h-0 opacity-0 overflow-hidden py-0'}`}
                >
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  );
}
