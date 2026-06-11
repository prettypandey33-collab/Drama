import { Heart, Star, Calendar, MessageSquare, ArrowRight } from 'lucide-react';
import { Drama } from '../types';

interface FeaturedObsessedProps {
  dramas: Drama[];
  onReadReview: (slug: string) => void;
  onToggleWishlist: (id: string) => void;
  wishlist: string[];
}

export default function FeaturedObsessed({
  dramas,
  onReadReview,
  onToggleWishlist,
  wishlist
}: FeaturedObsessedProps) {
  // Find the drama marked isObsessed, or fallback to first featured
  const obsessed = dramas.find(d => d.isObsessed) || dramas[0];
  const features = dramas.filter(d => d.isFeatured && d.id !== obsessed.id);

  if (!obsessed) return null;

  const isObsessedBookmarked = wishlist.includes(obsessed.id);

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Headline */}
      <div className="flex items-center gap-2 mb-8">
        <div className="h-6 w-1 bg-brand-peach rounded-full" />
        <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-brand-charcoal tracking-tight">
          Currently Obsessed
        </h2>
        <span className="text-xs font-mono px-2.5 py-0.5 bg-brand-peach/10 text-brand-peach font-semibold rounded-full uppercase tracking-wider">
          Daily Pick
        </span>
      </div>

      {/* Main Obsessed Bento Grid / Hero Card */}
      <div className="relative bg-white rounded-3xl overflow-hidden shadow-xs border border-brand-pink/20 hover:border-brand-pink/40 hover:shadow-md transition-all duration-300">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Column: Rich Cinematic Still / Poster Box */}
          <div className="lg:col-span-7 relative h-64 sm:h-96 lg:h-auto min-h-[300px] overflow-hidden group">
            <img
              src={obsessed.bannerUrl}
              alt={obsessed.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/45 to-transparent" />
            
            {/* Country Badge */}
            <span className="absolute top-4 left-4 inline-flex items-center px-3 py-1 bg-brand-peach text-white text-xs font-semibold rounded-full uppercase tracking-wider shadow-sm z-10">
              {obsessed.country}
            </span>

            {/* Float details */}
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-pink/90 mb-2">
                <span>Episodes: {obsessed.episodes}</span>
                <span>•</span>
                <span>Year: {obsessed.year}</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight mb-2 text-white">
                {obsessed.title}
              </h3>
              <p className="text-sm text-white/80 line-clamp-2 max-w-xl font-sans">
                {obsessed.synopsis}
              </p>
            </div>
          </div>

          {/* Right Column: Mini Score, Editorial View & Hook */}
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white">
            <div>
              {/* Stars & Category info */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1 bg-brand-pink/10 px-3 py-1 rounded-full border border-brand-pink/10">
                  <Star className="w-4 h-4 fill-brand-peach text-brand-peach" />
                  <span className="text-sm font-bold text-brand-charcoal">{obsessed.rating}</span>
                  <span className="text-xs text-brand-charcoal/50">/ 5</span>
                </div>
                
                {/* Wishlist Button */}
                <button
                  onClick={() => onToggleWishlist(obsessed.id)}
                  className="p-2 text-brand-pink hover:bg-brand-pink/10 rounded-full transition-colors focus:outline-hidden"
                  title={isObsessedBookmarked ? "Remove from Bookmarks" : "Bookmark for Later"}
                  id={`obsessed-wishlist-${obsessed.id}`}
                >
                  <Heart className={`w-[22px] h-[22px] ${isObsessedBookmarked ? 'fill-brand-pink' : 'fill-transparent'}`} />
                </button>
              </div>

              {/* Hook Statement */}
              <span className="text-xs uppercase font-bold tracking-widest text-brand-sage font-mono block mb-2">
                Our Editorial Stance
              </span>
              <p className="font-serif text-lg sm:text-xl font-medium text-brand-charcoal italic leading-relaxed mb-4">
                "{obsessed.excerpt}"
              </p>

              {/* Progress Bar Grid (Plot, Acting, OST, Rewatch) */}
              <div className="space-y-3 my-6">
                <div>
                  <div className="flex justify-between text-xs font-medium text-brand-charcoal/80 mb-1">
                    <span>Plot & Storytelling</span>
                    <span className="font-mono">{obsessed.scores.plot.toFixed(1)}/10</span>
                  </div>
                  <div className="h-1.5 w-full bg-brand-pink/10 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-pink rounded-full transition-all duration-1000" style={{ width: `${obsessed.scores.plot * 10}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium text-brand-charcoal/80 mb-1">
                    <span>Acting & Chemistry</span>
                    <span className="font-mono">{obsessed.scores.acting.toFixed(1)}/10</span>
                  </div>
                  <div className="h-1.5 w-full bg-brand-pink/10 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-peach rounded-full transition-all duration-1000" style={{ width: `${obsessed.scores.acting * 10}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium text-brand-charcoal/80 mb-1">
                    <span>Soundtrack (OST)</span>
                    <span className="font-mono">{obsessed.scores.ost.toFixed(1)}/10</span>
                  </div>
                  <div className="h-1.5 w-full bg-brand-pink/10 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-sage rounded-full transition-all duration-1000" style={{ width: `${obsessed.scores.ost * 10}%` }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Read Button & Author info */}
            <div className="mt-6 pt-6 border-t border-brand-pink/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={obsessed.author.avatar}
                  alt={obsessed.author.name}
                  className="w-10 h-10 rounded-full border border-brand-pink/35 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className="text-xs font-semibold text-brand-charcoal">Reviewed by {obsessed.author.name}</p>
                  <p className="text-[10px] text-brand-charcoal/50">Mochi Cafe Editor</p>
                </div>
              </div>

              <button
                onClick={() => onReadReview(obsessed.slug)}
                className="px-6 py-2.5 bg-brand-charcoal hover:bg-brand-pink text-white rounded-full text-sm font-semibold flex items-center gap-1.5 transition-all group/btn hover:translate-x-1 cursor-pointer"
                id="obsessed-read-btn"
              >
                <span>Read Full Review</span>
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* Subtle Carousel / Row of Other Featured Items */}
      {features.length > 0 && (
        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-lg font-bold text-brand-charcoal/80 tracking-tight">
              Highly Recommended Picks
            </h3>
            <div className="h-px flex-1 bg-brand-pink/20 mx-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feat) => {
              const isFeatBookmarked = wishlist.includes(feat.id);
              return (
                <div
                  key={feat.id}
                  className="bg-white rounded-2xl p-5 border border-brand-pink/15 hover:border-brand-pink/30 hover:shadow-xs transition-all flex gap-4"
                >
                  <img
                    src={feat.posterUrl}
                    alt={feat.title}
                    className="w-24 h-32 object-cover rounded-xl shadow-xs border border-brand-pink/10 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  
                  <div className="flex flex-col justify-between flex-1 min-w-0">
                    <div>
                      <div className="flex justify-between items-start gap-2 mb-1">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-brand-peach">
                          {feat.country}
                        </span>
                        
                        <button
                          onClick={() => onToggleWishlist(feat.id)}
                          className="p-1 text-brand-pink hover:bg-brand-pink/5 rounded-full transition-colors"
                          id={`feat-wishlist-${feat.id}`}
                        >
                          <Heart className={`w-4 h-4 ${isFeatBookmarked ? 'fill-brand-pink' : 'fill-transparent'}`} />
                        </button>
                      </div>

                      <h4
                        onClick={() => onReadReview(feat.slug)}
                        className="font-serif text-base font-bold text-brand-charcoal hover:text-brand-pink transition-colors line-clamp-2 cursor-pointer"
                        id={`feat-title-${feat.id}`}
                      >
                        {feat.title}
                      </h4>
                      
                      <div className="flex items-center gap-1.5 mt-1.5">
                        <div className="flex text-brand-peach">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < Math.floor(feat.rating) ? 'fill-brand-peach' : 'text-brand-pink/20'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs font-semibold text-brand-charcoal/70">{feat.rating}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <span className="text-[11px] text-brand-charcoal/50 font-mono">
                        {feat.year} • {feat.episodes} eps
                      </span>

                      <button
                        onClick={() => onReadReview(feat.slug)}
                        className="text-xs font-semibold text-brand-pink hover:text-brand-peach flex items-center gap-0.5 cursor-pointer"
                        id={`feat-read-${feat.id}`}
                      >
                        <span>Review</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
