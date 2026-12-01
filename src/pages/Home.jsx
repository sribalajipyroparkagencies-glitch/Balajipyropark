import HeroSection from '../components/home/HeroSection';
import ProductMarquee from '../components/home/ProductMarquee';
import OrderTracker from '../components/home/OrderTracker';
import FeaturedCategories from '../components/home/FeaturedCategories';
import WhyChooseUs from '../components/home/WhyChooseUs';
import FestivalOfferSection from '../components/home/FestivalOfferSection';
import { Helmet } from 'react-helmet-async';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Sivakasi Crackers Online | Wholesale Prices | Sri Balaji Agencies</title>
        <meta name="description" content="Buy Sivakasi crackers online from Sri Balaji Agencies. Explore quality Diwali crackers, fireworks and wholesale options at competitive prices. Enquire today." />
        <meta name="keywords" content="Sivakasi crackers, Sivakasi crackers online, wholesale crackers, Sivakasi crackers price, Diwali crackers, Sivakasi fireworks, firecrackers online, wholesale fireworks, crackers price, Sri Balaji Agencies" />
      </Helmet>
      <div className="no-print"><HeroSection /></div>
      <div className="no-print"><ProductMarquee /></div>
      <OrderTracker />
      <div className="no-print"><FestivalOfferSection /></div>
      <div className="no-print"><FeaturedCategories /></div>
      <div className="no-print"><WhyChooseUs /></div>

      {/* SEO Content Section */}
      <section className="bg-white py-16 px-4">
        <div className="container max-w-5xl mx-auto">

          <h1 className="text-3xl md:text-4xl font-black text-navy mb-4 text-center">Sivakasi Crackers Online – Quality Fireworks at Best Prices</h1>

          <h2 className="text-2xl font-bold text-navy mt-10 mb-3">Buy Sivakasi Crackers Online</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Sri Balaji Agencies is your trusted source to buy Sivakasi crackers online. We are an authorised wholesale and retail supplier of premium quality firecrackers and fireworks, operating directly from Sivakasi, Tamil Nadu – the fireworks capital of India. Our Sivakasi crackers are sourced from the finest manufacturers in the region, ensuring quality, safety, and value in every single product.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Whether you are looking for Diwali crackers, fancy fireworks, sparklers, or bulk wholesale crackers, Sri Balaji Agencies offers a comprehensive catalog of Sivakasi firecrackers at the most competitive prices available. We offer discounts of up to 81% on top-quality products so that every customer can celebrate their festival in style without overspending.
          </p>

          <h2 className="text-2xl font-bold text-navy mt-10 mb-3">Wide Range of Sivakasi Fireworks</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Our Sivakasi fireworks catalog covers every variety you could need for a memorable celebration. From classic flower pots and ground chakkars to large aerial shells, sky shots, and sparklers, we stock hundreds of Sivakasi cracker varieties. Our collection is updated regularly to include the latest fancy crackers and innovative firework designs available from Sivakasi manufacturers.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
              <h3 className="text-lg font-bold text-navy mb-2">Diwali Crackers</h3>
              <p className="text-gray-600 text-sm">Classic Diwali crackers including sparklers, atom bombs, flower pots, and chakras – the heart of every Diwali celebration from Sivakasi.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
              <h3 className="text-lg font-bold text-navy mb-2">Fancy Crackers</h3>
              <p className="text-gray-600 text-sm">Modern fancy crackers from Sivakasi including sky shots, colour matches, novelty items, and premium aerial fireworks for special celebrations.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
              <h3 className="text-lg font-bold text-navy mb-2">Wholesale Crackers</h3>
              <p className="text-gray-600 text-sm">Wholesale Sivakasi crackers for retailers, distributors, and bulk buyers. Get the best wholesale crackers price directly from the source in Sivakasi.</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-navy mt-10 mb-3">Sivakasi Crackers at Competitive Prices</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            We believe that quality Sivakasi crackers should be accessible to everyone. That is why we offer transparent wholesale crackers pricing with no hidden charges. Our Sivakasi crackers price list is regularly updated to reflect current market rates, and our wholesale cracker catalog gives you a clear view of every product, content, and price before you order.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Our direct relationship with Sivakasi fireworks manufacturers allows us to pass on genuine savings to our customers. Whether you need crackers for personal use, a family gathering, or a large-scale event, you will find the best Sivakasi crackers wholesale price at Sri Balaji Agencies.
          </p>

          <h2 className="text-2xl font-bold text-navy mt-10 mb-3">Why Choose Sri Balaji Agencies for Sivakasi Crackers?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
            <div className="flex gap-3 items-start">
              <span className="text-yellow text-2xl mt-1">✦</span>
              <div>
                <h3 className="font-bold text-navy">Quality Products</h3>
                <p className="text-gray-600 text-sm">Every Sivakasi cracker in our catalog is sourced directly from licensed manufacturers and meets safety standards.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-yellow text-2xl mt-1">✦</span>
              <div>
                <h3 className="font-bold text-navy">Wide Product Selection</h3>
                <p className="text-gray-600 text-sm">From sparklers to sky shots, our Sivakasi crackers catalog includes hundreds of firework varieties for all occasions.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-yellow text-2xl mt-1">✦</span>
              <div>
                <h3 className="font-bold text-navy">Competitive Pricing</h3>
                <p className="text-gray-600 text-sm">Wholesale Sivakasi crackers at the best prices. Discounts of up to 81% make Sri Balaji Agencies the most affordable choice.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-yellow text-2xl mt-1">✦</span>
              <div>
                <h3 className="font-bold text-navy">Customer Support</h3>
                <p className="text-gray-600 text-sm">Our dedicated team is available via phone and WhatsApp to help you choose the right crackers and complete your order smoothly.</p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-navy mt-10 mb-3">How to Order Sivakasi Crackers</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Ordering Sivakasi crackers from Sri Balaji Agencies is quick and simple. Browse our complete Sivakasi crackers price list on the Products page, select the quantities you need, fill in your details, and submit your order. Our team will confirm your order and guide you through the payment and delivery process.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            For wholesale crackers orders or bulk enquiries, please contact us directly via phone or WhatsApp. We offer special wholesale crackers pricing for retailers, event organisers, and bulk buyers across Tamil Nadu and all over India.
          </p>

          {/* FAQ Section */}
          <h2 className="text-2xl font-bold text-navy mt-10 mb-6">Frequently Asked Questions About Sivakasi Crackers</h2>
          <div className="space-y-5">
            <div className="border border-gray-200 rounded-lg p-5">
              <h3 className="font-bold text-navy mb-2">Are Sri Balaji Agencies crackers sourced directly from Sivakasi?</h3>
              <p className="text-gray-600 text-sm">Yes. We are based in Sivakasi, Tamil Nadu, and all our firecrackers are sourced directly from licensed Sivakasi manufacturers, ensuring authentic quality and the best wholesale crackers price.</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-5">
              <h3 className="font-bold text-navy mb-2">What types of Sivakasi crackers do you sell?</h3>
              <p className="text-gray-600 text-sm">We sell a wide range including Diwali crackers, fancy crackers, sparklers, flower pots, ground chakkars, rockets, aerial shells, colour matches, and much more. Visit our Products page for the complete Sivakasi crackers catalog.</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-5">
              <h3 className="font-bold text-navy mb-2">Do you offer wholesale Sivakasi crackers pricing?</h3>
              <p className="text-gray-600 text-sm">Yes. We offer wholesale crackers prices for bulk and trade orders. Contact us via WhatsApp or phone for wholesale enquiries and special pricing.</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-5">
              <h3 className="font-bold text-navy mb-2">How can I see the Sivakasi crackers price list?</h3>
              <p className="text-gray-600 text-sm">You can view our complete Sivakasi crackers price list on our Products page. You can also download our latest pricelist PDF from the homepage.</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-5">
              <h3 className="font-bold text-navy mb-2">Is it safe to buy crackers online from Sri Balaji Agencies?</h3>
              <p className="text-gray-600 text-sm">Absolutely. All our Sivakasi crackers are manufactured by licensed and certified Sivakasi fireworks companies. We ensure safe packaging and reliable delivery for every order.</p>
            </div>
          </div>

          {/* Schema: FAQPage */}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              { "@type": "Question", "name": "Are Sri Balaji Agencies crackers sourced directly from Sivakasi?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. We are based in Sivakasi, Tamil Nadu, and all our firecrackers are sourced directly from licensed Sivakasi manufacturers." } },
              { "@type": "Question", "name": "What types of Sivakasi crackers do you sell?", "acceptedAnswer": { "@type": "Answer", "text": "We sell Diwali crackers, fancy crackers, sparklers, flower pots, ground chakkars, rockets, aerial shells, colour matches, and more." } },
              { "@type": "Question", "name": "Do you offer wholesale Sivakasi crackers pricing?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. We offer wholesale crackers prices for bulk and trade orders. Contact us via WhatsApp or phone for wholesale enquiries." } },
              { "@type": "Question", "name": "How can I see the Sivakasi crackers price list?", "acceptedAnswer": { "@type": "Answer", "text": "You can view our complete Sivakasi crackers price list on our Products page or download our latest pricelist PDF from the homepage." } },
              { "@type": "Question", "name": "Is it safe to buy crackers online from Sri Balaji Agencies?", "acceptedAnswer": { "@type": "Answer", "text": "All our Sivakasi crackers are manufactured by licensed and certified Sivakasi fireworks companies with safe packaging." } }
            ]
          }) }} />

        </div>
      </section>
    </div>
  );
}
