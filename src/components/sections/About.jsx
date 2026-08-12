import React, { useState } from 'react'
import { Download, Code2, Sparkles, Check } from 'lucide-react'
import { SiReact, SiExpress, SiTailwindcss, SiNodedotjs, SiMongodb, SiSocketdotio } from 'react-icons/si'
import { PERSONAL_INFO, ABOUT_STATS } from '../../utils/constants'
import FadeIn from '../animations/FadeIn'
import RadialGradientBackground from '../backgrounds/RadialGradientBackground'

const About = () => {
  const [downloaded, setDownloaded] = useState(false)

  const skills = [
    { name:'React.js', icon: SiReact, color: '#61DAFB' },
    { name:'Express.js', icon: SiExpress, color: '#FFFFFF' },
    { name:'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
    { name:'Node.js', icon: SiNodedotjs, color: '#339933' },
    { name:'MongoDB', icon: SiMongodb, color: '#47A248' },
    { name:'Socket.io', icon: SiSocketdotio, color: '#FFFFFF' },
  ];

  const handleDownload = () => {
    // Synchronous, direct <a download> click — no fetch/await, no popup blocker issue.
    // Works reliably for any same-origin static file (e.g. /resume.pdf in your public folder).
    const link = document.createElement('a')
    link.href = PERSONAL_INFO.resume
    link.download = 'Shubham-Kumar-Resume.pdf'
    link.rel = 'noopener'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    setDownloaded(true)
    setTimeout(() => setDownloaded(false), 2000)
  }

  return (
    <section id='about' className='relative py-20 bg-black overflow-hidden'>
      <RadialGradientBackground variant='about' />
        <div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20'>
            <div className='flex flex-col gap-12'>
              <div className='flex flex-col gap-8'>
                <FadeIn delay={60}>
                  <div className='inline-flex items-center gap-2.5 px-5 py-2.5 border border-primary/30 bg-primary/10 rounded-full w-fit'>
                    <Code2 className='w-4 h-4 text-primary' />
                    <span className='text-sm text-primary font-medium'>
                      Full-Stack Developer
                    </span>
                    <Sparkles className='w-4 h-4 text-primary' />
                  </div>
                </FadeIn>

                <FadeIn delay={100}>
                  <h2 className='text-4xl lg-text-5xl font-normal text-white leading-tight'>
                    Engineering Production Systems That Scale
                  </h2>
                </FadeIn>

                <FadeIn delay={200}>
                  <div className='flex flex-col gap-4'>
                    {PERSONAL_INFO.bio.map((paragraph, index)=>(
                      <p key={index} className='text-base text-white/70 leading-relaxed'>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </FadeIn>
              </div>

              <FadeIn delay={300}>
                    <div className='grid grid-cols-3 gap-8'>
                      {ABOUT_STATS.map((stat, index)=>(
                        <div key={index} className='relative'>
                          <div className='absolute -left-4 top-0 w-1 h-full bg-linear-to-b from-primary via-primary/50 to-primary/20 rounded-full'></div>
                          <div className='text-3xl font-normal text-white mb-2 font-mono'>
                            {stat.value}
                          </div>
                          <p className='text-sm text-white/60 leading-snug'>
                            {stat.label}
                          </p>
                        </div>    
                      ))}
                    </div>
              </FadeIn>

              <FadeIn delay={400}>
                <button
                  type='button'
                  onClick={handleDownload}
                  className='inline-flex items-center gap-3 bg-white hover:bg-white/90 text-black rounded-full px-8 py-4 text-base font-medium transition-all duration-300 w-fit group'
                >
                  {downloaded ? (
                    <Check className='w-5 h-5' />
                  ) : (
                    <Download className='w-5 h-5 group-hover:translate-y-0.5 transition-transform duration-300' />
                  )}
                  {downloaded ? 'Downloaded' : 'Download Resume'}
                </button>
              </FadeIn>
            </div>

            <FadeIn delay={200}>
              <div className='grid grid-cols-2 gap-4'>
                <div className='col-span-2 relative-group'>
                  <div className='absolute inset-0 bg-linear-to-br from-primary/10 to-primary/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300'></div>
                  <div className='relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300'>
                    <div className='flex items-start gap-4'>
                      <div className='p-3 bg-primary/10 rounded-xl'>
                        <Code2 className='w-6 h-6 text-primary' />
                      </div>
                      <div className='flex-1'>
                        <h3 className='text-lg font-semibold text-white mb-2'>Expertise</h3>
                        <p className='text-sm text-white/70 leading-relaxed'>
                          Specialized in backend architecture, real-time features, and AI-powered system integration for scale.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className='relative-group'>
                  <div className='absolute inset-0 bg-linear-br from-primary/10 to-primary/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300'></div>
                  <div className='relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300'>
                    <div className='p-3 bg-primary/10 rounded-xl w-fit mb-4'>
                      <Sparkles className='w-5 h-5 text-primary' />
                    </div>
                    <h3 className='text-base font-semibold text-white mb-2'>Clean Code</h3>
                    <p className='text-sm text-white/70 leading-relaxed'>Writing secure, production-ready code that scales.</p>
                  </div>
                </div>

                <div className='relative-group'>
                  <div className='absolute inset-0 bg-linear-br from-primary/10 to-primary/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300'></div>
                  <div className='relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 h-full'>
                    <div className='p-3 bg-primary/10 rounded-xl w-fit mb-4'>
                      <Download className='w-5 h-5 text-primary' />
                    </div>
                    <h3 className='text-base font-semibold text-white mb-2'>Performance</h3>
                    <p className='text-sm text-white/70 leading-relaxed'>Optimizing real-time features for speed and scale.</p>
                  </div>
                </div>

                <div className='col-span-2 relative-group'>
                  <div className='absolute inset-0 bg-linear-br from-primary/10 to-primary/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300'></div>
                  <div className='relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300'>
                    <div className='grid grid-cols-3 gap-6 text-center'>
                      <div>
                        <div className='text-2xl font-bold text-primary mb-1'>2+</div>
                        <div className='text-xs text-white/60'>Govt. Project Live</div>
                      </div>
                      <div>
                        <div className='text-2xl font-bold text-primary mb-1'>24/7</div>
                        <div className='text-xs text-white/60'>Production Uptime</div>
                      </div>
                      <div>
                        <div className='text-2xl font-bold text-primary mb-1'>AI</div>
                        <div className='text-xs text-white/60'>Powered Systems</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={500}>
              <div className='flex flex-col items-center gap-8'>
                <div className='text-center'>
                  <h3 className='text-2xl font-normal text-white mb-2'>
                    Tech Stack & Expertise
                  </h3>
                  <p className='text-sm text-white/60'>
                    Tools I use to build production-grade systems
                  </p>
                </div>

                <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 w-full max-w-4xl'>
                  {skills.map((skill, index)=>(
                    <div key={index} className='group relative bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:scale-105'>
                      <skill.icon className='text-3xl text-primary' />
                      <div className='text-sm text-white/80 font-medium text-center'>
                        {skill.name}
                      </div>
                      <div className='absolute inset-0 bg-linear-to-br from-primary/0 to-primary/0 group-hover:from-primary/10 group-hover:to-primary/10 rounded-2xl transition-all duration-300'></div>
                    </div>
                  ))}
                </div>

              </div>
          </FadeIn>
        </div>
    </section>
  )
}

export default About