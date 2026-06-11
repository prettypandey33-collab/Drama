import { useState, useMemo } from 'react';
import { Star, Heart, Calendar, ArrowRight, SlidersHorizontal } from 'lucide-react';
import { Drama } from '../types';

interface LatestReviewsProps {
  dramas: Drama[];
  onReadReview: (slug: string) => void;
  onToggleWishlist: (id: string) => void;
  wishlist: string[];
}

export default function LatestReviews({
  dramas,
  onReadReview,
  onToggleWishlist,
  wishlist
}: LatestReviewsProps) {
  // Filter States
  const [selectedCountry, setSelectedCountry] = useState<string>('All');
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('newest'); // 'newest' | 'highest-rating' | 'alphabetical'
  const [visibleCount, setVisibleCount] = useState<number>(3); // "Load More" dynamic pagination
  const [showFilters, setShowFilters] = useState<boolean>(false);

  // Compute countries available
  const countries = useMemo(() => {
    const list = new Set(dramas.map(d => d.country));
    return ['All', ...Array.from(list)];
  }, [dramas]);

  // Filtered and Sorted list
  const processedDramas = useMemo(() => {
    let list = [...dramas];

    // Country Filter
    if (selectedCountry !== 'All') {
      list = list.filter(d => d.country === selectedCountry);
    }

    // Min Rating Filter
    if (minRating > 0) {
      list = list.filter(d => d.rating >= minRating);
    }

    // Sort order
    if (sortBy === 'newest') {
      list.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
    } else if (sortBy === 'highest-rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'alphabetical') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }

    return list;
  }, [dramas, selectedCountry, minRating, sortBy]);

  // Load More logic
  const paginatedDramas = useMemo(() => {
    return processedDramas.slice(0, visibleCount);
  }, [processedDramas, visibleCount]);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 3);
  };

  const getCountryColor = (c: string) => {
    switch (c) {
      case 'K-Drama': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'C-Drama': return 'bg-cyan-100 text-cyan-700 border-cyan-200';
      case 'J-Drama': return 'bg-pink-100 text-pink-700 border-pink-200';
      case 'Thai Lakorn': return 'bg-teal-100 text-teal-700 border-teal-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="reviews-section">
      
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="h-6 w-1 bg-brand-pink rounded-full" />
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-brand-charcoal tracking-tight">
              Latest Cozy Reviews
            </h2>
          </div>
          <p className="text-sm text-brand-charcoal/60">
            Updated weekly by our expert drama tea-readers. Explore honest feedback below.
          </p>
        </div>

        {/* Filter Toggle Trigger */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider border transition-all cursor-pointer ${
            showFilters || selectedCountry !== 'All' || minRating > 0
              ? 'bg-brand-pink text-white border-brand-pink'
              : 'bg-white text-brand-charcoal border-brand-pink/20 hover:border-brand-pink/35'
          }`}
          id="filter-toggle"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Filters & Sort</span>
        </button>
      </div>

      {/* Advanced Filter Dashboard Slide */}
      {showFilters && (
        <div className="mb-8 p-6 bg-white border border-brand-pink/25 rounded-2xl shadow-xs grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
          {/* Country Selection */}
          <div>
            <label className="block text-xs uppercase tracking-wider font-bold text-brand-charcoal/70 mb-2">
              Country Origin
            </label>
            <div className="flex flex-wrap gap-2">
              {countries.map(c => (
                <button
                  key={c}
                  onClick={() => setSelectedCountry(c)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                    selectedCountry === c
                      ? 'bg-brand-peach text-white'
                      : 'bg-brand-pink/5 hover:bg-brand-pink/10 text-brand-charcoal/80'
                  }`}
                  id={`filter-country-${c.toLowerCase()}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Star Threshold Selection */}
          <div>
            <label className="block text-xs uppercase tracking-wider font-bold text-brand-charcoal/70 mb-2">
              Minimum Rating
            </label>
            <div className="flex items-center gap-2">
              {[0, 4.5, 4.7, 4.8].map((score) => (
                <button
                  key={score}
                  onClick={() => setMinRating(score)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    minRating === score
                      ? 'bg-brand-sage text-white'
                      : 'bg-brand-pink/5 hover:bg-brand-pink/10 text-brand-charcoal'
                  }`}
                  id={`filter-score-${score}`}
                >
                  {score === 0 ? 'Any Rated' : `${score}⭐+`}
                </button>
              ))}
            </div>
          </div>

          {/* Order Sorting Selection */}
          <div>
            <label className="block text-xs uppercase tracking-wider font-bold text-brand-charcoal/70 mb-2">
              Order By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-1.5 bg-brand-pink/5 border border-brand-pink/15 rounded-lg text-xs font-semibold text-brand-charcoal focus:outline-hidden focus:ring-1 focus:ring-brand-pink"
              id="filter-sort-select"
            >
              <option value="newest">Latest Published</option>
              <option value="highest-rating">Rating: Highest to Lowest</option>
              <option value="alphabetical">Title (A - Z)</option>
            </select>
          </div>
        </div>
      )}

      {/* Grid List */}
      {processedDramas.length === 0 ? (
        <div className="text-center py-20 bg-white border border-brand-pink/15 rounded-3xl p-8">
          <p className="font-serif text-lg text-brand-charcoal/70 italic mb-2">
            No reviews found matching that specific filter tag combination.
          </p>
          <p className="text-xs text-brand-charcoal/50">
            Try adjusting your score filter or searching another keyword!
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedDramas.map((drama) => {
              const isBookmarked = wishlist.includes(drama.id);
              return (
                <div
                  key={drama.id}
                  className="bg-white rounded-2xl overflow-hidden border border-brand-pink/20 hover:border-brand-pink/40 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Top image panel */}
                  <div className="relative h-56 overflow-hidden group">
                    <img
                      src={drama.posterUrl}
                      alt={drama.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />
                    
                    {/* Country Badge */}
                    <span className={`absolute top-4 left-4 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full border ${getCountryColor(drama.country)}`}>
                      {drama.country}
                    </span>

                    {/* Bookmark Icon */}
                    <button
                      onClick={() => onToggleWishlist(drama.id)}
                      className="absolute top-4 right-4 p-2 bg-white/95 rounded-full shadow-sm text-brand-pink hover:bg-brand-pink hover:text-white transition-all cursor-pointer"
                      title={isBookmarked ? "Remove from wishlist" : "Add to wishlist"}
                      id={`list-wishlist-${drama.id}`}
                    >
                      <Heart className={`w-4 h-4 ${isBookmarked ? 'fill-brand-pink' : 'fill-transparent'}`} />
                    </button>

                    {/* Meta bar on image bottom */}
                    <div className="absolute bottom-4 left-4 text-white flex items-center gap-3 text-xs">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{drama.publishedAt}</span>
                      </div>
                      <span>•</span>
                      <span>{drama.episodes} Episodes</span>
                    </div>
                  </div>

                  {/* Body textual content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Rating details */}
                      <div className="flex items-center gap-1 mb-3 bg-brand-pink/5 w-fit px-2.5 py-0.5 rounded-md border border-brand-pink/10">
                        <Star className="w-3.5 h-3.5 fill-brand-peach text-brand-peach" />
                        <span className="text-xs font-bold text-brand-charcoal">{drama.rating}</span>
                        <span className="text-[10px] text-brand-charcoal/50">/ 5.0</span>
                      </div>

                      {/* Title heading */}
                      <h3
                        onClick={() => onReadReview(drama.slug)}
                        className="font-serif text-lg font-extrabold text-brand-charcoal hover:text-brand-pink transition-colors tracking-tight line-clamp-2 leading-tight mb-2 cursor-pointer"
                        id={`list-title-${drama.id}`}
                      >
                        {drama.title}
                      </h3>

                      {/* Post Excerpt excerpt */}
                      <p className="text-sm text-brand-charcoal/70 line-clamp-3 mb-4 leading-relaxed font-sans">
                        {drama.excerpt}
                      </p>

                      {/* Tag pill listing */}
                      <div className="flex flex-wrap gap-1.5 mb-4/5">
                        {drama.genres.slice(0, 3).map((g) => (
                          <span
                            key={g}
                            className="text-[10px] font-bold px-2 py-0.5 bg-brand-pink/5 border border-brand-pink/10 text-brand-charcoal/70 rounded-md"
                          >
                            {g}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action buttons footer */}
                    <div className="pt-4 border-t border-brand-pink/15 flex items-center justify-between mt-auto">
                      <div className="flex items-center gap-2">
                        <img
                          src={drama.author.avatar}
                          alt={drama.author.name}
                          className="w-7 h-7 rounded-full object-cover border border-brand-pink/20"
                          referrerPolicy="no-referrer"
                        />
                        <span className="text-xs text-brand-charcoal/60 font-medium">
                          By {drama.author.name}
                        </span>
                      </div>

                      <button
                        onClick={() => onReadReview(drama.slug)}
                        className="text-xs font-bold text-brand-pink hover:text-brand-peach flex items-center gap-1 group/btn cursor-pointer"
                        id={`list-read-btn-${drama.id}`}
                      >
                        <span>Full Review</span>
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

          {/* Dynamic AJAX load more option */}
          {processedDramas.length > visibleCount && (
            <div className="mt-12 text-center">
              <button
                onClick={handleLoadMore}
                className="px-8 py-3 bg-white hover:bg-brand-pink/5 hover:text-brand-pink border border-brand-pink text-brand-charcoal font-semibold rounded-full text-sm transition-all shadow-2xs hover:shadow-xs cursor-pointer"
                id="load-more-btn"
              >
                Load More Reviews (AJAX)
              </button>
            </div>
          )}
        </>
      )}

    </section>
  );
}
