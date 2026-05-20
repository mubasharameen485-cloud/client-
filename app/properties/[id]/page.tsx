import { properties } from '@/data/mockData';
import { MapPin, Phone, MessageCircle } from 'lucide-react';

export default function DetailPage({ params }: { params: { id: string } }) {
  const property = properties.find(p => p.id === params.id);
  if (!property) return <div>Property not found!</div>;

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <img src={property.image} className="w-full h-[400px] rounded-2xl object-cover" />
        <h1 className="text-4xl font-bold mt-6">{property.title}</h1>
        <p className="flex items-center gap-2 text-gray-600 mt-2 text-lg"><MapPin /> {property.location}</p>
        <p className="mt-6 text-gray-700 leading-relaxed">{property.description}</p>
      </div>
      <div className="bg-gray-50 p-6 rounded-2xl h-fit border shadow-sm">
        <h2 className="text-2xl font-bold text-blue-600">Rs. {property.price}</h2>
        <div className="mt-6 space-y-4">
          <button className="w-full bg-blue-600 text-white py-3 rounded-xl flex items-center justify-center gap-2 font-bold"><Phone /> Call Agent</button>
          <button className="w-full bg-green-600 text-white py-3 rounded-xl flex items-center justify-center gap-2 font-bold"><MessageCircle /> WhatsApp</button>
        </div>
      </div>
    </div>
  );
}