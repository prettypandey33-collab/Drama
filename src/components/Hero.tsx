import { Search, Sparkles } from 'lucide-react';

interface HeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onExploreClick: () => void;
}

export default function Hero({
  searchQuery,
  onSearchChange,
  onExploreClick
}: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-brand-cream py-16 sm:py-24 border-b border-brand-pink/15">
      {/* Decorative Pastel Bubbles/Blobs in Background */}
      <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-brand-pink/10 blur-3xl" />
      <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-brand-peach/15 blur-3xl animate-pulse" />
      <div className="absolute top-1/2 left-1/3 w-60 h-60 rounded-full bg-brand-sage/10 blur-2xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Cute Sparkly Greeting Tag */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-brand-pink/30 rounded-full text-brand-pink text-xs font-semibold uppercase tracking-widest shadow-2xs mb-6 animate-bounce">
          <Sparkles className="w-3.5 h-3.5 fill-brand-pink/10" />
          <span>Fandom Cafeteria & Co.</span>
        </div>

        {/* Elegant Serif Title & Logo Tagline */}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-extrabold text-brand-charcoal tracking-tight max-w-3xl mx-auto leading-tight">
          Your cozy corner for <span className="text-brand-pink italic drop-shadow-xs">honest</span> Asian drama reviews.
        </h1>

        <p className="mt-4 text-base sm:text-lg text-brand-charcoal/70 max-w-2xl mx-auto font-sans leading-relaxed">
          Sip some green tea while we dive deep into K-Dramas, C-Dramas, J-Dramas, and Lakorns. No sugar-coating, just pure love, laughter, and starry-eyed obsession.
        </p>

        {/* Hero Interactive Search Bar */}
        <div className="mt-8 max-w-lg mx-auto relative group">
          <div className="absolute inset-0 bg-brand-pink/20 rounded-full blur-md opacity-70 group-hover:opacity-100 transition-opacity" />
          <div className="relative flex items-center">
            <input
              type="text"
              placeholder="Search by title, genre, actor, or country..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full px-6 py-4 pl-12 bg-white rounded-full border border-brand-pink/30 text-brand-charcoal placeholder-brand-charcoal/50 text-sm sm:text-base focus:outline-hidden focus:ring-2 focus:ring-brand-pink/40 shadow-xs"
              id="hero-search-input"
            />
            <Search className="w-5 h-5 text-brand-charcoal/40 absolute left-4.5" />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button
            onClick={onExploreClick}
            className="px-8 py-3.5 bg-brand-pink text-white rounded-full font-semibold hover:bg-brand-pink/90 hover:scale-102 transition-all cursor-pointer shadow-md shadow-brand-pink/15 flex items-center gap-2"
            id="hero-explore-btn"
          >
            Explore Reviews
          </button>
          
          <a
            href="#newsletter-section"
            className="px-8 py-3.5 bg-white text-brand-charcoal border border-brand-pink/30 rounded-full font-medium hover:bg-brand-pink/5 hover:text-brand-pink transition-all text-sm flex items-center gap-1"
          >
            Join Newsletter
          </a>
        </div>

        {/* Quick Highlights / Mini Carousel Ticker Indicators */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-xs font-mono text-brand-charcoal/60">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-brand-pink animate-ping" />
            <span>Currently Reviewing: <strong>Lovely Runner</strong></span>
          </div>
          <div className="hidden sm:block text-brand-pink/30">•</div>
          <div>5-Star Rating System</div>
          <div className="hidden sm:block text-brand-pink/30">•</div>
          <div>100% Honest Insights</div>
        </div>

      </div>
    </div>
  );
}
