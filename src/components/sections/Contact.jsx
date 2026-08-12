import React, { useState } from 'react'
import { Mail, MapPin, Send, MessageSquare } from 'lucide-react'
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../utils/constants'
import FadeIn from '../animations/FadeIn'

const SocialIcons = {
    github: ({ className }) => (
        <svg
            className={className}
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.725-4.043-1.61-4.043-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.775.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.3 1.23A11.5 11.5 0 0 1 12 5.805c1.02.005 2.045.138 3.003.405 2.29-1.552 3.295-1.23 3.295-1.23.655 1.653.244 2.873.12 3.176.77.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.81 1.102.81 2.222 0 1.606-.015 2.896-.015 3.286 0 .322.216.694.825.576C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12Z" />
        </svg>
    ),

    linkedin: ({ className }) => (
        <svg
            className={className}
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
    ),

    twitter: ({ className }) => (
        <svg
            className={className}
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.847h-7.406l-5.8-7.584-6.64 7.584H.472l8.6-9.83L0 1.153h7.594l5.243 6.932L18.901 1.153Zm-1.29 19.494h2.039L6.486 3.237H4.298L17.611 20.647Z" />
        </svg>
    )
}

const Contact = () => {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    })

    const [status, setStatus] = useState({
        type: '',
        message: ''
    })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.message) {
            setStatus({
                type: 'error',
                message: 'All fields are required'
            });

            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(formData.email)) {
            setStatus({
                type: 'error',
                message: 'Please enter a valid email address'
            });

            return;
        }

        setStatus({
            type: 'success',
            message: 'Message sent successfully! I\'ll get back to you soon.'
        });

        setFormData({
            name: '',
            email: '',
            message: ''
        });

        setTimeout(() => {
            setStatus({
                type: '',
                message: ''
            });
        }, 5000);
    }

    return (
        <section id='contact' className='relative py-20 bg-black overflow-hidden'>
            <div className='absolute inset-0 overflow-hidden'>
                <div className='absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 opacity-30 rounded-full blur-3xl' />
                <div className='absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 opacity-30 rounded-full blur-3xl' />
                <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 opacity-30 rounded-full blur-3xl' />
            </div>

            <div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                <FadeIn delay={0}>
                    <div className='text-center mb-16'>
                        <div className='inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-6'>
                            <MessageSquare className='w-4 h-4 text-primary' />
                            <span className='text-sm font-medium text-primary tracking-wider uppercase'>
                                Get In Touch
                            </span>
                        </div>

                        <h2 className='text-4xl lg:text-5xl font-normal text-white mb-4'>
                            Let's work together
                        </h2>

                        <p className='text-lg text-white/60 max-w-2xl mx-auto'>
                            Have a project in mind? Let's discuss we can bring your idea to life.
                        </p>
                    </div>
                </FadeIn>

                <div className='grid md:grid-cols-2 gap-12'>
                    <FadeIn delay={100}>
                        <div className='bg-white/5 border border-white/10 rounded-2xl p-8'>
                            <form onSubmit={handleSubmit} className='space-y-6'>

                                <div>
                                    <label
                                        htmlFor="name"
                                        className='block text-sm font-medium text-white/80 mb-2'
                                    >
                                        Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        id="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className='w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300'
                                        placeholder='Your Name'
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="email"
                                        className='block text-sm font-medium text-white/80 mb-2'
                                    >
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        id="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className='w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300'
                                        placeholder='your.email@example.com'
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="message"
                                        className='block text-sm font-medium text-white/80 mb-2'
                                    >
                                        Message
                                    </label>

                                    <textarea
                                        name="message"
                                        id="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className='w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300 resize-none'
                                        placeholder='Tell me about your project...'
                                        rows={4}
                                    />
                                </div>

                                <button
                                    className='w-full px-6 py-3 bg-linear-to-r from-primary/10 to-primary text-white font-medium rounded-xl hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 flex items-center justify-center gap-2 group'
                                    type="submit"
                                >
                                    <span>Send Message</span>
                                    <Send className='w-5 h-5 group-hover:translate-x-1 transition-transform duration-300' />
                                </button>

                                {status.message && (
                                    <div
                                        className={`p-4 rounded-xl ${
                                            status.type === 'success'
                                                ? 'bg-green-500/10 border border-green-500/20 text-green-400'
                                                : 'bg-red-500/10 border border-red-500/20 text-red-400'
                                        }`}
                                    >
                                        {status.message}
                                    </div>
                                )}
                            </form>
                        </div>
                    </FadeIn>

                    {/* Contact Info */}
                    <FadeIn delay={200}>
                        <div className='space-y-8'>

                            <div>
                                <h3 className='text-2xl font-semibold text-white mb-4'>
                                    Let's Connect
                                </h3>

                                <p className='text-white/60 leading-relaxed'>
                                    I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Feel free to reach out!
                                </p>
                            </div>

                            <div className='space-y-4'>

                                <div className='group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300'>
                                    <div className='flex items-start gap-4'>

                                        <div className='p-3 bg-linear-to-br from-primary/20 to-primary/20 border border-primary/30 rounded-xl'>
                                            <Mail className='w-6 h-6 text-primary' />
                                        </div>

                                        <div className='flex-1'>
                                            <p className='text-sm text-white/60 mb-1'>
                                                Email
                                            </p>

                                            <a
                                                href={`mailto:${PERSONAL_INFO.email}`}
                                                className='text-white hover:text-[#A8FF8D] transition-colors font-medium'
                                            >
                                                {PERSONAL_INFO.email}
                                            </a>
                                        </div>
                                    </div>

                                    <div className='absolute inset-0 bg-linear-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-primary/5 rounded-2xl transition-all duration-300 pointer-events-none' />
                                </div>

                                <div className='group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300'>
                                    <div className='flex items-start gap-4'>

                                        <div className='p-3 bg-linear-to-br from-primary/20 to-primary/20 border border-primary/30 rounded-xl'>
                                            <MapPin className='w-6 h-6 text-primary' />
                                        </div>

                                        <div className='flex-1'>
                                            <p className='text-sm text-white/60 mb-1'>
                                                Location
                                            </p>

                                            <p className='text-white font-medium'>
                                                {PERSONAL_INFO.location}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>

                        <div>
                            <p className='text-sm text-white/60 mb-4'>
                                Connect with me
                            </p>

                            <div className='flex gap-4'>
                                {Object.entries(SOCIAL_LINKS).slice(0, 3).map(([platform, url]) => {
                                    const Icon = SocialIcons[platform];

                                    return Icon ? (
                                        <a
                                            key={platform}
                                            href={url}
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            className='p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 hover:border-primary/50 hover:scale-110 transition-all duration-300 group'
                                        >
                                            <Icon
                                                className='w-6 h-6 text-white/60 group-hover:text-primary transition-colors duration-300'
                                            />
                                        </a>
                                    ) : null;
                                })}
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </section>
    )
}

export default Contact