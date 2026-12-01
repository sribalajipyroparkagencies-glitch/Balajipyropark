import { Link } from 'react-router-dom';

export default function FestivalOfferSection() {
  return (
    <section className="py-16 bg-gradient-to-r from-navy to-blue-900 text-white text-center px-4 relative overflow-hidden">
      {/* Floating Background Images */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <img src="/float-img/img6.png" className="absolute top-[20%] left-[10%] w-24 md:w-32 animate-float-fast opacity-80" alt="" />
        <img src="/float-img/img7.png" className="absolute bottom-[20%] right-[15%] w-20 md:w-28 animate-float-slow opacity-80" alt="" />
      </div>

      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="inline-block border-2 border-yellow text-yellow font-bold text-sm px-4 py-1 rounded-full mb-4">
          SPECIAL OFFER
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-yellow">
          81% DISCOUNT ON ALL PRODUCTS
        </h2>
        <p className="text-lg text-gray-200 mb-8 leading-relaxed">
          In accordance with a 2018 Supreme Court ruling, we wish to inform our valued customers that the online sale of firecrackers is not permitted. At Sri Balaji Agencies, we deeply respect jurisdiction and uphold legal compliance. To cater to your needs, kindly add the desired products to your cart and submit your enquiries. Within 24 hours, our team will promptly contact you via WhatsApp or phone call to confirm your order.
        </p>
        <Link to="/products" className="inline-block bg-yellow text-navy font-bold py-4 px-10 rounded-full hover:bg-white transition-colors duration-300 text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1">
          Submit Enquiry Now
        </Link>
        <p className="mt-6 text-sm text-gray-300">Minimum order, Rs.3000. After ordering, call 8870379727 to confirm.</p>
      </div>
    </section>
  );
}
