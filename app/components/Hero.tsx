import Image from 'next/image';
import Link from 'next/link';
import parentAvatar from '../public/images/parent-avatar.png';
import parentAvatar2 from '../public/images/parent-avatar-2.png';
import parentAvatar3 from '../public/images/parent-avatar-3.png';
import parentAvatar4 from '../public/images/parent-avatar-4.png';

export default function Hero() {
    return (
        <section className="relative pt-20 pb-16 lg:pt-28 lg:pb-24 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 -z-10 w-full h-full bg-gradient-to-br from-story-lavender via-white to-story-gold2 opacity-70"></div>

            {/* Floating Stars (Decorations) */}
            <div className="absolute top-20 left-10 text-story-gold animate-float-slow">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 opacity-60">
                    <path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z" />
                </svg>
            </div>
            <div className="absolute top-40 right-20 text-story-purple-light animate-float-delay">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 opacity-50">
                    <path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z" />
                </svg>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

                    {/* Left Content */}
                    <div className="max-w-2xl animate-fade-in-up">
                        <div className="inline-block px-4 py-1.5 mb-6 bg-white rounded-full shadow-sm border border-purple-100">
                            <span className="text-sm font-bold text-story-purple flex items-center gap-2">
                                <span className="text-yellow-400">✨</span> #1 Storytelling Platform for Kids
                            </span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-fredoka leading-tight text-gray-900 mb-6">
                            Craft <span className="text-story-purple relative">
                                Magical
                                <svg className="absolute -bottom-2 left-0 w-full h-3 text-story-gold opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                                </svg>
                            </span> Stories for Kids in Minutes
                        </h1>

                        <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed font-poppins">
                            Create fun and personalized stories that bring your child's adventures to life and spark their passion for reading. It only takes a few seconds!
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link href="/create-story">
                                <button className="bg-story-purple hover:bg-purple-700 text-white text-lg font-bold py-4 px-8 rounded-full shadow-xl shadow-purple-200 hover:shadow-purple-400 transition-all transform hover:-translate-y-1 active:translate-y-0 glow-hover">
                                    Create Story
                                </button>
                            </Link>

                        </div>

                        <div className="mt-8 flex items-center gap-4 text-sm text-gray-500">
                            <div className="flex -space-x-2">
                                {[1, 2, 3, 4].map((i) => {
                                    const avatars = [parentAvatar, parentAvatar2, parentAvatar3, parentAvatar4];
                                    return (
                                        <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center overflow-hidden">
                                            <Image
                                                src={avatars[i - 1]}
                                                alt={`Happy Parent ${i}`}
                                                width={32}
                                                height={32}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    );
                                })}
                            </div>
                            <p>Loved by 10,000+ happy parents</p>
                        </div>
                    </div>

                    {/* Right Illustration */}
                    <div className="relative animate-float lg:h-[600px] flex items-center justify-center">
                        {/* Main Illustration Placeholder */}
                        {/* In a real scenario, this would be an Image component with the "kid knight + dragon" illustration. 
                I'll create a CSS Composition representing the scene for now to keep it dependency-free and immediately visual. */}
                        <div className="relative w-full max-w-lg aspect-square">
                            {/* Background Blob */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-story-purple-light/20 to-story-blue/20 rounded-full blur-3xl animate-pulse"></div>

                            {/* This is a placeholder for the actual "Cute Illustration". 
                  Since I can't generate a real high-res PNG right here without the image tool, 
                  I will make a sophisticated CSS representation or just a structured placeholder that looks nice.
                  Let's assume we have an image or I'll try to visually represent it roughly.
              */}
                            {/* Image replacement */}
                            <div className="relative z-10 w-full h-full flex items-center justify-center group">
                                <div className="absolute inset-0 bg-gradient-to-br from-story-purple-light/30 to-story-blue/30 rounded-full blur-2xl transform group-hover:scale-105 transition-transform duration-500"></div>
                                <Image
                                    src="/hero-illustration.png"
                                    alt="Magical kid knight and baby dragon adventure"
                                    width={600}
                                    height={600}
                                    className="relative z-20 drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                                    priority
                                />

                                {/* Floating particles */}
                                <div className="absolute top-10 right-10 w-3 h-3 bg-story-gold rounded-full blur-[1px] animate-sparkle"></div>
                                <div className="absolute bottom-20 left-10 w-4 h-4 bg-story-pink rounded-full blur-[1px] animate-sparkle delay-75"></div>
                            </div>

                            {/* Decorative elements behind */}
                            <div className="absolute -top-10 -right-10 w-24 h-24 bg-story-gold rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                            <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-story-purple rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
