export default function AddProperty() {
  return (
    <div className="max-w-3xl mx-auto p-10 bg-white shadow-xl mt-10 rounded-2xl">
      <h1 className="text-2xl font-bold mb-6">List Your Property</h1>
      <form className="space-y-4">
        <div><label className="block mb-1 font-medium">Title</label><input className="w-full border p-2 rounded" placeholder="e.g. Modern Villa" /></div>
        <div className="grid grid-cols-2 gap-4">
            <div><label className="block mb-1 font-medium">Price (PKR)</label><input className="w-full border p-2 rounded" type="number" /></div>
            <div><label className="block mb-1 font-medium">Property Type</label>
              <select className="w-full border p-2 rounded"><option>House</option><option>Flat</option><option>Plot</option></select>
            </div>
        </div>
        <div><label className="block mb-1 font-medium">Description</label><textarea className="w-full border p-2 rounded h-32"></textarea></div>
        <div><label className="block mb-1 font-medium">Upload Image URL (For Demo)</label><input className="w-full border p-2 rounded" /></div>
        <button type="button" className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition">Submit Property</button>
      </form>
    </div>
  );
}