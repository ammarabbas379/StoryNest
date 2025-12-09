import Image from 'next/image';

export default function StoryPreview() {
    const stories = [
        {
            title: "The Dragon's Lost Sparkle",
            category: "Adventure",
            author: "For Leo, Age 5",
            imageColor: "bg-story-purple",
            emoji: "🐲"
        },
        {
            title: "Mia's Space Picnic",
            category: "Sci-Fi",
            author: "For Mia, Age 7",
            imageColor: "bg-story-blue",
            emoji: "🚀"
        },
        {
            title: "Captain Whiskers",
            category: "Mystery",
            author: "For Tom, Age 4",
            imageColor: "bg-story-gold",
            emoji: "🐱"
        },
        {
            title: "The Unicorn's Garden",
            category: "Fantasy",
            author: "For Sarah, Age 6",
            imageColor: "bg-story-pink",
            emoji: "🦄"
        }
    ];

    return (
        <section className="py-20 bg-story-lavender/50 relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl font-fredoka font-bold text-gray-900 mb-4">Explore Recent Stories</h2>
                        <p className="text-lg text-gray-600">
                            Discover what other parents are creating for their little dreamers.
                        </p>
                    </div>
                    <button className="text-story-purple font-bold hover:text-purple-700 transition-colors flex items-center gap-2 group">
                        View All Stories
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stories.map((story, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
                        >
                            {/* Image Placeholder */}
                            <div className={`h-48 ${story.imageColor} relative flex items-center justify-center overflow-hidden`}>
                                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors"></div>
                                <span className="text-6xl transform group-hover:scale-110 transition-transform duration-500 drop-shadow-lg">
                                    {story.emoji}
                                </span>

                                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-700">
                                    {story.category}
                                </div>
                            </div>

                            <div className="p-5">
                                <h3 className="font-bold font-fredoka text-xl text-gray-900 mb-2 line-clamp-1 group-hover:text-story-purple transition-colors">
                                    {story.title}
                                </h3>
                                <div className="flex items-center justify-between mt-4">
                                    <span className="text-sm text-gray-500">{story.author}</span>
                                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-story-purple group-hover:text-white transition-colors">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
