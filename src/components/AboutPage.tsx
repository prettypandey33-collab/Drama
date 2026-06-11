import { Heart, Coffee, Star, Award, Sparkles, Send } from 'lucide-react';

export default function AboutPage() {
  const favoriteDramas = [
    { title: 'Lovely Runner (2024)', reason: 'Transcendent depiction of fated time-travel love and emotional healing.' },
    { title: 'Hidden Love (2023)', reason: 'Pure cozy comfort, sweet green flag values, and impeccable sibling chemistry.' },
    { title: 'Love Between Fairy and Devil (2022)', reason: 'Epic visuals, ultimate redemption arc, and unmatched Dylan Wang magic.' }
  ];

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-brand-pink/20 overflow-hidden shadow-xs">
        
        {/* Banner */}
        <div className="h-44 bg-linear-to-r from-brand-pink/30 via-brand-pink/15 to-brand-peach/25 relative flex items-center justify-center">
          <div className="absolute top-4 left-4 flex gap-1.5 font-mono text-[10px] uppercase font-bold text-brand-charcoal/40">
            <span>COZY BLOGGER</span>
            <span>•</span>
            <span>EST. 2023</span>
          </div>
          <div className="text-center">
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-charcoal tracking-tight">
              Behind the Tea Cup
            </h1>
            <p className="text-xs text-brand-charcoal/60 mt-1 uppercase tracking-widest font-mono">
              The Story of Cute Drama
            </p>
          </div>
        </div>

        {/* Content Box */}
        <div className="p-8 sm:p-12 space-y-10">
          
          {/* Intro grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="flex flex-col items-center">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=240"
                alt="Mochi Bean Author"
                className="w-32 h-32 rounded-full border-4 border-brand-pink object-cover shadow-sm hover:rotate-2 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              <span className="text-sm font-black text-brand-charcoal mt-3">Mochi Bean</span>
              <span className="text-xs text-brand-pink font-semibold uppercase tracking-widest font-mono mt-0.5">Editor-In-Chief</span>
            </div>

            <div className="md:col-span-2 space-y-4">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-charcoal tracking-tight">
                "Hello, fellow drama lovers! Welcome to your safe cozy oasis."
              </h3>
              <p className="text-sm sm:text-base text-brand-charcoal/70 leading-relaxed font-sans">
                My journey with Asian dramas started about eight years ago on a rainy Tuesday afternoon, during a stressful college week. I randomly pressed play on a historical K-Drama with exquisite hanboks, and my life changed forever. Since then, dramas have been my warm sanctuary—my cafe after busy days.
              </p>
              <p className="text-sm text-brand-charcoal/70 font-sans leading-relaxed">
                Here at <strong>Cute Drama</strong>, I curate honest, heartfelt reviews without toxic negativity. Whether you are looking for sweet fluff to cure a long workday, or an epic historical tragedy to cry your eyes out, I want this cozy blog to help you find your next great obsession.
              </p>
            </div>
          </div>

          {/* Credential milestones */}
          <div className="bg-[#FAF7F2] p-6 rounded-2xl border border-brand-pink/10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center">
              <div className="p-3 bg-brand-pink/10 rounded-full text-brand-pink mb-2">
                <Coffee className="w-5 h-5" />
              </div>
              <span className="text-lg font-extrabold text-brand-charcoal">350+ Cups</span>
              <span className="text-[10px] text-brand-charcoal/50 uppercase font-bold tracking-wider font-mono">Of Tea Brewed</span>
            </div>

            <div className="flex flex-col items-center border-y sm:border-y-0 sm:border-x border-brand-pink/15 py-4 sm:py-0">
              <div className="p-3 bg-brand-peach/10 rounded-full text-brand-peach mb-2">
                <Star className="w-5 h-5" />
              </div>
              <span className="text-lg font-extrabold text-brand-charcoal">120+ Reviews</span>
              <span className="text-[10px] text-brand-charcoal/50 uppercase font-bold tracking-wider font-mono">Written Live</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="p-3 bg-brand-sage/10 rounded-full text-brand-sage mb-2">
                <Award className="w-5 h-5" />
              </div>
              <span className="text-lg font-extrabold text-brand-charcoal">4 Countries</span>
              <span className="text-[10px] text-brand-charcoal/50 uppercase font-bold tracking-wider font-mono">K-J-C-Thai Dramas</span>
            </div>
          </div>

          {/* Favorites grid */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-charcoal flex items-center gap-2">
              <Heart className="w-5 h-5 text-brand-pink fill-brand-pink" />
              <span>Drama Hall of Fame</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {favoriteDramas.map((fav, i) => (
                <div key={i} className="p-5 border border-brand-pink/15 rounded-2xl hover:border-brand-pink/35 hover:bg-brand-pink/[0.01] transition-all">
                  <span className="text-xs uppercase font-mono font-bold text-brand-peach">FAVORITE {i + 1}</span>
                  <p className="font-serif text-sm font-bold m-1 text-brand-charcoal leading-tight">{fav.title}</p>
                  <p className="text-xs text-brand-charcoal/60 leading-relaxed font-sans mt-2">{fav.reason}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Fandom Manifesto block design */}
          <div className="bg-brand-pink/5 p-6 rounded-2xl border border-brand-pink/20 relative overflow-hidden">
            <div className="absolute right-2 bottom-2 text-brand-pink/20 select-none">
              <Sparkles className="w-24 h-24 rotate-12" />
            </div>
            <h4 className="font-serif font-black text-brand-charcoal text-base mb-2">Our Drama Review Manifesto</h4>
            <p className="text-xs sm:text-sm text-brand-charcoal/85 font-sans leading-relaxed">
              We vow to never write cynical clickbait. We respect the writers, lighting crew, directors, and actors who pour their tears and sleepless nights into these 16-episode symphonies. Happy endings or heart-shattering tragedies, we honor reviews with constructive feedback and real visual scorecards.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
