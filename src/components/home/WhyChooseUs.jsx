// import { ShieldCheck, Truck, Leaf, CreditCard } from 'react-router-dom';
// Using lucide-react icons instead
import { Shield, Truck as TruckIcon, Leaf as LeafIcon, CreditCard as CardIcon } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Shield className="w-12 h-12 text-yellow mb-4" />,
      title: "Quality Products",
      description: "When it comes to Sivakasi Crackers, quality takes precedence over cost. We understand that the value of a product goes beyond its price tag."
    },
    {
      icon: <TruckIcon className="w-12 h-12 text-yellow mb-4" />,
      title: "Fast Delivery",
      description: "Get your Orders Within Two Days. Pick your Orders from nearest Transport Office. Transport Charge to be paid separately."
    },
    {
      icon: <LeafIcon className="w-12 h-12 text-yellow mb-4" />,
      title: "Eco Friendly",
      description: "Our crackers are free of harmful components like Barium, Aluminum and Chromium. We use Government guided ECO friendly mixture of chemicals."
    },
    {
      icon: <CardIcon className="w-12 h-12 text-yellow mb-4" />,
      title: "Flexible Payment",
      description: "We accept Google Pay, Phonepe, UPI Transaction and Account Transfer. We will call you once your order is placed to confirm."
    }
  ];

  return (
    <section className="py-20 px-4 relative overflow-hidden bg-gray-50">
      {/* Floating Background Images */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <img src="/float-img/img4.png" className="absolute top-[10%] left-[5%] w-24 md:w-36 animate-float-medium opacity-80" alt="" />
        <img src="/float-img/img5.png" className="absolute bottom-[5%] right-[10%] w-20 md:w-28 animate-float-slow opacity-80" alt="" />
        <img src="/float-img/img1.png" className="absolute top-[50%] left-[15%] w-16 md:w-24 animate-float-fast opacity-60 hidden lg:block" alt="" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Why Choose Us?</h2>
          <div className="w-24 h-1 bg-yellow mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-shadow duration-300 text-center group border border-gray-100">
              <div className="flex justify-center transform group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
