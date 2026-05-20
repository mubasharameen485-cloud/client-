export default function Dashboard() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Welcome, User!</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="p-6 bg-blue-50 border border-blue-200 rounded-xl"> <h3 className="text-blue-600 font-bold">My Listings</h3> <p className="text-2xl font-bold">5</p> </div>
        <div className="p-6 bg-green-50 border border-green-200 rounded-xl"> <h3 className="text-green-600 font-bold">Views</h3> <p className="text-2xl font-bold">1.2k</p> </div>
        <div className="p-6 bg-purple-50 border border-purple-200 rounded-xl"> <h3 className="text-purple-600 font-bold">Favorite</h3> <p className="text-2xl font-bold">12</p> </div>
      </div>
    </div>
  );
}