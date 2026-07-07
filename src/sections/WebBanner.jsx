// WebBanner.jsx
const WebBanner = () => {
    return (
        <section className="relative w-full h-[80vh] min-h-[500px] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <img
                src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&q=80" // Replace with your own image
                alt="Hero background"
                className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Emerald overlay with slight transparency */}
            <div className="absolute inset-0 bg-emerald-900/40 mix-blend-multiply" />

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
                <span className="font-label-caps text-sm tracking-[0.2em] uppercase mb-4 block opacity-80">
                    Spring / Summer 2024
                </span>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
                    The Sculpture Collection
                </h1>
                <p className="text-base sm:text-lg md:text-xl mb-10 opacity-90 max-w-2xl mx-auto">
                    Discover refined, artisanal pieces crafted to endure – each one a statement of conscious elegance.
                </p>
                <button className="bg-white text-emerald-800 px-8 py-4 font-semibold tracking-widest hover:bg-emerald-700 hover:text-white transition-colors duration-500 shadow-lg">
                    EXPLORE NOW
                </button>
            </div>
        </section>
    );
};

export default WebBanner;