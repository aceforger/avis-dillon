import { authorInfo } from '../data'

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-10 right-10 w-72 h-72 bg-[#87CEEB]/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-[#4A90C4]/8 rounded-full blur-[80px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-2 border border-[#4A90C4]/30 text-[#4A90C4] px-4 py-2 mb-4 text-sm font-playfair font-semibold rounded-full">
            The Author
          </div>
          <h2 className="text-4xl md:text-5xl font-dm-serif text-[#4A90C4] mb-4">{authorInfo.name}</h2>
          <div className="w-20 h-[3px] bg-gradient-to-r from-[#4A90C4] to-[#87CEEB] mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-[#E8F4FD] to-white p-8 rounded-3xl border border-[#87CEEB]/20 shadow-lg animate-fade-up hover-lift">
              <div className="w-12 h-12 bg-[#4A90C4]/10 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-[#4A90C4]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
                </svg>
              </div>
              <p className="text-[#4A90C4]/60 leading-relaxed font-playfair">{authorInfo.bio}</p>
            </div>
            <div className="bg-gradient-to-br from-[#E8F4FD] to-white p-8 rounded-3xl border border-[#87CEEB]/20 shadow-lg animate-fade-up-delayed hover-lift">
              <div className="w-12 h-12 bg-[#4A90C4]/10 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-[#4A90C4]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
                </svg>
              </div>
              <p className="text-[#4A90C4]/50 leading-relaxed font-playfair">{authorInfo.bio2}</p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3 justify-center mt-10">
            {authorInfo.roles.map((role, i) => (
              <span key={i} className="px-6 py-3 bg-white text-[#4A90C4] text-sm font-playfair font-medium border-2 border-[#87CEEB]/20 hover:border-[#4A90C4]/40 hover:text-[#4A90C4] hover-lift transition-all rounded-2xl shadow-sm">
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}