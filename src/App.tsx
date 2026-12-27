import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  CalendarDays,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  ExternalLink,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  Sparkles,
  Utensils,
  Users,
  Wifi,
  X,
} from 'lucide-react';
import { galleryItems, hotelSettings, imageLibrary, menuCategories, navigation, roomCategories } from '@/config/hotel';

const pageDetails: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Royal Chandra Hotels Patna | Official Hotel Website',
    description: 'Discover Royal Chandra Hotels in Rajeev Nagar, Patna. Explore comfortable rooms, dining, banquet enquiries and hospitality. Contact us for reservations.',
  },
  '/rooms': {
    title: 'Hotel Rooms in Patna | Royal Chandra Hotels',
    description: 'Explore Deluxe, Deluxe Twin and Executive room categories at Royal Chandra Hotels, Rajeev Nagar, Patna. Enquire about room availability.',
  },
  '/banquet': {
    title: 'Banquet & Event Enquiries in Patna | Royal Chandra Hotels',
    description: 'Explore banquet and event enquiry options at Royal Chandra Hotels, Patna. Contact us to discuss your upcoming celebration.',
  },
  '/restaurant': {
    title: 'Restaurant in Rajeev Nagar, Patna | Royal Chandra Hotels',
    description: 'Discover the dining experience at Royal Chandra Hotels, Patna. Explore restaurant information and enquire about the food menu.',
  },
  '/about': {
    title: 'About Royal Chandra Hotels | Patna, Bihar',
    description: 'Learn about Royal Chandra Hotels in Rajeev Nagar, Patna, its accommodation, dining experience and location.',
  },
  '/gallery': {
    title: 'Hotel Photos & Gallery | Royal Chandra Hotels Patna',
    description: 'Explore the photo gallery of Royal Chandra Hotels, Patna, including rooms, dining, hotel interiors and facilities.',
  },
  '/contact': {
    title: 'Contact Royal Chandra Hotels | Patna',
    description: 'Contact Royal Chandra Hotels at Veer Kunwar Singh Chowk, Rajeev Nagar, Patna. Enquire through WhatsApp or find our location.',
  },
  '/privacy': {
    title: 'Privacy Policy | Royal Chandra Hotels',
    description: 'Read the privacy policy for Royal Chandra Hotels.',
  },
  '/terms': {
    title: 'Terms & Conditions | Royal Chandra Hotels',
    description: 'Read the terms and conditions for Royal Chandra Hotels.',
  },
};

const whatsappUrl = (message: string): string => `https://wa.me/${hotelSettings.whatsappNumber}?text=${encodeURIComponent(message)}`;

const openWhatsApp = (message: string): void => {
  window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer');
};

const isConfiguredLink = (url: string): boolean => !url.startsWith('ADD_');

const routePath = (): string => {
  const path = window.location.pathname.replace(/\/$/, '');
  return path || '/';
};

function App() {
  const [path, setPath] = useState(routePath);

  useEffect(() => {
    const handlePopState = (): void => setPath(routePath());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const details = pageDetails[path] ?? pageDetails['/'];
    document.title = details.title;
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute('content', details.description);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${window.location.origin}${path}`);
  }, [path]);

  const navigate = (href: string): void => {
    if (href.startsWith('http')) return;
    window.history.pushState({}, '', href);
    setPath(href);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const page = useMemo(() => {
    switch (path) {
      case '/rooms': return <RoomsPage />;
      case '/banquet': return <BanquetPage />;
      case '/restaurant': return <RestaurantPage />;
      case '/about': return <AboutPage navigate={navigate} />;
      case '/gallery': return <GalleryPage />;
      case '/contact': return <ContactPage />;
      case '/privacy': return <PolicyPage type="privacy" />;
      case '/terms': return <PolicyPage type="terms" />;
      default: return <HomePage navigate={navigate} />;
    }
  }, [path]);

  return (
    <div className="site-shell">
      <Header path={path} navigate={navigate} />
      <main>{page}</main>
      <Footer navigate={navigate} />
      <WhatsAppFloat />
    </div>
  );
}

type Navigate = (href: string) => void;

type HeaderProps = { path: string; navigate: Navigate };

function Header({ path, navigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = (): void => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (href: string): void => {
    setMenuOpen(false);
    navigate(href);
  };

  return (
    <header className={`site-header ${scrolled || path !== '/' ? 'is-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a className="brand-lockup" href="/" onClick={(event) => { event.preventDefault(); handleNavigate('/'); }} aria-label="Royal Chandra Hotels home">
          <img src={hotelSettings.logo} alt="Royal Chandra Hotels official logo" />
          <span className="brand-wordmark">ROYAL CHANDRA <small>HOTELS</small></span>
        </a>

        <nav className={`desktop-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
          {navigation.map((item) => (
            <a
              key={item.href}
              className={path === item.href ? 'active' : ''}
              href={item.href}
              onClick={(event) => { event.preventDefault(); handleNavigate(item.href); }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="icon-button mobile-menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <button className="button button-gold nav-booking" type="button" onClick={() => openWhatsApp('Hello Royal Chandra Hotels, I would like to enquire about booking and availability.')}>
            Book now <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </header>
  );
}

function Footer({ navigate }: { navigate: Navigate }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src={hotelSettings.logo} alt="Royal Chandra Hotels official logo" />
        </div>
        <div>
          <p className="footer-label">Explore</p>
          <div className="footer-links">
            {navigation.slice(0, 5).map((item) => <a key={item.href} href={item.href} onClick={(event) => { event.preventDefault(); navigate(item.href); }}>{item.label}</a>)}
          </div>
        </div>
        <div>
          <p className="footer-label">Find us</p>
          <a className="footer-address" href={hotelSettings.mapsSearchUrl} target="_blank" rel="noreferrer">
            <MapPin size={16} />
            <span>Veer Kunwar Singh Chowk<br />Rajeev Nagar, Patna 800024</span>
          </a>
          <a className="footer-contact" href={`tel:${hotelSettings.phoneHref}`}><Phone size={15} /> {hotelSettings.phoneDisplay}</a>
        </div>
        <div>
          <p className="footer-label">Connect</p>
          <div className="footer-socials">
            {isConfiguredLink(hotelSettings.instagramUrl) ? <a href={hotelSettings.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a> : <span title="Official Instagram link to be added"><Instagram size={17} /></span>}
            <a href={hotelSettings.mapsSearchUrl} target="_blank" rel="noreferrer" aria-label="Google Maps"><Navigation size={17} /></a>
          </div>
          <div className="footer-google-links">
            <a href={isConfiguredLink(hotelSettings.googleBusinessProfileUrl) ? hotelSettings.googleBusinessProfileUrl : hotelSettings.mapsSearchUrl} target="_blank" rel="noreferrer">View on Google <ExternalLink size={12} /></a>
            <a href={isConfiguredLink(hotelSettings.googleReviewUrl) ? hotelSettings.googleReviewUrl : hotelSettings.mapsSearchUrl} target="_blank" rel="noreferrer">Google reviews <ExternalLink size={12} /></a>
          </div>
          <button className="text-link footer-review" type="button" onClick={() => openWhatsApp('Hello Royal Chandra Hotels, I would like to know more about your hotel and guest experience.')}>
            Ask about the hotel <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Royal Chandra Hotels. All rights reserved.</span>
        <div><a href="/privacy" onClick={(event) => { event.preventDefault(); navigate('/privacy'); }}>Privacy policy</a><a href="/terms" onClick={(event) => { event.preventDefault(); navigate('/terms'); }}>Terms & conditions</a></div>
      </div>
    </footer>
  );
}

function WhatsAppFloat() {
  return (
    <button className="whatsapp-float" type="button" onClick={() => openWhatsApp('Hello Royal Chandra Hotels, I would like to enquire about my stay.')} aria-label="Chat with Royal Chandra Hotels on WhatsApp">
      <MessageCircle size={22} /> <span>WhatsApp us</span>
    </button>
  );
}

function PageHero({ eyebrow, title, description, image, compact = false }: { eyebrow: string; title: string; description: string; image: { src: string; alt: string }; compact?: boolean }) {
  return (
    <section className={`page-hero ${compact ? 'page-hero-compact' : ''}`}>
      <img src={image.src} alt={image.alt} />
      <div className="hero-shade" />
      <div className="container page-hero-content">
        <p className="eyebrow light"><span />{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-hero-description">{description}</p>
        
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, description, align = 'left' }: { eyebrow: string; title: string; description?: string; align?: 'left' | 'center' }) {
  return (
    <div className={`section-heading ${align === 'center' ? 'text-center' : ''}`}>
      <p className="eyebrow"><span />{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function HomePage({ navigate }: { navigate: Navigate }) {
  return (
    <>
      <section className="home-hero">
        <img src={imageLibrary.hero.src} alt={imageLibrary.hero.alt} />
        <div className="hero-shade" />
        <div className="container home-hero-content">
          <h1>Experience elegance.<br /><em>Discover comfort.</em></h1>
          <p className="hero-description">Welcome to Royal Chandra Hotels, a destination for comfortable stays, memorable dining and special celebrations.</p>
          <div className="hero-actions">
            <button className="button button-gold" type="button" onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>Explore services <ArrowRight size={16} /></button>
          </div>
          
        </div>
        <div className="scroll-cue"><span />Scroll to explore</div>
      </section>

      <section className="intro-section section-pad">
        <div className="container intro-grid">
          <div>
            <SectionHeading eyebrow="Welcome to Royal Chandra Hotels" title="A warm address in Rajeev Nagar." description="Discover a welcoming hospitality experience at Royal Chandra Hotels, located in Rajeev Nagar, Patna. Whether you are visiting for business, leisure, dining or a special celebration, we invite you to experience comfort, convenience and warm hospitality." />
            <button className="text-link" type="button" onClick={() => navigate('/about')}>Get to know us <ArrowRight size={15} /></button>
          </div>
        </div>
      </section>

      <section id="services" className="experiences-section section-pad section-ivory">
        <div className="container">
          <SectionHeading eyebrow="The Royal Chandra Hotels experience" title="Made for the moments that matter." />
          <div className="experience-grid">
            <ExperienceCard number="01" title="Rooms & accommodation" description="Comfortable accommodation for your stay, thoughtfully arranged for rest and ease." image={imageLibrary.rooms} onClick={() => navigate('/rooms')} />
            <ExperienceCard number="02" title="Banquet & events" description="A considered destination for celebrations, gatherings and special occasions." image={imageLibrary.banquet} onClick={() => navigate('/banquet')} />
            <ExperienceCard number="03" title="Restaurant & dining" description="Discover a relaxed dining experience made for lingering over good food." image={imageLibrary.restaurant} onClick={() => navigate('/restaurant')} />
          </div>
        </div>
      </section>

      <section className="highlights-section section-pad">
        <div className="container highlights-grid">
          <div>
            <SectionHeading eyebrow="Make your stay special" title="The essentials, made simple." description="Our team is here to help you shape a comfortable visit." />
            <div className="highlight-actions"><button className="button button-dark" type="button" onClick={() => navigate('/contact')}>Contact us <ArrowRight size={16} /></button><button className="button button-outline-dark" type="button" onClick={() => openWhatsApp('Hello Royal Chandra Hotels, I would like to enquire about my stay.')}>Book on WhatsApp <MessageCircle size={16} /></button></div>
          </div>
          <div className="highlight-list">
            <Highlight icon={<BedDouble size={20} />} label="Air conditioned rooms" />
            <Highlight icon={<Wifi size={20} />} label="Wi Fi" />
            <Highlight icon={<Utensils size={20} />} label="Restaurant" />
            <Highlight icon={<Car size={20} />} label="Parking" />
            <Highlight icon={<Clock3 size={20} />} label="Reception" />
            <Highlight icon={<MessageCircle size={20} />} label="Room service" />
            <p className="confirm-note">Please confirm current availability and inclusions with hotel management.</p>
          </div>
        </div>
      </section>

      <LocationSection />

    </>
  );
}

function ExperienceCard({ number, title, description, image, onClick }: { number: string; title: string; description: string; image: { src: string; alt: string }; onClick: () => void }) {
  return (
    <article className="experience-card">
      <div className="card-image"><img src={image.src} alt={image.alt} loading="lazy" /><span className="card-number">{number}</span></div>
      <div className="experience-card-body"><h3>{title}</h3><p>{description}</p><button className="text-link" type="button" onClick={onClick}>Explore <ArrowRight size={15} /></button></div>
    </article>
  );
}

function Highlight({ icon, label }: { icon: JSX.Element; label: string }) {
  return <div className="highlight-item"><span className="highlight-icon">{icon}</span><span>{label}</span><span className="highlight-status">Ask us</span></div>;
}

function LocationSection() {
  return (
    <section className="location-section section-pad section-ivory">
      <div className="container location-grid">
        <div className="location-copy"><SectionHeading eyebrow="Find your way here" title="In the heart of Rajeev Nagar." description="Royal Chandra Hotels is located at Veer Kunwar Singh Chowk, Nalapar, Rajeev Nagar, Keshri Nagar, Patna, Bihar, 800024." /><a className="text-link" href={hotelSettings.mapsSearchUrl} target="_blank" rel="noreferrer">Get directions <ExternalLink size={14} /></a></div>
        <div className="map-frame"><iframe title="Royal Chandra Hotels location map" src={hotelSettings.mapsEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><div className="map-label"><MapPin size={15} /> Royal Chandra Hotels <span>Patna, Bihar</span></div></div>
      </div>
    </section>
  );
}

function RoomsPage() {
  return (
    <>
      <PageHero eyebrow="Rooms & accommodation" title="Stay in comfort. Experience royal hospitality." description="Explore our accommodation options and discover a comfortable place to relax during your visit to Patna." image={imageLibrary.rooms} />
      <section className="section-pad room-listing">
        <div className="container">
          <div className="room-grid">{roomCategories.map((room) => <RoomCard key={room.name} room={room} />)}</div>
        </div>
      </section>
      <section className="room-callout section-pad section-emerald"><div className="container split-callout"><div><p className="eyebrow light"><span />Make it yours</p><h2>Let’s find the right room for your stay.</h2></div><div><p>Share your preferred dates and room category with our team. We’ll respond on WhatsApp with the latest availability.</p><button className="button button-gold" type="button" onClick={() => openWhatsApp('Hello Royal Chandra Hotels, I would like to enquire about room availability and booking.')}>Enquire on WhatsApp <MessageCircle size={16} /></button></div></div></section>
      <LocationSection />
    </>
  );
}

function RoomCard({ room }: { room: typeof roomCategories[number] }) {
  return (
    <article className="room-card">
      <div className="room-card-image"><img src={room.image.src} alt={room.image.alt} loading="lazy" /></div>
      <div className="room-card-body"><p className="eyebrow"><span />{room.eyebrow}</p><h3>{room.name}</h3><p>{room.description}</p><ul>{room.amenities.map((amenity) => <li key={amenity}><Check size={14} />{amenity}</li>)}</ul><div className="card-actions"><button className="button button-dark" type="button" onClick={() => openWhatsApp(`Hello Royal Chandra Hotels, I would like to enquire about the ${room.name} and its availability.`)}>View details <ArrowUpRight size={15} /></button><button className="button button-whatsapp" type="button" onClick={() => openWhatsApp(`Hello Royal Chandra Hotels, I would like to enquire about ${room.name} availability and booking.`)}><MessageCircle size={15} /> WhatsApp booking</button></div></div>
    </article>
  );
}

function BanquetPage() {
  return (
    <>
      <PageHero eyebrow="Banquet & events" title="Celebrate life’s special moments." description="Make your celebrations memorable with Royal Chandra Hotels. Tell us what you are planning and we will help you explore the possibilities." image={imageLibrary.banquet} />
      <section className="section-pad celebration-section"><div className="container split-intro"><SectionHeading eyebrow="Gather beautifully" title="For the moments worth bringing everyone together." description="From intimate family gatherings to milestone celebrations, begin your event conversation with our team." /><div className="celebration-quote">“The best moments are the ones we make room for.”<span>Royal Chandra Hotels</span></div></div><div className="container occasion-grid">{['Wedding celebrations', 'Engagement ceremonies', 'Birthday celebrations', 'Anniversary celebrations', 'Family gatherings', 'Corporate events', 'Social functions'].map((occasion, index) => <div className="occasion-item" key={occasion}><span>0{index + 1}</span><h3>{occasion}</h3><ArrowUpRight size={17} /></div>)}</div></section>
      <section className="section-pad section-ivory"><div className="container event-gallery-grid"><div className="event-gallery-tall"><img src={imageLibrary.banquetTwo.src} alt={imageLibrary.banquetTwo.alt} loading="lazy" /></div><div className="event-gallery-copy"><p className="eyebrow"><span />Your occasion, your way</p><h2>A beautiful beginning to the planning.</h2><p>Share your preferred date, event type and guest count with us. Our team can help confirm the available arrangements and next steps.</p><div className="event-detail-row"><div><Users size={19} /><span>Guest count<br /><small>Discuss your requirement</small></span></div><div><CalendarDays size={19} /><span>Preferred date<br /><small>Share your date with us</small></span></div></div><button className="button button-dark" type="button" onClick={() => openWhatsApp('Hello Royal Chandra Hotels, I would like to enquire about a banquet event.')} >Start an enquiry <ArrowRight size={16} /></button></div></div></section>
      <BanquetForm />
      <section className="section-pad banquet-note"><div className="container"><div className="note-box"><Sparkles size={20} /><p>Banquet capacity, hall details, seating arrangements, availability and services should be confirmed with hotel management before publication or booking.</p></div></div></section>
    </>
  );
}

function BanquetForm() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = `Hello Royal Chandra Hotels, I would like to enquire about a banquet event.%0A%0AName: ${data.get('name')}%0APhone: ${data.get('phone')}%0AEvent type: ${data.get('eventType')}%0APreferred date: ${data.get('date')}%0ANumber of guests: ${data.get('guests')}%0AAdditional requirements: ${data.get('requirements') || 'Not specified'}`;
    openWhatsApp(decodeURIComponent(message));
    setSent(true);
  };
  return (
    <section className="form-section section-pad"><div className="container form-grid"><div className="form-intro"><p className="eyebrow"><span />Begin the conversation</p><h2>Tell us about your occasion.</h2><p>Complete the quick enquiry and your details will open in WhatsApp, ready to send to our team.</p><div className="form-contact"><MessageCircle size={17} /><span>WhatsApp enquiry<br /><strong>{hotelSettings.phoneDisplay}</strong></span></div></div><form className="enquiry-form" onSubmit={submit}><div className="form-row"><label>Customer name<input required name="name" type="text" placeholder="Your name" /></label><label>Phone number<input required name="phone" type="tel" placeholder="Your phone number" /></label></div><div className="form-row"><label>Event type<select required name="eventType" defaultValue=""><option value="" disabled>Select an event</option><option>Wedding celebration</option><option>Engagement ceremony</option><option>Birthday celebration</option><option>Anniversary celebration</option><option>Corporate event</option><option>Family gathering</option><option>Other social function</option></select></label><label>Preferred event date<input required name="date" type="date" /></label></div><label>Number of guests<input required name="guests" type="number" min="1" placeholder="Approximate number" /></label><label>Additional requirements<textarea name="requirements" rows={4} placeholder="Tell us anything helpful about your occasion" /></label><button className="button button-dark form-submit" type="submit">{sent ? 'WhatsApp is ready' : 'Enquire on WhatsApp'} <Send size={15} /></button>{sent && <p className="form-success"><Check size={15} /> Your enquiry has been prepared in WhatsApp. Send it to complete the enquiry.</p>}</form></div></section>
  );
}

function RestaurantPage() {
  return (
    <>
      <PageHero eyebrow="Restaurant & dining" title="An experience of taste & elegance." description="Discover delightful dining at Royal Chandra Hotels, Patna, a relaxed setting for everyday meals and memorable evenings." image={imageLibrary.restaurant} />
      <section className="section-pad dining-intro"><div className="container dining-intro-grid"><div className="dining-name"><span>Royal</span><strong>Saffron</strong><small>Dining at Royal Chandra Hotels</small></div><div><p className="eyebrow"><span />Meet the table</p><h2>A flavourful pause in your day.</h2><p>Ask our team about the current menu and availability.</p><button className="button button-dark" type="button" onClick={() => openWhatsApp('Hello Royal Chandra Hotels, I would like to enquire about the restaurant menu.')}>Enquire about our menu <ArrowRight size={16} /></button></div></div></section>
      <section className="section-pad section-ivory"><div className="container"><SectionHeading eyebrow="Explore the menu" title="Something for every table." description="Browse the menu categories below and ask our team about current dishes and availability. Prices are intentionally not displayed." /><div className="menu-category-grid">{menuCategories.map((category) => <article className="menu-category" key={category.name}><img src={category.image} alt={`Editorial ${category.name.toLowerCase()} food photography`} loading="lazy" /><div className="menu-category-body"><p className="menu-category-index">Menu category</p><h3>{category.name}</h3><p>{category.description}</p><button type="button" className="text-link" onClick={() => openWhatsApp(`Hello Royal Chandra Hotels, I would like to enquire about the ${category.name} menu.`)}>Ask about this category <ArrowUpRight size={14} /></button></div></article>)}</div></div></section>
      <section className="dining-cta section-pad"><div className="container dining-cta-inner"><div><p className="eyebrow light"><span />For the table</p><h2>Good food is better shared.</h2></div><div><p>Ask us about the current menu, vegetarian and non vegetarian options, and what is available today.</p><button className="button button-gold" type="button" onClick={() => openWhatsApp('Hello Royal Chandra Hotels, I would like to enquire about the restaurant menu.')}>WhatsApp us <MessageCircle size={16} /></button></div></div></section>
    </>
  );
}

function AboutPage({ navigate }: { navigate: Navigate }) {
  return (
    <>
      <PageHero eyebrow="About Royal Chandra Hotels" title="A welcoming address in Patna." description="Discover Royal Chandra Hotels in Rajeev Nagar, a place to stay, dine, gather and feel at ease." image={imageLibrary.corridor} compact />
      <section className="section-pad about-story"><div className="container about-grid"><div><SectionHeading eyebrow="Our story, as it stands today" title="Hospitality with a sense of place." description="Royal Chandra Hotels is located in Rajeev Nagar, Patna, offering a welcoming base for guests visiting the city. Our spaces bring together accommodation, dining and opportunities to gather, with a focus on comfortable experiences and warm, personal hospitality." /><p className="about-copy">Whether you are here for a business visit, a family stay, a meal with friends or a special celebration, our team is ready to help you make the most of your time with us.</p><button className="text-link" type="button" onClick={() => navigate('/contact')}>Plan your visit <ArrowRight size={15} /></button></div></div></section>
      <section className="section-pad section-emerald about-values"><div className="container"><SectionHeading eyebrow="What brings us together" title="A place with room for your plans." align="center" /><div className="values-grid"><div><Sparkles size={20} /><h3>Comfort</h3><p>Thoughtful spaces for resting, recharging and feeling at home.</p></div><div><Utensils size={20} /><h3>Connection</h3><p>Dining and gathering spaces for meals, conversations and celebrations.</p></div><div><MapPin size={20} /><h3>Convenience</h3><p>A well-placed address in Rajeev Nagar, Patna.</p></div></div></div></section>
      <LocationSection />
    </>
  );
}

function GalleryPage() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<number | null>(null);
  const filters = ['All', 'Hotel Exterior', 'Reception & Lobby', 'Rooms', 'Restaurant', 'Food & Dining', 'Banquet & Events'];
  const visibleItems = galleryItems.filter((item) => filter === 'All' || item.category === filter);
  const selectedItem = selected === null ? null : galleryItems[selected];
  const selectedIndex = selected === null ? -1 : galleryItems.findIndex((item) => item === selectedItem);
  const moveLightbox = (direction: number): void => {
    if (selectedIndex < 0) return;
    const nextIndex = (selectedIndex + direction + galleryItems.length) % galleryItems.length;
    setSelected(nextIndex);
  };
  return (
    <>
      <PageHero eyebrow="Gallery" title="A glimpse of the Royal Chandra Hotels mood." description="Explore rooms, dining, hotel interiors and celebrations." image={imageLibrary.hero} compact />
      <section className="section-pad gallery-section"><div className="container"><div className="gallery-toolbar"><SectionHeading eyebrow="See the atmosphere" title="Spaces made to be remembered." /><div className="filter-list">{filters.map((item) => <button key={item} className={filter === item ? 'active' : ''} type="button" onClick={() => setFilter(item)}>{item}</button>)}</div></div><div className="gallery-grid">{visibleItems.map((item) => { const absoluteIndex = galleryItems.findIndex((galleryItem) => galleryItem === item); return <button className="gallery-item" type="button" key={`${item.category}-${item.label}`} onClick={() => setSelected(absoluteIndex)}><img src={item.image.src} alt={item.image.alt} loading="lazy" /><span className="gallery-overlay"><small>{item.category}</small><strong>{item.label}</strong><ArrowUpRight size={18} /></span></button>; })}</div></div></section>
      {selectedItem && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image viewer" onClick={() => setSelected(null)}><button type="button" className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close image viewer"><X size={21} /></button><button type="button" className="lightbox-arrow lightbox-prev" onClick={(event) => { event.stopPropagation(); moveLightbox(-1); }} aria-label="Previous image"><ChevronLeft size={26} /></button><img src={selectedItem.image.src} alt={selectedItem.image.alt} onClick={(event) => event.stopPropagation()} /><button type="button" className="lightbox-arrow lightbox-next" onClick={(event) => { event.stopPropagation(); moveLightbox(1); }} aria-label="Next image"><ChevronRight size={26} /></button><div className="lightbox-caption"><span>{selectedItem.category}</span><strong>{selectedItem.label}</strong></div></div>}
    </>
  );
}

function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact us" title="We’re here to help you plan the details." description="Reach out to Royal Chandra Hotels for room availability, dining enquiries, event conversations or directions." image={imageLibrary.restaurantRoom} compact />
      <section className="section-pad contact-section"><div className="container contact-grid"><div className="contact-details"><p className="eyebrow"><span />Royal Chandra Hotels</p><h2>Let’s talk about your visit.</h2><div className="contact-detail"><MapPin size={19} /><div><strong>Visit us</strong><a href={hotelSettings.mapsSearchUrl} target="_blank" rel="noreferrer">Veer Kunwar Singh Chowk,<br />Nalapar, Rajeev Nagar,<br />Keshri Nagar, Patna,<br />Bihar, 800024, India</a></div></div><div className="contact-detail"><MessageCircle size={19} /><div><strong>WhatsApp / enquiry</strong><a href={whatsappUrl('Hello Royal Chandra Hotels, I would like to enquire about my visit.')} target="_blank" rel="noreferrer">{hotelSettings.phoneDisplay}</a></div></div><div className="contact-detail"><Instagram size={19} /><div><strong>Instagram</strong><span className="muted-detail">Official link to be added</span></div></div><div className="contact-detail"><Navigation size={19} /><div><strong>Google Business Profile</strong><a href={isConfiguredLink(hotelSettings.googleBusinessProfileUrl) ? hotelSettings.googleBusinessProfileUrl : hotelSettings.mapsSearchUrl} target="_blank" rel="noreferrer">View on Google Maps</a><a href={isConfiguredLink(hotelSettings.googleReviewUrl) ? hotelSettings.googleReviewUrl : hotelSettings.mapsSearchUrl} target="_blank" rel="noreferrer">Google reviews</a></div></div><div className="contact-actions"><button className="button button-whatsapp" type="button" onClick={() => openWhatsApp('Hello Royal Chandra Hotels, I would like to enquire about my visit.')}>Chat on WhatsApp <MessageCircle size={16} /></button><a className="button button-outline-dark" href={`tel:${hotelSettings.phoneHref}`}>Call us <Phone size={15} /></a></div></div><ContactForm /></div></section>
      <LocationSection />
    </>
  );
}

function ContactForm() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = `Hello Royal Chandra Hotels, I would like to get in touch.%0A%0AName: ${data.get('name')}%0APhone: ${data.get('phone')}%0AEmail: ${data.get('email') || 'Not provided'}%0ASubject: ${data.get('subject')}%0AMessage: ${data.get('message')}`;
    openWhatsApp(decodeURIComponent(message));
    setSent(true);
  };
  return <form className="enquiry-form contact-form" onSubmit={submit}><div className="form-row"><label>Name<input required name="name" type="text" placeholder="Your name" /></label><label>Phone<input required name="phone" type="tel" placeholder="Your phone number" /></label></div><label>Email<input name="email" type="email" placeholder="you@example.com" /></label><label>Subject<select required name="subject" defaultValue=""><option value="" disabled>How can we help?</option><option>Room enquiry</option><option>Restaurant enquiry</option><option>Banquet & event enquiry</option><option>General enquiry</option></select></label><label>Message<textarea required name="message" rows={5} placeholder="Tell us what you would like to know" /></label><button className="button button-dark form-submit" type="submit">{sent ? 'WhatsApp is ready' : 'Send enquiry'} <Send size={15} /></button>{sent && <p className="form-success"><Check size={15} /> Your message has been prepared in WhatsApp. Send it to complete the enquiry.</p>}</form>;
}

function PolicyPage({ type }: { type: 'privacy' | 'terms' }) {
  const isPrivacy = type === 'privacy';
  return <section className="policy-page section-pad"><div className="container policy-inner"><p className="eyebrow"><span />Royal Chandra Hotels</p><h1>{isPrivacy ? 'Privacy policy' : 'Terms & conditions'}</h1><p className="policy-intro">{isPrivacy ? 'This page is a clear starting point for the hotel’s website privacy information.' : 'This page is a clear starting point for the hotel’s website terms and conditions.'}</p><div className="policy-content">{isPrivacy ? <><h2>Information you share</h2><p>When you contact Royal Chandra Hotels through a form or WhatsApp, you choose to share the information needed to respond to your enquiry. Please avoid sharing sensitive personal information in a message.</p><h2>How we use it</h2><p>Information shared through this website is intended to help the hotel respond to your request, discuss availability and provide relevant details.</p><h2>Questions</h2><p>For questions about the handling of your information, please contact the hotel directly.</p></> : <><h2>Enquiries and availability</h2><p>Information shown on this website is for enquiry and guidance. Room availability, event details, restaurant menus, inclusions and other arrangements should be confirmed directly with hotel management.</p><h2>Third party links</h2><p>Links to WhatsApp and Google Maps open third party services. Their own terms and privacy policies apply when you use them.</p><h2>Contact</h2><p>For clarification before making plans, contact Royal Chandra Hotels on WhatsApp at {hotelSettings.phoneDisplay}.</p></>}</div></div></section>;
}

export default App;
