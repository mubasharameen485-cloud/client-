import { Target, Award, Users, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-32 px-8 text-center relative overflow-hidden">
         <div className="max-w-4xl mx-auto relative z-10">
            <h1 className="text-6xl font-black mb-6">Revolutionizing Real Estate</h1>
            <p className="text-xl text-gray-400 leading-relaxed">Since 2010, we've been helping millions find their perfect place with transparency and trust.</p>
         </div>
         <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 blur-[120px]"></div>
         <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/20 blur-[120px]"></div>
      </section>

      {/* Story & Stats */}
      <section className="py-24 px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
              <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1000" className="rounded-[40px] shadow-2xl shadow-blue-100" />
          </div>
          <div>
              <h2 className="text-4xl font-bold mb-6 italic text-blue-600">Our Story</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">We started as a small team in Islamabad with a big dream: to make property buying as easy as ordering a pizza. Today, our script is the most sought-after solution for real estate portals worldwide.</p>
              <div className="grid grid-cols-2 gap-8">
                  <div><h3 className="text-3xl font-black">15+</h3><p className="text-gray-400">Years Experience</p></div>
                  <div><h3 className="text-3xl font-black">250k+</h3><p className="text-gray-400">Successful Deals</p></div>
              </div>
          </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-8">
              <h2 className="text-4xl font-bold text-center mb-16">Our Core Values</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                  <div className="bg-white p-8 rounded-3xl text-center shadow-sm">
                      <Target className="mx-auto mb-6 text-blue-600" size={40}/>
                      <h3 className="font-bold text-xl mb-3">Transparency</h3>
                      <p className="text-gray-500 text-sm">No hidden fees, no fake listings. Just pure data.</p>
                  </div>
                  <div className="bg-white p-8 rounded-3xl text-center shadow-sm">
                      <Award className="mx-auto mb-6 text-blue-600" size={40}/>
                      <h3 className="font-bold text-xl mb-3">Innovation</h3>
                      <p className="text-gray-500 text-sm">Latest Next.js tech for the best user experience.</p>
                  </div>
                  <div className="bg-white p-8 rounded-3xl text-center shadow-sm">
                      <Users className="mx-auto mb-6 text-blue-600" size={40}/>
                      <h3 className="font-bold text-xl mb-3">Customer First</h3>
                      <p className="text-gray-500 text-sm">Supporting our clients from demo to deployment.</p>
                  </div>
                  <div className="bg-white p-8 rounded-3xl text-center shadow-sm">
                      <Heart className="mx-auto mb-6 text-blue-600" size={40}/>
                      <h3 className="font-bold text-xl mb-3">Integrity</h3>
                      <p className="text-gray-500 text-sm">Building long-term trust in Pakistan's market.</p>
                  </div>
              </div>
          </div>
      </section>
      
      {/* Team Section */}
      <section className="py-24 px-8 max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-16">Meet the Visionaries</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="space-y-4">
                  <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000" className="w-full h-80 object-cover rounded-3xl grayscale hover:grayscale-0 transition duration-500"/>
                  <h3 className="text-2xl font-bold">Haris Khan</h3>
                  <p className="text-blue-600 font-bold uppercase tracking-widest text-xs">Founder & CEO</p>
              </div>
              <div className="space-y-4">
                  <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000" className="w-full h-80 object-cover rounded-3xl grayscale hover:grayscale-0 transition duration-500"/>
                  <h3 className="text-2xl font-bold">Sarah Ali</h3>
                  <p className="text-blue-600 font-bold uppercase tracking-widest text-xs">Head of Design</p>
              </div>
              <div className="space-y-4">
                  <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1000" className="w-full h-80 object-cover rounded-3xl grayscale hover:grayscale-0 transition duration-500"/>
                  <h3 className="text-2xl font-bold">Zain Ahmed</h3>
                  <p className="text-blue-600 font-bold uppercase tracking-widest text-xs">Lead Developer</p>
              </div>
          </div>
      </section>
    </div>
  );
}