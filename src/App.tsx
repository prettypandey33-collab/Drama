import { useState, useEffect, useMemo, FormEvent } from 'react';
import { Heart, Search, Star, MessageSquare, Coffee, Instagram, Facebook, Twitter, Youtube, AlertCircle, Check, Send } from 'lucide-react';
import { DRAMAS_DATA } from './data';
import { Drama, Comment } from './types';

// Importing Custom Views & Sub-components
import SeoSnippet from './components/SeoSnippet';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedObsessed from './components/FeaturedObsessed';
import GenreChips from './components/GenreChips';
import LatestReviews from './components/LatestReviews';
import ReviewPage from './components/ReviewPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import WishlistPage from './components/WishlistPage';

// Default initial user comments to seed the blog nicely
const SEED_COMMENTS: Comment[] = [
  {
    id: 'comm-1',
    dramaSlug: 'lovely-runner-review',
    author: 'SunJaeObsessed_99',
    content: 'Literally crying at this review. "Sudden Shower" has been on repeat for three weeks now! Byeon Woo Seok and Kim Hye Yoon have the absolute best chemistry of 2024!',
    rating: 5,
    createdAt: '2026-06-10 14:32'
  },
  {
    id: 'comm-2',
    dramaSlug: 'lovely-runner-review',
    author: 'kdrama_cozy_cup',
    content: 'The time travel mechanics actually hold up surprisingly well because the emotional stakes are so high. Great review, very honest scores!',
    rating: 5,
    createdAt: '2026-06-11 01:15'
  },
  {
    id: 'comm-3',
    dramaSlug: 'hidden-love-review',
    author: 'PeachBao',
    content: 'Chen Zheyuan as Duan Jiaxu is the ultimate standard for romance leads! This drama is my ultimate comfort watch.',
    rating: 5,
    createdAt: '2026-06-08 09:44'
  }
];

export default function App() {
  // Routing States
  // 'home' | 'k-drama' | 'c-drama' | 'j-drama' | 'thai-lakorn' | 'about' | 'contact' | 'wishlist' | 'review'
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [activeReviewSlug, setActiveReviewSlug] = useState<string>('');

  // Search States
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Category Tag State
  const [activeGenre, setActiveGenre] = useState<string>('All');

  // Wishlist state (local storage backed)
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('cute_drama_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // Comments state (local storage backed)
  const [comments, setComments] = useState<Comment[]>(() => {
    const saved = localStorage.getItem('cute_drama_comments');
    return saved ? JSON.parse(saved) : SEED_COMMENTS;
  });

  // Newsletter email state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsSuccess, setNewsSuccess] = useState(false);

  // Sync wishlist to local storage
  useEffect(() => {
    localStorage.setItem('cute_drama_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Sync comments to local storage
  useEffect(() => {
    localStorage.setItem('cute_drama_comments', JSON.stringify(comments));
  }, [comments]);

  // Handle URL hash changes or back/forth clicks briefly to mimic routing
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/reviews/')) {
        const slug = hash.replace('#/reviews/', '');
        const exists = DRAMAS_DATA.find(d => d.slug === slug);
        if (exists) {
          setCurrentPage('review');
          setActiveReviewSlug(slug);
        }
      } else if (hash === '#/about') {
        setCurrentPage('about');
      } else if (hash === '#/contact') {
        setCurrentPage('contact');
      } else if (hash === '#/wishlist') {
        setCurrentPage('wishlist');
      } else if (hash === '#/k-drama') {
        setCurrentPage('k-drama');
      } else if (hash === '#/c-drama') {
        setCurrentPage('c-drama');
      } else if (hash === '#/j-drama') {
        setCurrentPage('j-drama');
      } else if (hash === '#/thai-lakorn') {
        setCurrentPage('thai-lakorn');
      } else {
        setCurrentPage('home');
      }
    };

    window.addEventListener('hashchange', handleHash);
    // Initial check
    handleHash();

    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleNavigate = (page: string, params?: any) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSearchQuery(''); // clear search on page switch
    setActiveGenre('All'); // reset filter

    if (page === 'review') {
      window.location.hash = `#/reviews/${params?.slug}`;
      setActiveReviewSlug(params?.slug || '');
    } else {
      window.location.hash = `#/${page}`;
    }
    setCurrentPage(page);
  };

  const handleToggleWishlist = (id: string) => {
    setWishlist(prev => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const handleAddComment = (newComm: Omit<Comment, 'id' | 'createdAt'>) => {
    const created: Comment = {
      ...newComm,
      id: `comm-${Date.now()}`,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setComments(prev => [created, ...prev]);
  };

  // Compute all unique genres from DRAMAS_DATA for filter pills
  const allGenresList = useMemo(() => {
    const genresSet = new Set<string>();
    DRAMAS_DATA.forEach(d => {
      d.genres.forEach(g => genresSet.add(g));
    });
    return ['All', ...Array.from(genresSet)];
  }, []);

  // Filter reviews for display based on current page filters, search text and active genre pill
  const filteredDramas = useMemo(() => {
    let list = [...DRAMAS_DATA];

    // Filter by Country depending on Navbar Routing
    if (currentPage === 'k-drama') {
      list = list.filter(d => d.country === 'K-Drama');
    } else if (currentPage === 'c-drama') {
      list = list.filter(d => d.country === 'C-Drama');
    } else if (currentPage === 'j-drama') {
      list = list.filter(d => d.country === 'J-Drama');
    } else if (currentPage === 'thai-lakorn') {
      list = list.filter(d => d.country === 'Thai Lakorn');
    }

    // Filter by genre chips
    if (activeGenre !== 'All') {
      list = list.filter(d => d.genres.includes(activeGenre));
    }

    // Filter by Live Search Bar Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(d => 
        d.title.toLowerCase().includes(q) ||
        d.synopsis.toLowerCase().includes(q) ||
        d.genres.some(g => g.toLowerCase().includes(q)) ||
        d.cast.some(c => c.toLowerCase().includes(q)) ||
        (d.country && d.country.toLowerCase().includes(q))
      );
    }

    return list;
  }, [currentPage, activeGenre, searchQuery]);

  // Find active drama detail
  const currentDramaDetail = useMemo(() => {
    return DRAMAS_DATA.find(d => d.slug === activeReviewSlug);
  }, [activeReviewSlug]);

  // Handles smooth scroll down to reviews grid on explore click
  const handleScrollToGrid = () => {
    const el = document.getElementById('reviews-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsSuccess(true);
    setTimeout(() => {
      setNewsletterEmail('');
      setNewsSuccess(false);
    }, 4000);
  };

  // Dynamic values depending on current screen for metadata
  const currentSeoTitle = useMemo(() => {
    switch (currentPage) {
      case 'k-drama': return 'Best Korean K-Dramas Reviews';
      case 'c-drama': return 'Top Chinese C-Dramas Reviews';
      case 'j-drama': return 'Cozy Japanese J-Dramas Reviews';
      case 'thai-lakorn': return 'Thrilling Thai Lakorns Reviews';
      case 'about': return 'About Us - Mochi Bean';
      case 'contact': return 'Contact - Write us a Letter';
      case 'wishlist': return 'My Bookmarked Drama Catalog';
      case 'review': return currentDramaDetail ? currentDramaDetail.title : 'Details';
      default: return 'Cute Drama - Cozy Asian Drama Reviews';
    }
  }, [currentPage, currentDramaDetail]);

  const currentSeoDesc = useMemo(() => {
    if (currentPage === 'review' && currentDramaDetail) {
      return currentDramaDetail.excerpt;
    }
    return 'Your ultimate immersive guide to K-Dramas, C-Dramas, J-Dramas and Thai Lakorn. Complete layout, honest scores, comments and wishlist markers!';
  }, [currentPage, currentDramaDetail]);

  return (
    <div className="bg-[#FAF7F2] min-h-screen flex flex-col justify-between selection:bg-brand-pink/20 selection:text-brand-charcoal text-brand-charcoal font-sans" id="app-root">
      
      {/* 1. SEO Structured Schema Injector */}
      <SeoSnippet
        title={currentSeoTitle}
        description={currentSeoDesc}
        drama={currentPage === 'review' ? currentDramaDetail : undefined}
        type={currentPage === 'review' ? 'review' : currentPage === 'home' ? 'website' : 'archive'}
        slug={currentPage === 'review' ? activeReviewSlug : undefined}
      />

      {/* Top Banner Alert Bar */}
      <div className="bg-brand-charcoal text-white text-xs py-2 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center flex-wrap gap-2 font-medium">
          <p className="flex items-center gap-1">
            <Coffee className="w-3.5 h-3.5 text-brand-pink fill-brand-pink" />
            <span>Welcome to Cute Drama – Your Cozy, Honest Fandom Cafeteria!</span>
          </p>
          <div className="flex items-center gap-3">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-pink transition-colors"><Facebook className="w-3.5 h-3.5" /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-pink transition-colors"><Instagram className="w-3.5 h-3.5" /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-pink transition-colors"><Twitter className="w-3.5 h-3.5" /></a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-pink transition-colors"><Youtube className="w-3.5 h-3.5" /></a>
          </div>
        </div>
      </div>

      {/* 2. Navigation Control Header */}
      <Navbar
        onNavigate={(p, pm) => handleNavigate(p, pm)}
        currentPage={currentPage}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        wishlistCount={wishlist.length}
      />

      {/* Main Core View Area */}
      <main className="flex-1">

        {/* SEARCH OVERLAY RESULTS (If active searchQuery input exists) */}
        {searchQuery.trim() && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
            <div className="bg-white border border-brand-pink/30 rounded-3xl p-6 sm:p-10 shadow-xs mb-8">
              <div className="flex justify-between items-center border-b border-brand-pink/15 pb-4 mb-6">
                <div>
                  <h2 className="font-serif text-2xl font-black text-brand-charcoal">
                    Live Search Results for "{searchQuery}"
                  </h2>
                  <p className="text-xs text-brand-charcoal/50 mt-1">
                    Instant fuzzy search results found across titles, countries, synopsis and cast
                  </p>
                </div>
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-4 py-1.5 bg-brand-pink/10 hover:bg-brand-pink text-brand-pink hover:text-white rounded-full text-xs font-bold transition-colors cursor-pointer"
                >
                  Clear Search
                </button>
              </div>

              {filteredDramas.length === 0 ? (
                <div className="text-center py-12">
                  <p className="font-serif text-lg text-brand-charcoal/70 italic">
                    We crawled the whole cottage file chest but couldn't find any results!
                  </p>
                  <p className="text-xs text-brand-charcoal/40 mt-1">
                    Try checking spelling or trying another keyword like "lovely" or "love".
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredDramas.map((result) => (
                    <div
                      key={result.id}
                      onClick={() => handleNavigate('review', { slug: result.slug })}
                      className="bg-[#FAF7F2] p-4 rounded-2xl border border-brand-pink/20 hover:border-brand-pink/40 flex gap-4 transition-all cursor-pointer group"
                    >
                      <img
                        src={result.posterUrl}
                        alt={result.title}
                        className="w-16 h-24 object-cover rounded-xl border border-brand-pink/10 shadow-3xs shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex flex-col justify-between overflow-hidden">
                        <div>
                          <span className="text-[10px] font-bold text-brand-peach uppercase block">
                            {result.country}
                          </span>
                          <h4 className="font-serif text-sm font-bold text-brand-charcoal group-hover:text-brand-pink transition-colors line-clamp-2">
                            {result.title}
                          </h4>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-brand-charcoal/65">
                          <Star className="w-3.5 h-3.5 fill-brand-peach text-brand-peach" />
                          <span>{result.rating}</span>
                          <span>•</span>
                          <span>{result.year}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* CONDITIONAL PAGES CONTAINER */}
        <div style={{ display: searchQuery.trim() ? 'none' : 'block' }}>

          {/* HOME VIEWS COLLATERAL */}
          {currentPage === 'home' && (
            <div className="animate-fadeIn">
              <Hero
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onExploreClick={handleScrollToGrid}
              />

              <FeaturedObsessed
                dramas={DRAMAS_DATA}
                onReadReview={(slug) => handleNavigate('review', { slug })}
                onToggleWishlist={handleToggleWishlist}
                wishlist={wishlist}
              />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="bg-brand-pink/10 h-px w-full" />
              </div>

              {/* TWO COLUMN CONTENT ARCHITECTURE WITH INTEGRATED SIDEBAR */}
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 py-8">
                
                {/* Left side: Main Reviews List */}
                <div className="lg:col-span-8">
                  <GenreChips
                    genres={allGenresList}
                    activeGenre={activeGenre}
                    onGenreSelect={setActiveGenre}
                  />

                  <LatestReviews
                    dramas={filteredDramas}
                    onReadReview={(slug) => handleNavigate('review', { slug })}
                    onToggleWishlist={handleToggleWishlist}
                    wishlist={wishlist}
                  />
                </div>

                {/* Right side: Mockup Premium Sidebar */}
                <div className="lg:col-span-4 space-y-8 lg:mt-6">
                  
                  {/* Cozy Search box inside sidebar */}
                  <div className="bg-white p-6 rounded-3xl border border-brand-pink/15 shadow-xs">
                    <h3 className="font-serif text-lg font-bold text-brand-charcoal mb-3">
                      Search This Blog
                    </h3>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search notes & tea..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-4 py-2 border border-brand-pink/20 rounded-xl text-sm focus:outline-hidden text-brand-charcoal"
                      />
                      <Search className="w-4 h-4 text-brand-charcoal/40 absolute right-3 top-3" />
                    </div>
                  </div>

                  {/* Trending Dramas */}
                  <div className="bg-white p-6 rounded-3xl border border-brand-pink/15 shadow-xs">
                    <h3 className="font-serif text-lg font-bold text-brand-charcoal border-b border-brand-pink/10 pb-2.5 mb-4">
                      Trending Dramas
                    </h3>
                    
                    <div className="space-y-4">
                      {DRAMAS_DATA.slice(0, 4).map((trend, index) => (
                        <div
                          key={trend.id}
                          onClick={() => handleNavigate('review', { slug: trend.slug })}
                          className="flex items-center gap-3 cursor-pointer group"
                        >
                          <div className="w-6 h-6 rounded-full bg-brand-pink text-white text-[11px] font-black flex items-center justify-center shrink-0">
                            {index + 1}
                          </div>
                          <img
                            src={trend.posterUrl}
                            alt={trend.title}
                            className="w-10 h-14 object-cover rounded-md border border-brand-pink/5"
                            referrerPolicy="no-referrer"
                          />
                          <div className="min-w-0">
                            <h4 className="font-serif text-xs sm:text-sm font-extrabold text-brand-charcoal group-hover:text-brand-pink transition-colors truncate">
                              {trend.title}
                            </h4>
                            <p className="text-[10px] text-brand-charcoal/40 font-mono mt-0.5">{trend.country} • ★ {trend.rating}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Popular Reviews list exactly matching visual widget styles */}
                  <div className="bg-white p-6 rounded-3xl border border-brand-pink/15 shadow-xs">
                    <h3 className="font-serif text-lg font-bold text-brand-charcoal border-b border-brand-pink/10 pb-2.5 mb-4">
                      Popular Reviews
                    </h3>
                    
                    <div className="space-y-4">
                      {DRAMAS_DATA.slice().reverse().map((pop) => (
                        <div
                          key={pop.id}
                          onClick={() => handleNavigate('review', { slug: pop.slug })}
                          className="flex gap-3 cursor-pointer group"
                        >
                          <img
                            src={pop.posterUrl}
                            alt={pop.title}
                            className="w-11 h-15 object-cover rounded-lg border border-brand-pink/10 shadow-3xs shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="min-w-0 flex flex-col justify-center">
                            <h4 className="font-serif text-xs font-bold text-brand-charcoal group-hover:text-brand-pink transition-colors line-clamp-2">
                              {pop.title}
                            </h4>
                            <div className="flex items-center gap-1.5 mt-1">
                              <Star className="w-3 h-3 fill-brand-peach text-brand-peach shrink-0" />
                              <span className="text-[10px] font-bold text-brand-charcoal">{pop.rating}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* AdSense Cute Sidebar ad simulation mockup styling */}
                  <div className="bg-brand-pink/5 border border-dashed border-brand-pink p-6 rounded-3xl text-center space-y-4 relative overflow-hidden">
                    <div className="absolute right-0 top-0 text-[8px] uppercase tracking-widest font-mono text-brand-pink/30 px-2 py-1 bg-white border-l border-b border-brand-pink/20">
                      Ad Space
                    </div>
                    <div>
                      <Coffee className="w-8 h-8 text-brand-pink/70 mx-auto animate-bounce mb-1" />
                      <h4 className="font-serif text-sm font-black text-brand-charcoal">Support Us on Patreon</h4>
                      <p className="text-[11px] text-brand-charcoal/60 mt-1 max-w-xs mx-auto leading-relaxed">
                        Treat Mochi to a sweet matcha boba! Unlock ad-free reviews and customized bookmarks.
                      </p>
                    </div>
                    <button className="px-5 py-2 bg-brand-pink text-white text-[11px] font-bold rounded-full uppercase tracking-widest hover:bg-brand-pink/90 transition-all cursor-pointer">
                      Buy us a Coffee
                    </button>
                  </div>

                </div>

              </div>

            </div>
          )}

          {/* DYNAMIC CATEGORY VIEWS (K-Drama, C-Drama, J-Drama, Thai Lakorn layouts) */}
          {['k-drama', 'c-drama', 'j-drama', 'thai-lakorn'].includes(currentPage) && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn">
              
              {/* Category Page Title */}
              <div className="bg-white border border-brand-pink/15 rounded-3xl p-8 sm:p-12 shadow-xs mb-10">
                <div className="max-w-2xl">
                  <span className="text-xs font-bold text-brand-peach uppercase tracking-widest font-mono block mb-2">
                    Review Archives
                  </span>
                  <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-charcoal tracking-tight">
                    Best {currentPage === 'k-drama' ? 'Korean K-Dramas' : currentPage === 'c-drama' ? 'Chinese C-Dramas' : currentPage === 'j-drama' ? 'Japanese J-Dramas' : 'Thai Lakorns'} Reviews
                  </h1>
                  <p className="text-sm text-brand-charcoal/60 mt-2 font-sans leading-relaxed">
                    Browse handpicked reviews categorized beautifully. Filter out specific scores, plot structures, and find stream links instantly!
                  </p>
                </div>
              </div>

              {/* Grid content and tags */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-12">
                  <GenreChips
                    genres={allGenresList}
                    activeGenre={activeGenre}
                    onGenreSelect={setActiveGenre}
                  />

                  <LatestReviews
                    dramas={filteredDramas}
                    onReadReview={(slug) => handleNavigate('review', { slug })}
                    onToggleWishlist={handleToggleWishlist}
                    wishlist={wishlist}
                  />
                </div>
              </div>

            </div>
          )}

          {/* SINGLE POST REVIEW DETAILS PAGE */}
          {currentPage === 'review' && currentDramaDetail && (
            <div className="animate-fadeIn">
              <ReviewPage
                drama={currentDramaDetail}
                dramas={DRAMAS_DATA}
                onBack={() => {
                  window.history.back(); // safely use navigation history fallback
                }}
                onReadReview={(slug) => handleNavigate('review', { slug })}
                onToggleWishlist={handleToggleWishlist}
                wishlist={wishlist}
                comments={comments}
                onAddComment={handleAddComment}
              />
            </div>
          )}

          {/* ABOUT PAGE */}
          {currentPage === 'about' && (
            <div className="animate-fadeIn">
              <AboutPage />
            </div>
          )}

          {/* CONTACT PAGE */}
          {currentPage === 'contact' && (
            <div className="animate-fadeIn">
              <ContactPage />
            </div>
          )}

          {/* WISHLIST PAGE */}
          {currentPage === 'wishlist' && (
            <div className="animate-fadeIn">
              <WishlistPage
                dramas={DRAMAS_DATA}
                wishlist={wishlist}
                onReadReview={(slug) => handleNavigate('review', { slug })}
                onRemoveFromWishlist={handleToggleWishlist}
                onExploreClick={() => handleNavigate('home')}
              />
            </div>
          )}

        </div>

      </main>

      {/* 3. Global Newsletter Banner */}
      <section className="bg-white border-t border-brand-pink/20 py-16 px-4" id="newsletter-section">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Coffee className="w-10 h-10 text-brand-peach mx-auto animate-pulse" />
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-brand-charcoal">
            Get Cozy Updates in Your Inbox
          </h2>
          <p className="text-sm sm:text-base text-brand-charcoal/60 max-w-md mx-auto leading-relaxed">
            No spam, we promise. Only warm tea, honest star verdicts, and lists of green-flag characters once a week.
          </p>

          {newsSuccess ? (
            <div className="max-w-md mx-auto p-4 bg-green-50 text-green-700 rounded-2xl text-xs font-semibold flex items-center justify-center gap-2 border border-green-200">
              <Check className="w-4 h-4 text-green-600" />
              <span>Sweet! You've joined the Cute Drama newsletter squad! ✨</span>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2 relative">
              <input
                type="email"
                required
                placeholder="cozy@watcher.com"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 px-5 py-3/5 bg-[#FAF7F2] border border-brand-pink/30 rounded-full text-brand-charcoal placeholder-brand-charcoal/40 text-sm focus:outline-hidden focus:ring-1 focus:ring-brand-pink"
              />
              <button
                type="submit"
                className="px-6 py-3.5 bg-brand-pink hover:bg-brand-pink/90 text-white rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer shadow-xs whitespace-nowrap"
              >
                Join Tea-Squad
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 4. Global Footer Design Block */}
      <footer className="bg-brand-charcoal text-white/90 pt-16 pb-12 border-t border-brand-pink/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Column 1: Cute Logo Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-brand-pink rounded-full flex items-center justify-center">
                <Coffee className="w-4 h-4 text-white" />
              </div>
              <span className="font-serif font-bold text-xl tracking-tight text-white">
                Cute Drama
              </span>
            </div>
            <p className="text-xs text-white/60 leading-relaxed font-sans">
              Your ultimate cozy cafe corner dedicated to deep-dives, honest reviews, visual highlight scores, and legal watch logs for Asian Dramas.
            </p>
            <div className="flex items-center gap-2 pt-2 text-white/40">
              <Heart className="w-3.5 h-3.5 text-brand-pink fill-brand-pink" />
              <span className="text-[10px] font-mono">Curated by the global Asian drama family.</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-widest mb-4">
              Quick Navigation
            </h4>
            <div className="flex flex-col space-y-2 text-xs">
              <button onClick={() => handleNavigate('home')} className="hover:text-brand-pink text-left focus:outline-hidden cursor-pointer">Blog Home</button>
              <button onClick={() => handleNavigate('about')} className="hover:text-brand-pink text-left focus:outline-hidden cursor-pointer">About 'Mochi Bean'</button>
              <button onClick={() => handleNavigate('contact')} className="hover:text-brand-pink text-left focus:outline-hidden cursor-pointer">Send Suggestion / Contact</button>
              <button onClick={() => handleNavigate('wishlist')} className="hover:text-brand-pink text-left focus:outline-hidden cursor-pointer">My Bookmarked Wishlist</button>
            </div>
          </div>

          {/* Column 3: Category Archives */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-widest mb-4">
              Review Archives
            </h4>
            <div className="flex flex-col space-y-2 text-xs">
              <button onClick={() => handleNavigate('k-drama')} className="hover:text-brand-pink text-left focus:outline-hidden cursor-pointer">Korean K-Dramas</button>
              <button onClick={() => handleNavigate('c-drama')} className="hover:text-brand-pink text-left focus:outline-hidden cursor-pointer">Chinese C-Dramas</button>
              <button onClick={() => handleNavigate('j-drama')} className="hover:text-brand-pink text-left focus:outline-hidden cursor-pointer">Japanese J-Dramas</button>
              <button onClick={() => handleNavigate('thai-lakorn')} className="hover:text-brand-pink text-left focus:outline-hidden cursor-pointer">Thai Lakorns</button>
            </div>
          </div>

          {/* Column 4: Legals / Disclaimer */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-widest">
              Fair Use Disclaimer
            </h4>
            <p className="text-[11px] text-white/50 leading-relaxed font-sans">
              All posters, images, and character quotes are copyrights of their respective broadcasters (tvN, Netflix, Hunan TV, etc.). We host reviews strictly under educational, informational fair use parameters.
            </p>
          </div>

        </div>

        {/* Outer credit line */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 mt-10 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© 2026 Cute Drama. All Rights Reserved. Happy tea drinking! 🍵</p>
          <p className="flex items-center gap-1 font-mono">
            <span>Designed with</span>
            <Heart className="w-3.5 h-3.5 text-brand-pink fill-brand-pink" />
            <span>for drama lovers everywhere.</span>
          </p>
        </div>
      </footer>

    </div>
  );
}
