import Link from 'next/link';
import Image from 'next/image';
import logo from '../public/images/storynest-logo.png';

export default function Footer() {
    return (
        <footer className="bg-gradient-to-br from-story-purple to-purple-700 pt-16 pb-8 border-t border-purple-400">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2 lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4 group">
                            <div className="w-10 h-10 relative transform group-hover:scale-105 transition-transform duration-300 bg-transparent rounded-xl border-2 border-white/30">
                                <Image
                                    src={logo}
                                    alt="StoryNest Logo"
                                    width={40}
                                    height={40}
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <span className="text-xl font-bold font-fredoka text-white">StoryNest AI</span>
                        </Link>
                        <p className="text-white mb-6 font-poppins">
                            Where imagination becomes a story. Creating magical moments for families everywhere.
                        </p>
                        <div className="flex gap-4">
                            {['facebook', 'instagram', 'youtube'].map((social) => (
                                <a
                                    key={social}
                                    href="#"
                                    className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-story-purple shadow-sm hover:shadow-md hover:bg-story-purple hover:text-white transition-all duration-300 transform hover:-translate-y-1"
                                >
                                    <span className="sr-only">{social}</span>
                                    {social === 'facebook' && (
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path></svg>
                                    )}
                                    {social === 'instagram' && (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                                    )}
                                    {social === 'youtube' && (
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33zM9.75 15.02l5.75-3.27-5.75-3.27z"></path></svg>
                                    )}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-bold text-white mb-6 font-fredoka">Quick Links</h4>
                        <ul className="space-y-3">
                            {['Home', 'Create Story', 'Explore Stories', 'Contact Us'].map((link) => (
                                <li key={link}>
                                    <Link href={link === 'Home' ? '/' : link === 'Create Story' ? '/create-story' : link === 'Contact Us' ? '/contact-us' : '#'} className="text-white hover:text-story-gold transition-colors">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6 font-fredoka">Support</h4>
                        <ul className="space-y-3">
                            {['Help Center', 'Terms of Service', 'Privacy Policy', 'FAQs'].map((link) => (
                                <li key={link}>
                                    <Link href={link === 'Help Center' ? '/contact-us' : link === 'Terms of Service' ? '/terms' : '#'} className="text-white hover:text-story-gold transition-colors">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6 font-fredoka">Subscribe</h4>
                        <p className="text-sm text-white mb-4">Get the latest magical updates!</p>
                        <form className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="w-full px-4 py-2 rounded-lg border border-purple-200 focus:outline-none focus:border-story-purple focus:ring-1 focus:ring-story-purple text-sm"
                            />
                            <button className="bg-story-purple text-white px-4 py-2 rounded-lg font-bold hover:bg-purple-700 transition-colors">
                                →
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-purple-200 pt-8 text-center sm:flex sm:justify-between sm:text-left">
                    <p className="text-sm text-white">
                        © 2025 StoryNest AI. All rights reserved.
                    </p>

                </div>
            </div>
        </footer>
    );
}
