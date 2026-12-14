import type { Metadata } from 'next';
import AlverniaForm from './alvernia-form';
import './alvernia.css';

export const metadata: Metadata = {
  title: 'Alvernia Ladies Card | Balloons & Bliss SG',
  description: 'Exclusive Balloons & Bliss celebration benefits for Alvernia Ladies Card members: 15% off décor packages plus complimentary extras.',
  robots: { index: false, follow: false },
};

// Past-event photos from the Supabase portfolio/ folder (product-images bucket).
const PORTFOLIO = 'https://ukkqycjptuvabwbibcbg.supabase.co/storage/v1/object/public/product-images/portfolio/';
const photo = (file: string) => `${PORTFOLIO}${file}`;

const WHATSAPP = 'https://wa.me/6583937938?text=' + encodeURIComponent("Hi Balloons & Bliss! I'm an Alvernia Ladies Card member and I'd like to plan a celebration.");

const heroPhotos = [
  { file: '100-days.jpg', alt: '101 Days of Love baby celebration with blue and white balloons and baby photo cut-outs' },
  { file: 'celebration-1.jpg', alt: '100 Days of Sunshine celebration with yellow arches and baby cut-outs' },
  { file: 'gender-reveal.jpg', alt: 'Boy or girl gender reveal setup with pink and blue balloons' },
];

const gallery = [
  { file: 'celebration-33.jpg', occasion: '100 Days', theme: 'Unicorn dreams' },
  { file: 'lion-king-100-days.jpg', occasion: '100 Days', theme: 'Roars & cuddles' },
  { file: 'celebration-15.jpg', occasion: 'Baby thanksgiving', theme: 'Sleepy teddy bears' },
  { file: 'celebration-8.jpg', occasion: 'Christening', theme: 'Peach & gold' },
  { file: 'celebration-41.jpg', occasion: 'First birthday', theme: 'Rainbow bunny' },
  { file: 'little-traveller.jpg', occasion: 'First birthday', theme: 'Little traveller' },
  { file: 'celebration-2.jpg', occasion: 'First birthday', theme: 'Winter ONE-derland' },
  { file: 'miffy.jpg', occasion: 'First birthday', theme: 'Miffy in pink' },
];

const packages = [
  { name: 'Classic Setup', slug: 'classic-setup', price: 398, note: 'A beautiful, simple setup', items: ['1 custom backdrop', '2 themed cutouts', '1 pedestal'] },
  { name: 'Signature Setup', slug: 'signature-setup', price: 450, note: 'Most popular', items: ['2 custom backdrops', '2 themed cutouts', '2 pedestals', 'Number light or column'] },
  { name: 'Premium Setup', slug: 'premium-setup', price: 750, note: 'Full event styling', items: ['3+ backdrops or 1 large backdrop', '3+ themed cutouts', '3 pedestals', 'Entrance, wall & dessert table styling'] },
];

const benefits = [
  ['🎈', 'Premium balloon upgrade', 'Metallic, confetti, foil and number balloons.'],
  ['🖼️', 'Customised welcome board', 'Designed to match your theme.'],
  ['📱', 'Digital welcome sign', 'Personalised for your celebration.'],
  ['💌', 'Complimentary e-invite', 'A custom digital invitation for guests.'],
  ['⭐', 'Priority weekend booking', 'First access to popular weekend slots.'],
];

const occasions = ['Baby Welcome Home', 'Baby Showers', 'Gender Reveals', 'Full Month', '100 Days', 'First Birthdays', 'Birthdays', 'Christenings', 'Weddings', 'Proposals', 'Corporate Events'];

const memberPrice = (price: number) => `S$${(price * 0.85).toFixed(2).replace(/\.00$/, '')}`;

export default function AlverniaPage() {
  return <main className="alv">
    <header className="alv-top">
      <a className="alv-brand" href="/"><img src="/logo.png" alt="" /><span>Balloons <em>&amp;</em> Bliss</span></a>
      <span className="alv-member-pill">Alvernia Ladies Card · Member page</span>
      <a className="alv-btn alv-btn-small" href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp us</a>
    </header>

    <section className="alv-hero">
      <div className="alv-hero-copy">
        <p className="alv-kicker">For Alvernia Ladies Card members</p>
        <h1>Little moments,<br /><i>beautifully</i> celebrated.</h1>
        <p className="alv-lede">From welcome-home and 100 days to first birthdays, we design and set up balloon décor that makes your little one&apos;s milestones feel truly special.</p>
        <div className="alv-hero-offer">
          <img className="alv-card-thumb" src="/alvernia-ladies-card.png" alt="Alvernia Ladies Card" />
          <strong>15% OFF</strong>
          <div><b>All celebration packages</b><span>plus 5 complimentary member extras</span></div>
        </div>
        <div className="alv-actions">
          <a className="alv-btn" href={WHATSAPP} target="_blank" rel="noreferrer">Claim my member benefit <span aria-hidden>→</span></a>
          <a className="alv-link" data-alvernia-guide-cta href="#guide">Get the FREE celebration guide</a>
        </div>
      </div>
      <div className="alv-hero-photos">
        {heroPhotos.map((p, i) => <figure key={p.file} className={`alv-hero-photo alv-hero-photo-${i + 1}`}><img src={photo(p.file)} alt={p.alt} fetchPriority={i === 0 ? 'high' : 'auto'} /></figure>)}
        <div className="alv-sticker"><strong>15%</strong><span>member<br />discount</span></div>
      </div>
    </section>

    <div className="alv-strip">
      <span>✓ Fully customised to your theme</span><span>✓ Setup &amp; delivery across Singapore</span><span>✓ Packages from S$398</span>
    </div>

    <section className="alv-section" id="gallery">
      <div className="alv-head">
        <p className="alv-kicker">Celebrations we&apos;ve crafted</p>
        <h2>Milestones we&apos;ve <i>styled</i></h2>
        <p>A few of the baby and first-birthday setups we&apos;ve created for families across Singapore.</p>
      </div>
      <div className="alv-gallery">
        {gallery.map((g) => <figure key={g.file} className="alv-gallery-item">
          <img src={photo(g.file)} alt={`${g.occasion} balloon décor: ${g.theme}`} loading="lazy" />
          <figcaption><b>{g.occasion}</b><span>{g.theme}</span></figcaption>
        </figure>)}
      </div>
      <p className="alv-center"><a className="alv-btn alv-btn-outline" href="/portfolio">View all our work <span aria-hidden>→</span></a></p>
    </section>

    <section className="alv-benefits" id="benefits">
      <div className="alv-section">
        <div className="alv-head">
          <p className="alv-kicker">Your card, your perks</p>
          <h2>Exclusive member <i>benefits</i></h2>
        </div>
        <div className="alv-benefit-layout">
          <div className="alv-benefit-side">
          <img className="alv-card" src="/alvernia-ladies-card.png" alt="Alvernia Ladies Card by Mount Alvernia Hospital and PIAS" />
          <div className="alv-discount"><span>Member exclusive</span><strong>15%</strong><b>OFF</b><p>Classic, Signature &amp; Premium décor packages</p></div>
          </div>
          <ul className="alv-benefit-list">
            {benefits.map(([icon, title, copy]) => <li key={title}><span aria-hidden>{icon}</span><div><h3>{title}</h3><p>{copy}</p></div><em>Complimentary</em></li>)}
          </ul>
        </div>
      </div>
    </section>

    <section className="alv-section" id="packages">
      <div className="alv-head">
        <p className="alv-kicker">Choose your setup</p>
        <h2>Packages at <i>member prices</i></h2>
        <p>Every package includes custom colours and theme, plus stress-free setup and delivery at your venue.</p>
      </div>
      <div className="alv-packages">
        {packages.map((p) => <a key={p.slug} className={`alv-package${p.note === 'Most popular' ? ' alv-package-featured' : ''}`} href={`/catalogue/${p.slug}`}>
          <span className="alv-package-note">{p.note}</span>
          <h3>{p.name}</h3>
          <p className="alv-price"><s>From S${p.price}</s><strong>From {memberPrice(p.price)}</strong><small>with your Alvernia Ladies Card</small></p>
          <ul>{p.items.map((item) => <li key={item}>{item}</li>)}</ul>
          <span className="alv-package-cta">View package →</span>
        </a>)}
      </div>
    </section>

    <section className="alv-steps-wrap">
      <div className="alv-section">
        <div className="alv-head">
          <p className="alv-kicker">Simple as 1, 2, 3</p>
          <h2>How to claim your <i>benefits</i></h2>
        </div>
        <ol className="alv-steps">
          <li><span>1</span><h3>Message us</h3><p>WhatsApp us your date, venue and theme ideas, with a photo of your Alvernia Ladies Card.</p></li>
          <li><span>2</span><h3>Get your design</h3><p>We&apos;ll suggest a setup and send your quote with 15% off applied.</p></li>
          <li><span>3</span><h3>Celebrate</h3><p>We set everything up at your venue, so you can enjoy the moment.</p></li>
        </ol>
        <div className="alv-occasions" aria-label="Celebrations we cover">{occasions.map((o) => <span key={o}>{o}</span>)}</div>
      </div>
    </section>

    <section className="alv-section alv-guide" id="guide">
      <div className="alv-guide-copy">
        <p className="alv-kicker">A little gift for you</p>
        <h2>Your FREE<br /><i>Celebration Guide</i></h2>
        <p>Everything you need to plan your little one&apos;s special day, sent straight to your inbox.</p>
        <ul>
          <li>Celebration planning checklist</li>
          <li>Theme and décor ideas</li>
          <li>Suggested celebration timeline</li>
          <li>Cake, activity and photo area tips</li>
          <li>Budget planning tips</li>
        </ul>
        <img className="alv-guide-photo" src={photo('jungle-safari-3.jpg')} alt="Zac's first birthday safari setup" loading="lazy" />
      </div>
      <AlverniaForm />
    </section>

    <section className="alv-final">
      <h2>Ready to plan something <i>blissful?</i></h2>
      <p>Tell us your date and theme. We&apos;ll take care of the rest.</p>
      <a className="alv-btn alv-btn-light" href={WHATSAPP} target="_blank" rel="noreferrer">Chat with us on WhatsApp <span aria-hidden>→</span></a>
    </section>

    <footer className="alv-footer">
      <a className="alv-brand" href="/"><img src="/logo.png" alt="" /><span>Balloons <em>&amp;</em> Bliss</span></a>
      <p><a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp +65 8393 7938</a> · <a href="mailto:celebrate@balloonsandblisssg.com">celebrate@balloonsandblisssg.com</a> · <a href="/catalogue">All packages</a></p>
    </footer>
  </main>;
}
