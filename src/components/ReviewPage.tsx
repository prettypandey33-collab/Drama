import { useState, useMemo, FormEvent } from 'react';
import { Star, Heart, ArrowLeft, Bookmark, Share2, MessageSquare, Tv, ArrowRight, User } from 'lucide-react';
import { Drama, Comment } from '../types';

interface ReviewPageProps {
  drama: Drama;
  dramas: Drama[];
  onBack: () => void;
  onReadReview: (slug: string) => void;
  onToggleWishlist: (id: string) => void;
  wishlist: string[];
  comments: Comment[];
  onAddComment: (comment: Omit<Comment, 'id' | 'createdAt'>) => void;
}

export default function ReviewPage({
  drama,
  dramas,
  onBack,
  onReadReview,
  onToggleWishlist,
  wishlist,
  comments,
  onAddComment
}: ReviewPageProps) {
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentContent, setCommentContent] = useState('');
  const [commentRating, setCommentRating] = useState(5);
  const [successMsg, setSuccessMsg] = useState('');

  const isBookmarked = wishlist.includes(drama.id);

  // Filter similar dramas: same country or sharing genres
  const similarDramas = useMemo(() => {
    return dramas
      .filter((d) => d.id !== drama.id && (d.country === drama.country || d.genres.some((g) => drama.genres.includes(g))))
      .slice(0, 3);
  }, [drama, dramas]);

  // Filter comments for this drama
  const dramaComments = useMemo(() => {
    return comments.filter((c) => c.dramaSlug === drama.slug);
  }, [comments, drama.slug]);

  const handleSubmitComment = (e: FormEvent) => {
    e.preventDefault();
    if (!commentAuthor.trim() || !commentContent.trim()) return;

    onAddComment({
      dramaSlug: drama.slug,
      author: commentAuthor,
      content: commentContent,
      rating: commentRating
    });

    setCommentAuthor('');
    setCommentContent('');
    setCommentRating(5);
    setSuccessMsg('Thank you! Your cozy comment was posted successfully.');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleShare = () => {
    const shareUrl = window.location.href;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      alert('Review link copied to clipboard! Share it with translation & drama friends ✨');
    } else {
      alert(`Cute link to share: ${shareUrl}`);
    }
  };

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-8">
      {/* Editorial Content container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb Bar */}
        <div className="flex items-center justify-between text-xs font-mono mb-8 bg-white border border-brand-pink/15 px-4 py-2.5 rounded-xl text-brand-charcoal/60">
          <div className="flex items-center gap-1.5 flex-wrap">
            <button onClick={onBack} className="hover:text-brand-pink cursor-pointer">HOME</button>
            <span>/</span>
            <span className="uppercase text-brand-peach">{drama.country}</span>
            <span>/</span>
            <span className="truncate text-brand-charcoal font-semibold">{drama.title}</span>
          </div>

          <button
            onClick={onBack}
            className="flex items-center gap-1 hover:text-brand-pink border-l border-brand-pink/20 pl-3 font-semibold text-brand-pink tracking-tight cursor-pointer"
            id="review-back-top"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Go Back</span>
          </button>
        </div>

        {/* Cinematic Backdrop Hero Area */}
        <div className="relative rounded-3xl overflow-hidden shadow-xs border border-brand-pink/15 mb-10 h-64 sm:h-96 md:h-[420px] group">
          <img
            src={drama.bannerUrl}
            alt={drama.title}
            className="w-full h-full object-cover group-hover:scale-101 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 text-white max-w-4xl">
            <span className="inline-block px-3 py-1 bg-brand-pink text-white text-xs font-semibold rounded-full uppercase tracking-widest mb-3">
              {drama.country} Review
            </span>
            <h1 className="font-serif text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-2">
              {drama.title}
            </h1>
            <p className="text-xs sm:text-sm text-brand-pink/20 font-mono text-white/80">
              Published on {drama.publishedAt} • Reviewed by {drama.author.name}
            </p>
          </div>
        </div>

        {/* Columns Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT/RIGHT SIDEBAR: Metadata Info Box */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Poster Card Container */}
            <div className="bg-white rounded-3xl p-6 border border-brand-pink/15 shadow-xs flex flex-col items-center">
              <img
                src={drama.posterUrl}
                alt={drama.title}
                className="w-48 sm:w-56 h-auto object-cover rounded-2xl border border-brand-pink/10 shadow-xs mb-6 hover:scale-102 transition-transform duration-350"
                referrerPolicy="no-referrer"
              />
              
              <div className="w-full space-y-4">
                <div className="text-center">
                  <span className="text-xs uppercase font-semibold text-brand-charcoal/50">Cozy Star Rating</span>
                  <div className="flex items-center justify-center gap-1.5 mt-1">
                    <Star className="w-6 h-6 fill-brand-peach text-brand-peach" />
                    <span className="text-2xl font-black text-brand-charcoal">{drama.rating} / 5.0</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => onToggleWishlist(drama.id)}
                    className={`flex-1 py-3 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 border cursor-pointer ${
                      isBookmarked
                        ? 'bg-brand-pink border-brand-pink text-white'
                        : 'bg-white border-brand-pink text-brand-pink hover:bg-brand-pink/5'
                    }`}
                    id="review-bookmark-btn"
                  >
                    <Heart className={`w-[15px] h-[15px] ${isBookmarked ? 'fill-white' : ''}`} />
                    <span>{isBookmarked ? 'Bookmarked' : 'Add to Wishlist'}</span>
                  </button>

                  <button
                    onClick={handleShare}
                    className="p-3 border border-brand-pink/30 hover:bg-brand-pink/5 hover:border-brand-pink/50 text-brand-charcoal rounded-xl transition-all cursor-pointer"
                    title="Share this Review"
                    id="review-share-btn"
                  >
                    <Share2 className="w-4 h-4 text-brand-pink" />
                  </button>
                </div>
              </div>
            </div>

            {/* Drama Quick Wiki Table */}
            <div className="bg-white rounded-3xl p-6 border border-brand-pink/15 shadow-xs space-y-4">
              <h3 className="font-serif text-lg font-bold text-brand-charcoal border-b border-brand-pink/15 pb-2">
                Drama Wiki
              </h3>
              
              <div className="space-y-3.5 text-xs sm:text-sm">
                {drama.alternativeTitle && (
                  <div className="flex justify-between items-start gap-4">
                    <span className="text-brand-charcoal/50 font-medium whitespace-nowrap">Alt Title:</span>
                    <span className="text-right text-brand-charcoal font-semibold">{drama.alternativeTitle}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-brand-charcoal/50 font-medium">Episodes:</span>
                  <span className="text-brand-charcoal font-semibold">{drama.episodes}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-brand-charcoal/50 font-medium">Release Year:</span>
                  <span className="text-brand-charcoal font-semibold">{drama.year}</span>
                </div>
                {drama.director && (
                  <div className="flex justify-between items-start gap-4">
                    <span className="text-brand-charcoal/50 font-medium">Director:</span>
                    <span className="text-right text-brand-charcoal font-semibold">{drama.director}</span>
                  </div>
                )}
                <div className="flex justify-between items-start gap-4">
                  <span className="text-brand-charcoal/50 font-medium">Cast Roles:</span>
                  <span className="text-right text-brand-charcoal font-semibold line-clamp-2">{drama.cast.join(', ')}</span>
                </div>
              </div>

              {/* Streaming Platforms "Where to Watch" */}
              <div className="mt-6 pt-4 border-t border-brand-pink/15">
                <span className="block text-xs uppercase tracking-wider font-bold text-brand-charcoal/50 mb-3 flex items-center gap-1">
                  <Tv className="w-3.5 h-3.5 text-brand-peach" />
                  <span>Where To Watch Legally:</span>
                </span>
                <div className="flex flex-col gap-2">
                  {drama.whereToWatch.map((plat) => (
                    <a
                      key={plat.platform}
                      href={plat.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-4 py-2 bg-brand-pink/5 hover:bg-brand-pink/10 border border-brand-pink/15 rounded-xl text-xs font-semibold text-brand-charcoal hover:text-brand-pink transition-all"
                    >
                      <span>{plat.platform}</span>
                      <span className="text-[10px] text-brand-peach flex items-center font-bold">
                        Stream Link →
                      </span>
                    </a>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* MAIN COLUMN: Review highlights box & Editorial Body Content */}
          <div className="lg:col-span-8 space-y-8 bg-white p-6 sm:p-8 lg:p-10 rounded-3xl border border-brand-pink/15 shadow-xs">
            
            {/* Cozy Score Breakdown Box */}
            <div className="bg-[#FAF7F2] p-6 lg:p-8 rounded-2xl border border-brand-pink/20 shadow-2xs">
              <div className="flex items-center gap-2 mb-6 border-b border-brand-pink/15 pb-3">
                <div className="h-5 w-1 bg-brand-pink rounded-full" />
                <h3 className="font-serif text-lg font-extrabold text-brand-charcoal">
                  Cozy Review Highlights & Metrix
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Score bars block */}
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-brand-charcoal/80 mb-1">
                      <span>Plot Integration & Script</span>
                      <span className="font-mono">{drama.scores.plot.toFixed(1)} / 10</span>
                    </div>
                    <div className="h-2.5 w-full bg-brand-pink/10 rounded-full overflow-hidden border border-brand-pink/5">
                      <div className="h-full bg-brand-pink rounded-full transition-all duration-1000" style={{ width: `${drama.scores.plot * 10}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-brand-charcoal/80 mb-1">
                      <span>Acting & Swoon Chemistry</span>
                      <span className="font-mono">{drama.scores.acting.toFixed(1)} / 10</span>
                    </div>
                    <div className="h-2.5 w-full bg-brand-pink/10 rounded-full overflow-hidden border border-brand-pink/5">
                      <div className="h-full bg-brand-peach rounded-full transition-all duration-1000" style={{ width: `${drama.scores.acting * 10}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-brand-charcoal/80 mb-1">
                      <span>Soundtrack (OST) & Audio</span>
                      <span className="font-mono">{drama.scores.ost.toFixed(1)} / 10</span>
                    </div>
                    <div className="h-2.5 w-full bg-brand-pink/10 rounded-full overflow-hidden border border-brand-pink/5">
                      <div className="h-full bg-brand-sage rounded-full transition-all duration-1000" style={{ width: `${drama.scores.ost * 10}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-brand-charcoal/80 mb-1">
                      <span>Rewatch Cycle Value</span>
                      <span className="font-mono">{drama.scores.rewatchValue.toFixed(1)} / 10</span>
                    </div>
                    <div className="h-2.5 w-full bg-brand-pink/10 rounded-full overflow-hidden border border-brand-pink/5">
                      <div className="h-full bg-[#E59866] rounded-full transition-all duration-1000" style={{ width: `${drama.scores.rewatchValue * 10}%` }} />
                    </div>
                  </div>
                </div>

                {/* Explanatory summary text */}
                <div className="bg-white p-4 rounded-xl border border-brand-pink/10 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-brand-peach tracking-widest block mb-1 font-mono">
                      Reviewer Verdict
                    </span>
                    <p className="text-xs sm:text-sm text-brand-charcoal/70 font-sans italic leading-relaxed">
                      "With a combined weight average, this production represents one of the highly praised pieces of the season, excelling beautifully in visual narrative cohesion and audio-sensory payoffs."
                    </p>
                  </div>
                  <div className="pt-3 border-t border-brand-pink/10 flex items-center gap-2 mt-4 sm:mt-0">
                    <span className="h-2.5 w-2.5 rounded-full bg-brand-sage animate-ping" />
                    <span className="text-[10px] uppercase font-bold tracking-wider text-brand-sage">
                      Recommended Cozy Watch
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Editorial Review Body - Drop cap, quotes, structured styled HTML */}
            <article className="prose max-w-none text-brand-charcoal leading-relaxed font-sans text-[15px] sm:text-base selection:bg-brand-pink/20">
              
              {/* Introduction paragraph parsed - we will draw custom drop caps */}
              <div className="first-letter:text-5xl first-letter:font-serif first-letter:font-black first-letter:float-left first-letter:mr-3 first-letter:text-brand-pink first-letter:leading-[0.8] clear-none">
                {drama.reviewContent.split('\n\n')[0] && (
                  <p className="mb-6 font-medium text-brand-charcoal/90">
                    {drama.reviewContent.split('\n\n')[0].replace(/^###? .*\n?/, '')}
                  </p>
                )}
              </div>

              {/* Render rest of paragraphs formatting blockquotes & headers beautifully */}
              {drama.reviewContent.split('\n\n').slice(1).map((para, i) => {
                const trimmed = para.trim();

                // Check if heading
                if (trimmed.startsWith('###')) {
                  return (
                    <h2 key={i} className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-brand-charcoal mt-8 mb-4 border-b border-brand-pink/10 pb-1.5 flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 bg-brand-pink rounded-full shrink-0" />
                      {trimmed.replace(/^### /, '')}
                    </h2>
                  );
                }

                // Check if blockquote
                if (trimmed.startsWith('>')) {
                  return (
                    <blockquote key={i} className="my-6 pl-5 border-l-4 border-brand-peach italic font-serif text-base sm:text-lg text-brand-charcoal/80 bg-brand-cream/40 py-3 pr-4 rounded-r-xl">
                      {trimmed.replace(/^>\s*"/, '"')}
                    </blockquote>
                  );
                }

                // Normal paragraph rendering
                return (
                  <p key={i} className="mb-4 text-brand-charcoal/80">
                    {trimmed}
                  </p>
                );
              })}

            </article>

            {/* Writer bio widget */}
            <div className="mt-12 p-6 bg-brand-cream/35 border border-brand-pink/10 rounded-2xl flex flex-col sm:flex-row gap-4 items-center sm:items-start text-center sm:text-left">
              <img
                src={drama.author.avatar}
                alt={drama.author.name}
                className="w-14 h-14 rounded-full border border-brand-pink/30 object-cover"
                referrerPolicy="no-referrer"
              />
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-pink font-mono">
                  Written & Curated By
                </span>
                <h4 className="font-serif text-base font-bold text-brand-charcoal mt-0.5">
                  {drama.author.name}
                </h4>
                <p className="text-xs text-brand-charcoal/65 mt-1 font-sans">
                  {drama.author.bio}
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Dynamic Stateful Interactive Comments Area */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-brand-pink/15 shadow-xs mt-12">
          <div className="flex items-center gap-2 mb-8 border-b border-brand-pink/10 pb-4">
            <MessageSquare className="w-5 h-5 text-brand-pink" />
            <h3 className="font-serif text-xl sm:text-2xl font-extrabold text-brand-charcoal">
              Cozy Discussion ({dramaComments.length})
            </h3>
          </div>

          {/* List existing comments */}
          {dramaComments.length === 0 ? (
            <div className="text-center py-10 bg-brand-cream/20 rounded-2xl p-6 mb-8 border border-dashed border-brand-pink/20">
              <p className="font-serif text-sm text-brand-charcoal/65 italic">
                No cozy comments yet. Be the first to share your rating and favorite moments!
              </p>
            </div>
          ) : (
            <div className="space-y-6 mb-10 max-w-4xl">
              {dramaComments.map((comm) => (
                <div
                  key={comm.id}
                  className="bg-brand-cream/15 border border-brand-pink/10 rounded-2xl p-5 shadow-2xs hover:shadow-xs transition-shadow"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 bg-brand-pink/20 text-brand-pink rounded-full flex items-center justify-center font-bold text-sm">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-brand-charcoal">{comm.author}</span>
                        <p className="text-[10px] text-brand-charcoal/40 font-mono">{comm.createdAt}</p>
                      </div>
                    </div>

                    {comm.rating && (
                      <div className="flex items-center gap-0.5 px-2 py-0.5 bg-brand-peach/10 rounded-sm">
                        <Star className="w-3 h-3 fill-brand-peach text-brand-peach" />
                        <span className="text-xs font-bold text-brand-charcoal">{comm.rating} / 5</span>
                      </div>
                    )}
                  </div>

                  <p className="text-sm text-brand-charcoal/80 leading-relaxed font-sans pl-10.5">
                    {comm.content}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Add a Cozy Comment Form */}
          <div className="max-w-xl bg-brand-cream/10 border border-brand-pink/20 p-6 rounded-2xl">
            <h4 className="font-serif text-base font-bold text-brand-charcoal mb-4">
              Leave a Cozy Star Review
            </h4>

            {successMsg && (
              <div className="mb-4 p-3.5 bg-green-50 text-green-700 text-xs rounded-xl font-medium border border-green-200">
                {successMsg}
              </div>
            )}

            <form onSubmit={handleSubmitComment} className="space-y-4">
              
              {/* Star pick */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-brand-charcoal/60 mb-1.5 font-mono">
                  Your Rating Selection
                </label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setCommentRating(s)}
                      className="p-1 hover:scale-110 transition-transform focus:outline-hidden"
                      id={`comment-star-pick-${s}`}
                    >
                      <Star
                        className={`w-6 h-6 ${
                          s <= commentRating ? 'fill-brand-peach text-brand-peach' : 'text-brand-pink/25'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Author name inputs */}
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-xs font-bold text-brand-charcoal/60 mb-1">
                    Your Full Name / Nickname
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. DreamyWatcher"
                    value={commentAuthor}
                    onChange={(e) => setCommentAuthor(e.target.value)}
                    className="w-full px-4 py-2 text-sm bg-white border border-brand-pink/20 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-brand-pink"
                  />
                </div>
              </div>

              {/* Comment text area */}
              <div>
                <label className="block text-xs font-bold text-brand-charcoal/60 mb-1">
                  Cozy Message & Discussion Points
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="What did you think of the cinematography, the OST, or the ending? Tell the tea-readers!"
                  value={commentContent}
                  onChange={(e) => setCommentContent(e.target.value)}
                  className="w-full px-4 py-2 text-sm bg-white border border-brand-pink/20 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-brand-pink resize-y"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 bg-brand-pink hover:bg-brand-pink/90 text-white rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer"
                id="comment-submit"
              >
                Submit Discussion
              </button>

            </form>
          </div>
        </div>

        {/* Similar Suggestions Section */}
        {similarDramas.length > 0 && (
          <div className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-brand-pink/15 shadow-xs">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-charcoal mb-6 flex items-center gap-2">
              <span className="h-4 w-1 bg-brand-peach rounded-full" />
              <span>Similar Fandom Recs</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarDramas.map((simil) => (
                <div
                  key={simil.id}
                  onClick={() => onReadReview(simil.slug)}
                  className="bg-brand-cream/5 border border-brand-pink/15 rounded-2xl p-4 flex gap-3 hover:bg-brand-pink/[0.04] transition-all cursor-pointer group"
                >
                  <img
                    src={simil.posterUrl}
                    alt={simil.title}
                    className="w-16 h-22 object-cover rounded-xl border border-brand-pink/10 shadow-3xs shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex flex-col justify-between overflow-hidden">
                    <div>
                      <span className="text-[9px] uppercase font-bold tracking-widest text-brand-peach block mb-1">
                        {simil.country}
                      </span>
                      <h4 className="font-serif text-sm font-extrabold text-brand-charcoal line-clamp-2 group-hover:text-brand-pink transition-colors">
                        {simil.title}
                      </h4>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] font-mono text-brand-charcoal/50">
                      <span>★ {simil.rating}</span>
                      <span>•</span>
                      <span>{simil.year}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
