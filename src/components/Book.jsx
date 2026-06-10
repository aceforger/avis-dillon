import { book } from '../data'

export default function Book() {
  const bookItem = book[0]

  return (
    <section id="book" className="py-24 bg-[#E8F4FD] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#87CEEB]/15 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-2 border border-[#4A90C4]/30 text-[#4A90C4] px-4 py-2 mb-4 text-sm font-playfair font-semibold rounded-full">
            The Book
          </div>
          <h2 className="text-4xl md:text-5xl font-dm-serif text-[#4A90C4] mb-4">Touch of Phenomenon</h2>
          <div className="w-20 h-[3px] bg-gradient-to-r from-[#4A90C4] to-[#87CEEB] mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-5 gap-10 max-w-5xl mx-auto animate-fade-up">
          <div className="md:col-span-2 flex justify-center md:justify-end">
            <div className="relative group">
              <div className="absolute -inset-4 bg-[#87CEEB]/15 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative bg-white border border-[#87CEEB]/20 hover:border-[#4A90C4]/30 transition-all shadow-lg hover:shadow-xl hover-lift rounded-3xl overflow-hidden">
                <div className="absolute top-3 left-3 z-10 px-3 py-1 bg-[#4A90C4] text-white text-xs font-playfair font-bold rounded-full">
                  {bookItem.statusText}
                </div>
                <img src={bookItem.coverImage} alt={bookItem.title} className="w-64 md:w-72 h-auto object-contain group-hover:scale-105 transition-transform duration-500 p-4"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.parentElement.classList.add('min-h-[350px]', 'flex', 'items-center', 'justify-center')
                    e.target.parentElement.innerHTML = `<div class="text-center p-8"><div class="text-4xl font-dm-serif text-[#4A90C4]">AD</div></div>`
                  }}
                />
              </div>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col justify-center space-y-6">
            <div>
              {bookItem.subtitle && (
                <p className="text-[#4A90C4] text-sm font-playfair font-semibold uppercase tracking-wider mb-2">{bookItem.subtitle}</p>
              )}
              <h3 className="text-3xl md:text-4xl font-dm-serif text-[#4A90C4] mb-3">{bookItem.title}</h3>
              <div className="w-16 h-[3px] bg-gradient-to-r from-[#4A90C4] to-[#87CEEB] rounded-full"></div>
            </div>
            <p className="text-[#4A90C4]/60 leading-relaxed font-playfair">{bookItem.description}</p>
            {bookItem.description2 && <p className="text-[#4A90C4]/40 leading-relaxed font-playfair text-sm">{bookItem.description2}</p>}
            {bookItem.description3 && (
              <p className="text-[#e78c03]/80 leading-relaxed font-playfair text-sm italic border-l-2 border-[#87CEEB]/50 pl-4">{bookItem.description3}</p>
            )}
            <div className="flex flex-wrap gap-2">
              {bookItem.themes.map((theme, i) => (
                <span key={i} className="px-3 py-1.5 bg-white text-[#4A90C4] text-xs font-playfair font-medium rounded-full border border-[#87CEEB]/20">{theme}</span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              {bookItem.status === 'published' && bookItem.purchaseLinks && (
                bookItem.purchaseLinks.map((link, i) => (
                  <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-[#4A90C4] text-white font-playfair font-bold text-sm rounded-full hover:bg-[#6BB3E0] transition-all hover-lift shadow-[0_0_20px_rgba(74,144,196,0.2)]">
                    Buy on {link.name}
                  </a>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}