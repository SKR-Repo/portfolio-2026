import React from 'react'
import { Mail, MapPin, GitBranchPlus, LucideLink, LucideTextWrap, DrillIcon, Heart } from 'lucide-react'
import { PERSONAL_INFO, SOCIAL_LINKS, NAV_LINKS } from '../../utils/constants'
import { scrollToSection } from '../../hooks/useScrollSpy';
import FadeIn from '../animations/FadeIn';

const Footer = () => {

  // const socialIcons = {
  //   github: GitBranchPlus,
  //   linkedin: LucideLink,
  //   twitter: LucideTextWrap,
  //   dribbble: DrillIcon,
  // };

  return (
    <footer className='relative bg-black overflow-hidden border-t border-white/10'>
      <div className='absolute inset-0 overflow-hidden'>
        <div className='absolute top-0 left-1/4 w-96 h-96 bg-primary/10 opacity-30 rounded-full blur-3xl' />
        <div className='absolute bottom-0 right-1/4 w-96 h-96 bg-primary/10 opacity-30 rounded-full blur-3xl' />
      </div>

      <div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-12 mb-12'>
          <FadeIn delay={0}>
            <div>
              <h3 className='text-3xl font-bold bg-linear-to-r from-primary/80 via-primary to-primary/80 bg-clip-text text-transparent mb-4'>
                {PERSONAL_INFO.name.split(' ')[0]}
              </h3>
              <p className='text-white/60 text-sm mb-6 leading-relaxed'>{PERSONAL_INFO.tagline}</p>

              <div className='space-y-3'>
                <a 
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className='group flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-primary/30 transition-all duration-300'
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <div className='p-2 bg-primary/10 rounded-lg'>
                    <Mail className='w-4 h-4 text-primary' />
                  </div>
                  <span className='text-white/70 text-sm group-hover:text-white transition-colors'>
                    {PERSONAL_INFO.email}
                  </span>
                </a>

                <div className='flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-xl'>
                  <div className='p-2 bg-primary/10 rounded-lg'>
                    <MapPin className='w-4 h-4 text-primary' />
                  </div>
                  <span className='text-white/70 text-sm'>
                    {PERSONAL_INFO.location}
                  </span> 
                </div>
              </div>
            </div>
          </FadeIn>
          
          <FadeIn delay={100}>
            <div>
              <h4 className='text-white font-semibold mb-6 text-lg'>Quick Links</h4>
              <ul className='space-y-3'>
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className='group flex items-center gap-2 text-white/60 hover:text-primary transition-all duration-300'
                    >
                      <div className='w-1.5 h-1.5 rounded-full bg-white/30 group-hover:bg-primary group-hover:w-2 transition-all duration-300' />
                      <span className='text-sm'>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div>
              <h4 className='text-white font-semibold mb-6 text-lg'>Connect With Me</h4>
              <p className='text-white/60 text-sm mb-6 leading-relaxed'>
                Let's connect and create something amazing together.
              </p>
              <div className="flex gap-6 pt-0 ">
            <a href="https://x.com/Shubham87503159" target='_blank' className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors">
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.847h-7.406l-5.8-7.584-6.64 7.584H.472l8.6-9.83L0 1.153h7.594l5.243 6.932L18.901 1.153Zm-1.29 19.494h2.039L6.486 3.237H4.298L17.611 20.647Z" />
              </svg>
            </a>
            <a href="https://www.facebook.com/profile.php?id=100071432894742" target='_blank' className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a href="https://www.instagram.com/shubhamrai_8863/" target='_blank' className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/shubham-kumar-24976827b/" target='_blank' className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={300}>
          <div className='pt-8 border-t border-white/10'>
            <div className='flex flex-col md:flex-row items-center justify-between gap-4'>
              <p className='text-white/50 text-sm'>
                &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
              </p>
              <p className='flex items-center gap-2 text-white/50 text-sm'>
                Built with <Heart className='w-4 h-4 text-primary fill-primary animate-pulse' /> using React & Tailwind CSS.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </footer>
  )
}

export default Footer