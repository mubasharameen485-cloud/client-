import Link from 'next/link';

export default function SignupPage() {
  return (
    <div className="flex justify-center items-center py-20 bg-gray-50 min-h-screen">
      <div className="w-full max-w-md bg-white p-10 rounded-3xl shadow-xl">
        <h1 className="text-3xl font-bold text-center mb-2">Create Account</h1>
        <p className="text-gray-500 text-center mb-8">Join Pakistan's biggest property network</p>
        
        <div className="space-y-4">
          <div><label className="block text-sm font-medium mb-1">Full Name</label><input className="w-full border p-3 rounded-xl outline-blue-600" placeholder="John Doe" /></div>
          <div><label className="block text-sm font-medium mb-1">Email</label><input className="w-full border p-3 rounded-xl outline-blue-600" placeholder="email@example.com" /></div>
          <div><label className="block text-sm font-medium mb-1">Password</label><input className="w-full border p-3 rounded-xl outline-blue-600" type="password" placeholder="********" /></div>
          
          <div className="flex gap-4 py-2">
            <label className="flex items-center gap-2"><input type="radio" name="role" /> Buyer</label>
            <label className="flex items-center gap-2"><input type="radio" name="role" /> Seller/Agent</label>
          </div>

          <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-blue-700 transition">Create Account</button>
          <p className="text-center mt-6 text-gray-600">Already have an account? <Link href="/login" className="text-blue-600 font-bold">Login</Link></p>
        </div>
      </div>
    </div>
  );
}