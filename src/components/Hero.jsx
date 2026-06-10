import { authorInfo } from '../data'

export default function Hero() {
  const handleScroll = (e, href) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const element = document.getElementById(targetId)
    if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/images/bg.png" 
          alt="Background" 
          className="w-full h-full object-cover"
        />
        {/* Light blue overlay */}
        <div className="absolute inset-0 bg-[#87CEEB]/10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#E8F4FD]/30 to-[#E8F4FD]/80"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32 w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 border border-[#4A90C4]/30 text-[#4A90C4] px-4 py-2 mb-8 text-sm font-playfair font-semibold rounded-full bg-white/50 backdrop-blur-sm animate-fade-up">
              <span className="w-2 h-2 bg-[#4A90C4] rounded-full"></span>
              Creative Writer
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-dm-serif text-[#0b6bb4] mb-6 leading-tight animate-fade-up drop-shadow-sm">
              {authorInfo.name}
            </h1>
            <div className="w-24 h-[3px] bg-gradient-to-r from-[#4A90C4] to-[#e78c03] mb-8 mx-auto md:mx-0 rounded-full"></div>
            <p className="text-xl text-[#4A90C4]/90 mb-6 font-playfair italic animate-fade-up-delayed">
              Stories that <span className="text-[#1b85d6] font-bold">inspire</span> and <span className="text-[#1b85d6] font-bold">entertain</span>
            </p>
            <p className="text-[#e78c03]/90 leading-relaxed max-w-lg mx-auto md:mx-0 font-playfair italic text-lg border-l-2 border-[#87CEEB]/50 pl-6 py-2 animate-fade-up-delayed">
              "Each one seems to have a unique twist on an old genre."
            </p>
            <div className="flex flex-wrap gap-3 my-8 justify-center md:justify-start animate-fade-up-delayed-2">
              {authorInfo.roles.map((role, i) => (
                <span key={i} className="px-4 py-2 bg-white/60 backdrop-blur-sm text-[#4A90C4] text-sm font-playfair font-medium border border-[#87CEEB]/20 hover:border-[#4A90C4]/40 hover:text-[#4A90C4] hover-lift transition-all rounded-full">
                  {role}
                </span>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start animate-fade-up-delayed-2">
              <a href="#about" onClick={(e) => handleScroll(e, '#about')} className="px-8 py-4 bg-[#4A90C4] text-white font-playfair font-bold hover:bg-[#6BB3E0] transition-all text-center hover-lift rounded-full shadow-[0_0_25px_rgba(74,144,196,0.3)]">
                About the Author
              </a>
              <a href="#book" onClick={(e) => handleScroll(e, '#book')} className="px-8 py-4 border-2 border-[#4A90C4]/40 text-[#4A90C4] font-playfair font-bold hover:border-[#4A90C4] hover:bg-[#4A90C4]/5 transition-all text-center hover-lift rounded-full">
                View the Book
              </a>
            </div>
          </div>

          <div className="relative mx-auto max-w-sm animate-fade-up">
            <div className="relative">
              <div className="absolute -inset-8 bg-[#87CEEB]/20 rounded-full blur-3xl"></div>
              
              <div className="relative bg-white/70 backdrop-blur-sm shadow-2xl border border-[#87CEEB]/30 overflow-hidden hover-lift rounded-full w-72 h-72 md:w-80 md:h-80 mx-auto">
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#E8F4FD]/80 to-white/80">
                  <div className="text-center p-8">
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-[#4A90C4] to-[#87CEEB] rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(74,144,196,0.2)]">
                      <span className="text-3xl text-white font-dm-serif">AD</span>
                    </div>
                    <div className="text-2xl font-dm-serif text-[#4A90C4] mb-1">Avis Dillon</div>
                    <p className="text-xs font-playfair font-medium text-[#4A90C4]/50 uppercase tracking-wider">Author</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}