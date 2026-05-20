import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="flex justify-center items-center h-[80vh]">
      <div className="w-96 border p-8 rounded-2xl shadow-lg">
        <h1 className="text-2xl font-bold mb-6">Login</h1>
        <input className="w-full border p-3 rounded mb-4" placeholder="Email Address" />
        <input className="w-full border p-3 rounded mb-6" type="password" placeholder="Password" />
        <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold">Login</button>
        <p className="mt-4 text-center">Don't have an account? <Link href="/signup" className="text-blue-600 underline">Sign Up</Link></p>
      </div>
    </div>
  );
}