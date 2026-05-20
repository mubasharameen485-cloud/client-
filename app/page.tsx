import { properties } from '@/data/mockData';
import Link from 'next/link';
import { Search, ShieldCheck, BadgeCheck, Zap, Star, Users } from 'lucide-react';

export default function LandingPage() {
  const featured = properties.slice(0, 6); // 6 properties dikhayenge

  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-white">
        <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2000" className="absolute inset-0 w-full h-full object-cover brightness-[0.4]" alt="Hero" />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">Find Your Future Home in <span className="text-blue-500">Pakistan</span></h1>
          <p className="text-xl md:text-2xl mb-10 text-gray-200 font-light">The most trusted readymade platform for buying, selling, and renting properties with 100% verified listings.</p>
          <div className="bg-white p-3 rounded-2xl flex flex-wrap items-center shadow-2xl max-w-3xl mx-auto">
            <input type="text" placeholder="Search City, Area, or Project..." className="flex-1 p-4 text-black outline-none px-6" />
            <button className="bg-blue-600 p-4 rounded-xl hover:bg-blue-700 transition px-10 font-bold flex items-center gap-2"> <Search size={22} /> Search </button>
          </div>
        </div>
      </section>

      {/* 2. Stats Section */}
      <section className="py-16 bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div><h2 className="text-4xl font-black text-blue-600">25,000+</h2><p className="text-gray-500 font-medium">Verified Properties</p></div>
          <div><h2 className="text-4xl font-black text-blue-600">10,000+</h2><p className="text-gray-500 font-medium">Daily Visitors</p></div>
          <div><h2 className="text-4xl font-black text-blue-600">500+</h2><p className="text-gray-500 font-medium">Trusted Agents</p></div>
          <div><h2 className="text-4xl font-black text-blue-600">15+</h2><p className="text-gray-500 font-medium">Years of Trust</p></div>
        </div>
      </section>

      {/* 3. Featured Properties (Increased to 6) */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Premium Listings</h2>
          <p className="text-gray-500 text-lg">Check out our most exclusive properties available today</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {featured.map((item) => (
            <div key={item.id} className="group border rounded-3xl overflow-hidden hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.2)] transition-all duration-500">
               <div className="relative overflow-hidden">
                 <img src={item.image} className="h-72 w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                 <div className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase shadow-lg">{item.type}</div>
               </div>
               <div className="p-6">
                 <h3 className="text-3xl font-black text-gray-900 leading-none">Rs. {item.price}</h3>
                 <h4 className="text-xl font-bold mt-3 text-gray-700 truncate">{item.title}</h4>
                 <p className="text-gray-400 mt-2">{item.location}</p>
                 <Link href={`/properties/${item.id}`}><button className="w-full mt-6 bg-gray-900 text-white py-4 rounded-2xl font-bold hover:bg-blue-600 transition duration-300">View Full Details</button></Link>
               </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Why Choose Us (New Section) */}
      <section className="py-24 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <h2 className="text-4xl font-bold mb-16">Why RealEstatePK Script?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center">
              <div className="bg-white/20 p-6 rounded-full mb-6"><ShieldCheck size={40} /></div>
              <h3 className="text-2xl font-bold mb-4">Secure Transactions</h3>
              <p className="text-blue-100">Every property and agent is manually verified by our team to ensure 100% security.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-white/20 p-6 rounded-full mb-6"><Zap size={40} /></div>
              <h3 className="text-2xl font-bold mb-4">Fastest Search</h3>
              <p className="text-blue-100">Our Next.js optimized script provides the fastest browsing experience for your users.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-white/20 p-6 rounded-full mb-6"><BadgeCheck size={40} /></div>
              <h3 className="text-2xl font-bold mb-4">Ready-Made Solution</h3>
              <p className="text-blue-100">Complete dashboard, listing management, and auth system already integrated.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Explore Cities (Image Grid) */}
      <section className="py-24 px-8 max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">Explore Top Cities</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-[500px]">
              <div className="relative md:col-span-2 overflow-hidden rounded-3xl group">
                <img src="https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?q=80&w=1000" className="w-full h-full object-cover group-hover:scale-110 transition duration-500"/>
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center"><h3 className="text-3xl font-bold text-white">Lahore</h3></div>
              </div>
              <div className="relative overflow-hidden rounded-3xl group">
                <img src="https://images.unsplash.com/photo-1560185007-cde436f6a4d0?q=80&w=1000" className="w-full h-full object-cover group-hover:scale-110 transition duration-500"/>
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center"><h3 className="text-2xl font-bold text-white">Karachi</h3></div>
              </div>
              <div className="relative overflow-hidden rounded-3xl group">
                <img src="https://images.unsplash.com/photo-1595815771614-ade9d652a65d?q=80&w=1000" className="w-full h-full object-cover group-hover:scale-110 transition duration-500"/>
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center"><h3 className="text-2xl font-bold text-white">Islamabad</h3></div>
              </div>
          </div>
      </section>
    </div>
  );
}