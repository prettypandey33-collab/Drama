import { Flame, Star, BookOpen, Skull, Sparkles, Smile, Hourglass, Heart, Sparkle } from 'lucide-react';

interface GenreChipsProps {
  genres: string[];
  activeGenre: string;
  onGenreSelect: (genre: string) => void;
}

export default function GenreChips({
  genres,
  activeGenre,
  onGenreSelect
}: GenreChipsProps) {
  // Map genre names to elegant helper icons
  const getGenreIcon = (g: string) => {
    switch (g.toLowerCase()) {
      case 'all':
        return <Flame className="w-3.5 h-3.5 text-brand-pink" />;
      case 'romance':
        return <Heart className="w-3.5 h-3.5 text-brand-peach fill-brand-peach/10" />;
      case 'historical':
        return <BookOpen className="w-3.5 h-3.5 text-brand-peach" />;
      case 'thriller':
        return <Skull className="w-3.5 h-3.5 text-brand-charcoal" />;
      case 'fantasy':
        return <Sparkles className="w-3.5 h-3.5 text-brand-pink fill-brand-pink/10" />;
      case 'comedy':
        return <Smile className="w-3.5 h-3.5 text-brand-peach" />;
      case 'time travel':
        return <Hourglass className="w-3.5 h-3.5 text-brand-sage" />;
      default:
        return <Sparkle className="w-3.5 h-3.5 text-brand-pink" />;
    }
  };

  return (
    <div className="py-6 overflow-x-auto scroller-hide max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2 pb-2">
        <span className="text-xs font-mono uppercase tracking-widest text-brand-charcoal/50 shrink-0 mr-2">
          Cozy Tag Filter:
        </span>
        {genres.map((g) => {
          const isActive = activeGenre === g;
          return (
            <button
              key={g}
              onClick={() => onGenreSelect(g)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium cursor-pointer tracking-wide border transition-all shrink-0 select-none ${
                isActive
                  ? 'bg-brand-pink border-brand-pink text-white shadow-xs'
                  : 'bg-white border-brand-pink/15 text-brand-charcoal hover:border-brand-pink/40 hover:bg-brand-pink/5'
              }`}
              id={`genre-pill-${g.replace(/\s+/g, '-').toLowerCase()}`}
            >
              {getGenreIcon(g)}
              <span>{g}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
