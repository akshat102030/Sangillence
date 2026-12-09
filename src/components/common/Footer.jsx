import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp, faLinkedinIn, faInstagram, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { Phone, MapPin, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

function Footer() {
  return (
    <footer className="relative bg-[var(--sg-bg-secondary)] text-[var(--sg-text-primary)] border-t border-[var(--sg-border-subtle)] py-8 overflow-hidden transition-colors duration-200">
      {/* Background with subtle theme-aware accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-0 w-1/2 h-full opacity-40"
          style={{
            background: 'radial-gradient(circle at top left, var(--sg-brand-tint), transparent 65%)',
          }}
        ></div>
        <div
          className="absolute bottom-0 right-0 w-1/2 h-full opacity-40"
          style={{
            background: 'radial-gradient(circle at bottom right, var(--sg-brand-tint-green), transparent 65%)',
          }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative">
        <div className="container pr-4 flex flex-col md:flex-row justify-between items-start gap-8">
          
          <div className="space-y-4 ml-5">
            <h2 className="text-xl font-bold text-[var(--sg-text-primary)]">Contact Us</h2>
            {/* <div className="flex items-center gap-2">
              <Phone size={18} />
               <p>Contact: +91 6307616741</p>
            </div> */}
            <div className="flex items-start gap-2 text-[var(--sg-text-secondary)]">
              <MapPin size={18} className="text-[var(--sg-accent-blue)] mt-1 flex-shrink-0" />
              <p>ABV-IIITM, Morena Link Road, Gwalior, Madhya Pradesh, India-474015</p>
            </div>
          </div>
          
          <div className="space-y-4 ml-5">
            <h2 className="text-xl font-bold text-[var(--sg-text-primary)]">Follow Us</h2>
            <div className="flex gap-4">
              <a href="https://www.whatsapp.com/channel/0029VbAfanC23n3f8Zn3eD3O" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="group transition-colors">
                <FontAwesomeIcon size='2x' className='w-8 h-8 group-hover:text-green-600 text-[var(--sg-text-primary)] relative z-10 transition-colors' icon={faWhatsapp} />
              </a>
              <a href="https://www.linkedin.com/company/106711182/admin/dashboard/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="group transition-colors">
                <FontAwesomeIcon size='2x' className='w-8 h-8 group-hover:text-blue-600 text-[var(--sg-text-primary)] relative z-10 transition-colors' icon={faLinkedinIn} />
              </a>
              <a href="https://www.instagram.com/sangillence/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="group transition-colors">
                <FontAwesomeIcon size='2x' className='w-8 h-8 group-hover:text-pink-500 text-[var(--sg-text-primary)] relative z-10 transition-colors' icon={faInstagram} />
              </a>
              <a href="https://www.youtube.com/@Sangillence" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="group transition-colors">
                <FontAwesomeIcon size='2x' className='w-8 h-8 group-hover:text-red-600 text-[var(--sg-text-primary)] relative z-10 transition-colors' icon={faYoutube} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer;