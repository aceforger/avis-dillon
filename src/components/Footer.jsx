import { useNavigate } from 'react-router-dom'
import { authorInfo, navLinks } from '../data'

export default function Footer() {
  const navigate = useNavigate()

  const handleScroll = (e, href) => {
    e.preventDefault()
    navigate('/' + href)
  }

  return (
    <footer className="bg-[#4A90C4] text-white">
      <div className="bg-[#3A7DB5]">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-lg font-dm-serif text-white mb-1">Ready to Publish?</h3>
              <p className="text-white/60 text-sm font-playfair">Access the go-live portal for your book</p>
            </div>
            <div className="flex justify-center">
              <a
                href="https://buy.stripe.com/7sY5kEdVm6vNfRU8Ey2kw07"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[#4A90C4] text-xl font-playfair font-bold py-5 px-12 rounded-full shadow-2xl transform transition-all duration-300 hover:scale-105 hover:shadow-white/30"
              >
                Launch & Go-Live Portal
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <span className="font-dm-serif text-2xl text-white">{authorInfo.name}</span>
            <p className="text-white/50 text-sm font-playfair leading-relaxed mt-2">Creative Writer</p>
          </div>
          <div>
            <h4 className="text-sm font-playfair font-bold mb-4 text-white/80 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} onClick={(e) => handleScroll(e, link.href)} className="text-white/40 hover:text-white transition-colors text-sm font-playfair">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-playfair font-bold mb-4 text-white/80 uppercase tracking-wider">Contact</h4>
            <a href={`mailto:${authorInfo.email}`} className="text-white/40 hover:text-white transition-colors text-sm font-playfair block">{authorInfo.email}</a>
          </div>
        </div>
        <div className="border-t border-white/20 mt-12 pt-8 text-center">
          <p className="text-white/30 text-sm font-playfair">
            &copy; {new Date().getFullYear()} {authorInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}