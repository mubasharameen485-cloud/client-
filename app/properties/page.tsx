import { properties } from '@/data/mockData';
import Link from 'next/link';
import { Bed, Bath, Move, MapPin, SlidersHorizontal } from 'lucide-react';

export default function ListingPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="bg-gray-900 text-white py-20 px-8 text-center">
        <h1 className="text-5xl font-black mb-4">Discover Your Dream Space</h1>
        <p className="text-gray-400 text-lg">Browse through 1,000+ verified properties across Pakistan</p>
      </div>

      <div className="p-8 max-w-7xl mx-auto flex flex-col md:flex-row gap-10">
        {/* Filter Sidebar */}
        <div className="w-full md:w-80 space-y-8">
            <div className="bg-white p-6 rounded-3xl border shadow-sm sticky top-28">
                <div className="flex items-center gap-2 mb-6 font-bold text-xl"><SlidersHorizontal size={20}/> Filters</div>
                <div className="space-y-6">
                    <div><label className="block text-sm font-bold mb-2">Category</label>
                        <select className="w-full border p-3 rounded-xl bg-gray-50"><option>All Types</option><option>House</option><option>Flat</option><option>Plot</option></select>
                    </div>
                    <div><label className="block text-sm font-bold mb-2">Price Range (PKR)</label>
                        <input type="range" className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
                        <div className="flex justify-between text-xs mt-2 font-medium"><span>50 Lac</span><span>50 Crore</span></div>
                    </div>
                    <div><label className="block text-sm font-bold mb-2">Location</label>
                        <input className="w-full border p-3 rounded-xl bg-gray-50" placeholder="e.g. DHA, Gulberg"/>
                    </div>
                    <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition">Apply Filters</button>
                </div>
            </div>
        </div>

        {/* Listings Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {properties.map((item) => (
              <div key={item.id} className="bg-white border rounded-[40px] overflow-hidden hover:shadow-2xl transition duration-500">
                <div className="relative">
                    <img src={item.image} className="h-64 w-full object-cover" alt={item.title} />
                    <div className="absolute bottom-4 left-4 bg-white px-4 py-2 rounded-2xl font-black text-blue-600 shadow-xl">Rs. {item.price}</div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-1 text-gray-400 text-sm mb-2"><MapPin size={14}/> {item.location}</div>
                  <h2 className="text-2xl font-bold text-gray-900 truncate">{item.title}</h2>
                  <div className="flex gap-6 mt-6 text-gray-600 font-medium">
                    <span className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-lg"><Bed size={18}/> {item.beds}</span>
                    <span className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-lg"><Bath size={18}/> {item.baths}</span>
                    <span className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-lg"><Move size={18}/> {item.area}</span>
                  </div>
                  <Link href={`/properties/${item.id}`}><button className="w-full mt-8 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white py-4 rounded-2xl font-bold transition duration-300">Explore Property</button></Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}