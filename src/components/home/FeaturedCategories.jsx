import { Link } from 'react-router-dom';

export default function FeaturedCategories() {
  const categories = [
    { name: "2'' FANCY SHOT", img: "/Categories/2-shot.jpeg" },
    { name: "BIJILI CRACKERS", img: "/Categories/bijili.jpeg" },
    { name: "CHILDRENS ITEMS", img: "/Categories/kids.jpeg" },
    { name: "COLOUR FOUNTAINS", img: "/Categories/colour_fountains.png" },
    { name: "FLOWER POTS", img: "/Categories/flower_pots.png" },
    { name: "GROUND CHAKKARS", img: "/Categories/ground_chakkars.png" },
  ];

  return (
    <section className="py-20 px-4 relative overflow-hidden bg-gray-100">
      {/* Floating Background Images */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <img src="/float-img/img1.png" className="absolute top-[5%] left-[5%] w-20 md:w-32 animate-float-slow opacity-80" alt="" />
        <img src="/float-img/img2.png" className="absolute bottom-[10%] right-[5%] w-24 md:w-40 animate-float-medium opacity-80" alt="" />
        <img src="/float-img/img3.png" className="absolute top-[40%] right-[10%] w-16 md:w-24 animate-float-fast hidden md:block opacity-80" alt="" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Featured Categories</h2>
          <div className="w-24 h-1 bg-yellow mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our wide range of premium Sivakasi crackers designed to make your celebrations brighter and more memorable.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, index) => (
            <Link to="/products" key={index} className="group block relative rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300">
              <div className="h-64 w-full relative">
                <div className="absolute inset-0 bg-navy opacity-20 group-hover:opacity-0 transition-opacity z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent opacity-80 z-10"></div>
                {/* Fallback gray bg if image fails */}
                <div className="absolute inset-0 bg-gray-200" /> 
                <img 
                  src={cat.img} 
                  alt={cat.name} 
                  className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute bottom-0 left-0 w-full p-6 z-20">
                <h3 className="text-xl font-bold text-white mb-2">{cat.name}</h3>
                <span className="text-yellow font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 inline-block">
                  View Products →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
