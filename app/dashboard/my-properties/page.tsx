import { properties } from '@/data/mockData';
import { Edit, Trash, Eye } from 'lucide-react';

export default function MyProperties() {
  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">My Listed Properties</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">+ Add New</button>
      </div>

      <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4">Property</th>
              <th className="p-4">Price</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {properties.map(p => (
              <tr key={p.id} className="border-b hover:bg-gray-50">
                <td className="p-4 flex items-center gap-3">
                  <img src={p.image} className="w-12 h-12 rounded object-cover" />
                  <span className="font-medium truncate max-w-[200px]">{p.title}</span>
                </td>
                <td className="p-4 font-semibold text-blue-600">{p.price}</td>
                <td className="p-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold uppercase">Active</span></td>
                <td className="p-4">
                  <div className="flex gap-3 text-gray-600">
                    <button className="hover:text-blue-600"><Edit size={18}/></button>
                    <button className="hover:text-red-600"><Trash size={18}/></button>
                    <button className="hover:text-gray-900"><Eye size={18}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}