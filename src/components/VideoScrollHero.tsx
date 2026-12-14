import { ArrowRight, ArrowUpRight, MapPin, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO } from '../data/inventory';

interface VideoScrollHeroProps {
  onNavigatePage: (page: string) => void;
}

export function VideoScrollHero({ onNavigatePage }: VideoScrollHeroProps) {
  const phone = CONTACT_INFO.primaryPhoneFormatted.replace('+', '');

  return (
    <section className="motion-hero" id="hero" aria-label="Jackdan Auto Import and Export">
      <img
        className="motion-hero__image"
        src="/hero-frames/ezgif-frame-090.jpg"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
      />
      <div className="motion-hero__copy">
        <span className="motion-hero__eyebrow"><i /> A better way to bring it home</span>
        <h1>Good cars.<br /><em>Clear journeys.</em></h1>
        <p>Thoughtfully sourced vehicles, genuine parts and trusted delivery from the world to Ghana.</p>
        <div className="motion-hero__actions"><button type="button" onClick={() => onNavigatePage('inventory')}>Explore the collection <ArrowRight size={16} /></button><a href={`https://wa.me/${phone}?text=${encodeURIComponent(CONTACT_INFO.whatsappMessage)}`} target="_blank" rel="noopener noreferrer">Talk to our team <ArrowUpRight size={15} /></a></div>
        <div className="motion-hero__trust"><span><ShieldCheck size={15} /> Registered customs broker</span><span><MapPin size={15} /> Accra · Tema Port</span></div>
      </div>
    </section>
  );
}

export default VideoScrollHero;
