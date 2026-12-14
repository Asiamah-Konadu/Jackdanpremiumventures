import { ArrowRight, ArrowUpRight, MapPin, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO } from '../data/inventory';

interface HomepageHeroProps {
  onNavigatePage: (page: string) => void;
}

export function HomepageHero({ onNavigatePage }: HomepageHeroProps) {
  const phone = CONTACT_INFO.primaryPhoneFormatted.replace('+', '');

  return (
    <section className="homepage-hero" id="hero" aria-label="Jackdan Auto Import and Export">
      <img
        className="homepage-hero__image"
        src="/hero-frames/ezgif-frame-090.jpg"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
      />
      <div className="homepage-hero__copy">
        <span className="homepage-hero__eyebrow"><i /> JACKDAN PREMIUM VENTURES · ACCRA, GHANA</span>
        <h1>Bring home<br />a <em>better car.</em></h1>
        <p>Thoughtfully sourced from the world. Cleared and delivered by one trusted Ghanaian team.</p>
        <div className="homepage-hero__actions">
          <button type="button" onClick={() => onNavigatePage('inventory')}>Explore available vehicles <ArrowRight size={16} /></button>
          <a href={`https://wa.me/${phone}?text=${encodeURIComponent(CONTACT_INFO.whatsappMessage)}`} target="_blank" rel="noopener noreferrer">Talk to a specialist <ArrowUpRight size={15} /></a>
        </div>
        <div className="homepage-hero__trust"><span><ShieldCheck size={15} /> Registered customs broker</span><span><MapPin size={15} /> Accra · Tema Port</span></div>
      </div>
      <span className="homepage-hero__caption">SOURCED WITH CARE · DELIVERED IN GHANA</span>
    </section>
  );
}

export default HomepageHero;
