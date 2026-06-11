import { Heart, Star, ArrowRight, Trash } from 'lucide-react';
import { Drama } from '../types';

interface WishlistPageProps {
  dramas: Drama[];
  wishlist: string[];
  onReadReview: (slug: string) => void;
  onRemoveFromWishlist: (id: string) => void;
  onExploreClick: () => void;
}

export default function WishlistPage({
  dramas,
  wishlist,
  onReadReview,
  onRemoveFromWishlist,
  onExploreClick
}: WishlistPageProps) {
  // Filter bookmarked dramas
  const savedDramas = dramas.filter((d) => wishlist.includes(d.id));

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Wishlist Header Section */}
        <div className="flex items-center gap-3 border-b border-brand-pink/20 pb-4 mb-8">
          <Heart className="w-8 h-8 text-brand-pink fill-brand-pink" />
          <div>
            <h1 className="font-serif text-3xl font-extrabold text-brand-charcoal tracking-tight">
              My Cozy Wishlist
            </h1>
            <p className="text-xs text-brand-charcoal/50 font-sans uppercase tracking-wider font-mono mt-0.5">
              Saved reviews to read before bed ({savedDramas.length})
            </p>
          </div>
        </div>

        {/* Saved List container */}
        {savedDramas.length === 0 ? (
          <div className="text-center py-16 bg-white border border-brand-pink/15 rounded-3xl p-8 shadow-xs">
            <Heart className="w-12 h-12 text-brand-pink/20 mx-auto animate-pulse mb-4" />
            <h2 className="font-serif text-xl font-bold text-brand-charcoal mb-2">
              Your wishlist is looking a bit blank!
            </h2>
            <p className="text-sm text-brand-charcoal/60 max-w-sm mx-auto mb-6 leading-relaxed">
              Bookmark any sweet romance or thrilling historical drama while browsing, and you'll find them waiting for you here.
            </p>
            <button
              onClick={onExploreClick}
              className="px-6 py-2.5 bg-brand-pink hover:bg-brand-pink/95 text-white rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer"
              id="empty-wishlist-explore"
            >
              Start Exploring Reviews
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {savedDramas.map((saved) => (
              <div
                key={saved.id}
                className="bg-white border border-brand-pink/15 hover:border-brand-pink/35 hover:shadow-2xs rounded-3xl p-5 flex flex-col sm:flex-row gap-5 items-center justify-between transition-all"
              >
                <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start text-center sm:text-left">
                  <img
                    src={saved.posterUrl}
                    alt={saved.title}
                    className="w-20 h-28 object-cover rounded-xl border border-brand-pink/10 shadow-3xs"
                    referrerPolicy="no-referrer"
                  />
                  
                  <div className="space-y-1.5 py-1">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-brand-peach">
                      {saved.country}
                    </span>
                    <h3
                      onClick={() => onReadReview(saved.slug)}
                      className="font-serif text-lg font-extrabold text-brand-charcoal hover:text-brand-pink transition-colors tracking-tight line-clamp-1 cursor-pointer"
                    >
                      {saved.title}
                    </h3>
                    <div className="flex items-center justify-center sm:justify-start gap-1">
                      <Star className="w-3.5 h-3.5 fill-brand-peach text-brand-peach" />
                      <span className="text-xs font-bold text-brand-charcoal">{saved.rating}</span>
                      <span className="text-xs text-brand-charcoal/40">• {saved.year} • {saved.episodes} episodes</span>
                    </div>
                  </div>
                </div>

                {/* Right controls */}
                <div className="flex gap-2 w-full sm:w-auto mt-4 sm:mt-0">
                  <button
                    onClick={() => onRemoveFromWishlist(saved.id)}
                    className="p-3 border border-red-100 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl transition-all cursor-pointer"
                    title="Remove Bookmark"
                  >
                    <Trash className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onReadReview(saved.slug)}
                    className="flex-1 sm:flex-none px-5 py-2.5 bg-brand-charcoal hover:bg-brand-pink text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1 hover:translate-x-0.5 transition-all cursor-pointer"
                  >
                    <span>Read Review</span>
                    <ArrowRight className="w-4.5 h-4.5" />
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
