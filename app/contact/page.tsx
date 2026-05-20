import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto py-20 px-8 grid grid-cols-1 md:grid-cols-2 gap-16">
      <div>
        <h1 className="text-4xl font-bold mb-4">Get In Touch</h1>
        <p className="text-gray-500 mb-8">Have questions about a property? Our team is here to help.</p>
        
        <div className="space-y-6">
          <div className="flex items-center gap-4 text-lg"><Mail className="text-blue-600"/> info@realestatepk.com</div>
          <div className="flex items-center gap-4 text-lg"><Phone className="text-blue-600"/> +92 300 1234567</div>
          <div className="flex items-center gap-4 text-lg"><MapPin className="text-blue-600"/> Office 42, Blue Area, Islamabad</div>
        </div>
      </div>

      <div className="bg-white border p-8 rounded-3xl shadow-lg">
        <form className="space-y-4">
          <input className="w-full border p-3 rounded-xl" placeholder="Your Name" />
          <input className="w-full border p-3 rounded-xl" placeholder="Email Address" />
          <textarea className="w-full border p-3 rounded-xl h-32" placeholder="Your Message"></textarea>
          <button className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-black transition">Send Message</button>
        </form>
      </div>
    </div>
  );
}