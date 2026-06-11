import { useState, FormEvent } from 'react';
import { Mail, MessageCircle, Heart, Send, CheckCircle, HelpCircle } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Suggestion');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    // Simulate submission
    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setTopic('Suggestion');
      setMessage('');
    }, 2000);
  };

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        
        {/* Contact Page Headers */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-pink/10 border border-brand-pink/20 rounded-full text-brand-pink text-xs font-semibold uppercase tracking-widest mb-3">
            <Mail className="w-3.5 h-3.5" />
            <span>Say Hello!</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-charcoal tracking-tight">
            Drop us a Cozy Message
          </h1>
          <p className="text-sm text-brand-charcoal/60 mt-2 max-w-sm mx-auto font-sans">
            Have a recommendation we missed? Partnering request? Or just want to talk about secondary character syndrom? Let's chat over milk tea!
          </p>
        </div>

        {/* Content Box */}
        <div className="bg-white rounded-3xl border border-brand-pink/15 shadow-xs p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left panel contact methods */}
          <div className="md:col-span-4 space-y-6">
            <div className="p-5 bg-brand-pink/5 rounded-2xl border border-brand-pink/10">
              <span className="text-[10px] uppercase font-bold tracking-widest text-brand-pink font-mono block mb-2">
                Write Personally
              </span>
              <p className="text-sm font-bold text-brand-charcoal">mochibean@cutedrama.co</p>
              <p className="text-xs text-brand-charcoal/50 mt-1">Expected reply: Within 24 hours</p>
            </div>

            <div className="p-5 bg-brand-peach/5 rounded-2xl border border-brand-peach/10">
              <span className="text-[10px] uppercase font-bold tracking-widest text-brand-peach font-mono block mb-2">
                Join Discussions
              </span>
              <div className="flex gap-1.5 text-xs text-brand-charcoal/70 flex-col space-y-1">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-pink font-semibold">Instagram: @CuteDramaCo</a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-pink font-semibold">Twitter: @CuteDramaCo</a>
                <a href="https://viki.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-pink font-semibold">Viki Fandom Hub</a>
              </div>
            </div>

            {/* Quick help desk banner */}
            <div className="p-5 bg-brand-sage/5 rounded-2xl border border-brand-sage/15 text-xs text-brand-charcoal/70 flex gap-2 items-start">
              <HelpCircle className="w-4 h-4 text-brand-sage shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-brand-charcoal">Suggestion box:</p>
                <p className="mt-1 leading-relaxed">Please specify streaming platforms links if suggesting indie Thai lakorns or J-dramas!</p>
              </div>
            </div>
          </div>

          {/* Right panel letter form */}
          <div className="md:col-span-8 bg-[#FAF7F2] p-6 rounded-2xl border border-brand-pink/10 relative">
            
            {submitted ? (
              <div className="text-center py-12 space-y-4 animate-fadeIn">
                <CheckCircle className="w-12 h-12 text-brand-sage mx-auto animate-pulse" />
                <h3 className="font-serif text-lg font-bold text-brand-charcoal">
                  Letter Transmitted Safely!
                </h3>
                <p className="text-xs text-brand-charcoal/60 max-w-xs mx-auto font-sans leading-relaxed">
                  Thank you! We've heated up the kettle and nested your message in Mochi's inbox. Our team of reviewers will get back to you soon.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-xs font-bold text-brand-pink border-b border-brand-pink hover:text-brand-peach"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Topic selector */}
                <div>
                  <label className="block text-xs uppercase font-bold text-brand-charcoal/50 mb-1 font-mono">
                    Subject Matter
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-brand-pink/20 rounded-lg text-brand-charcoal focus:outline-hidden"
                  >
                    <option value="Recommendation">Suggest a New Drama Review</option>
                    <option value="Sponsorship">Advertising / Brand Partnerships</option>
                    <option value="Bug">Technical Support</option>
                    <option value="SayHello">General Chit-Chat / Fan Letter</option>
                  </select>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-xs uppercase font-bold text-brand-charcoal/50 mb-1 font-mono">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your beautiful name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-brand-pink/20 rounded-lg text-brand-charcoal focus:outline-hidden"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs uppercase font-bold text-brand-charcoal/50 mb-1 font-mono">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-brand-pink/20 rounded-lg text-brand-charcoal focus:outline-hidden"
                  />
                </div>

                {/* Message text */}
                <div>
                  <label className="block text-xs uppercase font-bold text-brand-charcoal/50 mb-1 font-mono">
                    Message Details
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Write your beautiful thoughts here. We read every single letter..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-brand-pink/20 rounded-lg text-brand-charcoal focus:outline-hidden resize-none"
                  />
                </div>

                {/* Submit button with paper plane icon */}
                <button
                  type="submit"
                  className="w-full py-3 bg-brand-pink hover:bg-brand-pink/90 text-white rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  id="contact-submit-btn"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit Letter</span>
                </button>

              </form>
            )}
            
          </div>
        </div>

      </div>
    </div>
  );
}
