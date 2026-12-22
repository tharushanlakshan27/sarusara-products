import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Leaf, Menu, X, TreePalm, Droplets, Recycle, Package, Mail, Phone, MapPin, Instagram, Facebook, MessageCircle } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const products = [
  { no: '01', title: 'Fresh Coconuts', copy: 'Nature’s original refreshment, harvested at just the right moment.', tag: 'Fresh from the tree', image: 'https://images.unsplash.com/photo-1550828484-0e3f9e6a6e3e?auto=format&fit=crop&w=900&q=85', tone: 'sage' },
  { no: '02', title: 'Coconut Milk', copy: 'Creamy coconut goodness for kitchens, cafés and food makers.', tag: 'Rich & versatile', image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?auto=format&fit=crop&w=900&q=85', tone: 'cream' },
  { no: '03', title: 'Coconut Shell', copy: 'Beautifully natural material with a second life in useful products.', tag: 'Made to be reused', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=85', tone: 'sand' },
  { no: '04', title: 'Husk & Coir', copy: 'A humble fibre with endless possibilities for everyday living.', tag: 'Earth-friendly fibre', image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=900&q=85', tone: 'clay' },
  { no: '05', title: 'Coconut Brooms', copy: 'Practical, sturdy and rooted in a tradition of natural craftsmanship.', tag: 'Everyday essentials', image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=85', tone: 'sage' },
];

function PalmTree({ className = '' }) {
  return <svg className={className} viewBox="0 0 420 610" fill="none" aria-hidden="true">
    <path d="M208 590C205 472 206 342 225 185" stroke="#785239" strokeWidth="19" strokeLinecap="round"/>
    <path d="M211 590C205 454 208 331 226 185" stroke="#B88A5B" strokeWidth="5" strokeLinecap="round" opacity=".7"/>
    <g stroke="#214F3B" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round">
      <path d="M226 190C153 104 69 96 24 123C91 129 139 155 196 205"/>
      <path d="M226 190C143 157 72 171 30 220C101 202 158 203 211 205"/>
      <path d="M226 190C163 214 121 270 118 329C161 278 195 242 228 208"/>
      <path d="M226 190C252 91 323 43 390 55C335 82 290 126 241 203"/>
      <path d="M226 190C284 135 362 135 405 175C335 166 282 184 239 207"/>
      <path d="M226 190C294 204 345 258 348 319C307 272 271 240 227 210"/>
      <path d="M226 190C220 100 237 47 273 16C271 84 254 143 234 201"/>
    </g>
    <g fill="#9A6A3C"><ellipse cx="219" cy="207" rx="16" ry="19"/><ellipse cx="241" cy="207" rx="14" ry="17"/><ellipse cx="231" cy="222" rx="13" ry="16"/></g>
    <g stroke="#477B55" strokeWidth="4" opacity=".75">
      <path d="M24 123l112 51M30 220l135-14M118 329l75-98M390 55L260 163M405 175l-150 18M348 319l-94-98M273 16l-34 153"/>
    </g>
  </svg>;
}

function Coconut({ className = '' }) {
  return <svg className={className} viewBox="0 0 180 150" fill="none" aria-hidden="true">
    <ellipse cx="87" cy="79" rx="57" ry="57" fill="#7C4E2D"/>
    <ellipse cx="87" cy="75" rx="51" ry="52" fill="#9A663C"/>
    <path d="M48 40c18-18 48-25 69-13M39 77c4 30 23 47 48 50" stroke="#C58E58" strokeWidth="5" strokeLinecap="round" opacity=".65"/>
    <circle cx="69" cy="68" r="4" fill="#3E2C20"/><circle cx="91" cy="64" r="4" fill="#3E2C20"/><circle cx="82" cy="83" r="4" fill="#3E2C20"/>
    <path d="M129 53c15 14 20 34 13 51" stroke="#C58E58" strokeWidth="4" strokeLinecap="round"/>
  </svg>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [['Our story', '#story'], ['Products', '#products'], ['Our promise', '#promise'], ['Contact', '#contact']];
  return <header className="header">
    <a className="brand" href="#home" aria-label="Sarusara Products home"><span className="brand-mark"><TreePalm size={23}/></span><span>SARUSARA<small>PRODUCTS</small></span></a>
    <nav className={open ? 'nav nav-open' : 'nav'}>{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}</nav>
    <a className="header-cta" href="#contact">Let’s talk <ArrowUpRight size={16}/></a>
    <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  </header>;
}

function App() {
  const heroRef = useRef(null);
  const storyRef = useRef(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-copy > *', { y: 35, opacity: 0, duration: 1, stagger: .13, ease: 'power3.out', delay: .2 });
      gsap.from('.hero-tree', { y: 65, opacity: 0, scale: .92, duration: 1.3, ease: 'power3.out', delay: .35 });
      gsap.to('.hero-tree', { y: 24, rotate: 1.5, ease: 'none', scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: 1 } });
      gsap.to('.falling-coconut', { y: 170, rotate: 230, ease: 'none', scrollTrigger: { trigger: storyRef.current, start: 'top 75%', end: 'bottom top', scrub: 1 } });

      gsap.fromTo('.journey-coconut', { y: -75, rotate: -28 }, { y: 65, rotate: 165, ease: 'none', scrollTrigger: { trigger: '.journey-section', start: 'top bottom', end: 'center center', scrub: 1 } });
      gsap.fromTo('.coconut-half.left', { x: 0, rotate: 0 }, { x: -34, rotate: -18, ease: 'none', scrollTrigger: { trigger: '.water-scene', start: 'top 75%', end: 'center center', scrub: 1 } });
      gsap.fromTo('.coconut-half.right', { x: 0, rotate: 0 }, { x: 34, rotate: 18, ease: 'none', scrollTrigger: { trigger: '.water-scene', start: 'top 75%', end: 'center center', scrub: 1 } });
      gsap.fromTo('.water-stream', { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.water-scene', start: 'top 60%', end: 'center 45%', scrub: 1 } });
      gsap.fromTo('.milk-stream', { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.milk-scene', start: 'top 65%', end: 'center 45%', scrub: 1 } });
      gsap.fromTo('.pour-cup', { y: 24, opacity: .6 }, { y: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.milk-scene', start: 'top 70%', end: 'center center', scrub: 1 } });
      gsap.utils.toArray('.reveal').forEach((el) => gsap.fromTo(el, { y: 45, opacity: 0 }, { y: 0, opacity: 1, duration: .85, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
      gsap.utils.toArray('.product-card').forEach((el, i) => gsap.fromTo(el, { y: 55, opacity: 0 }, { y: 0, opacity: 1, duration: .7, delay: (i % 2) * .12, scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
    });
    return () => ctx.revert();
  }, []);

  const submit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const message = [
      'Hello SARUSARA PRODUCTS,',
      '',
      'I would like to make an enquiry.',
      'Name: ' + form.get('name'),
      'Email: ' + form.get('email'),
      'Interested in: ' + (form.get('interest') || 'General enquiry'),
      'Message: ' + form.get('message')
    ].join('\n');
    window.open('https://wa.me/94771234567?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  return <div className="site-shell">
    <Header/>
    <main>
      <section className="hero" id="home" ref={heroRef}>
        <div className="hero-photo"></div><div className="hero-sun"></div><div className="hero-grain"></div>
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-line"></span> ROOTED IN NATURE · MADE FOR LIFE</span>
          <h1>Nature,<br/><em>in every</em><br/>form.</h1>
          <p>From the crown of the coconut tree to the things we use every day. Discover the goodness of coconut with Sarusara Products.</p>
          <div className="hero-actions"><a className="button button-dark" href="#products">Explore our products <ArrowRight size={17}/></a><a className="text-link" href="#story">Our story <ArrowDown size={15}/></a></div>
        </div>
        <div className="hero-art" aria-label="Illustration of a tropical coconut palm">
          <div className="hero-orbit orbit-one"></div><div className="hero-orbit orbit-two"></div>
          <PalmTree className="hero-tree"/>
          <div className="hero-note"><span>01 / 05</span><b>A little<br/>closer to nature.</b></div>
          <div className="hero-stamp">PURE<br/><span>&</span><br/>NATURAL</div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO DISCOVER</span><div className="scroll-track"><i/></div><span>EST. IN SRI LANKA</span></div>
        <div className="hero-side">SARUSARA PRODUCTS — THE COCONUT COLLECTION</div>
      </section>

      <section className="intro-section" id="story" ref={storyRef}>
        <div className="intro-top"><span className="section-kicker">A TREE WITH MANY GIFTS</span><span className="intro-index">01 — THE BEGINNING</span></div>
        <div className="intro-grid">
          <div className="intro-heading reveal"><span className="falling-coconut"><Coconut/></span><h2>One tree.<br/><em>Endless</em> possibilities.</h2></div>
          <div className="intro-copy reveal"><p className="large-copy">There is something remarkable about the coconut palm. Almost every part has a purpose — nourishing us, helping us create, and making everyday life a little more natural.</p><p>At Sarusara Products, we celebrate this versatile gift of nature with a collection of coconut products for homes, businesses and makers.</p><a href="#promise" className="underlined-link">Discover what we believe <ArrowUpRight size={16}/></a></div>
        </div>
        <div className="intro-bottom"><span>01</span><div></div><span>FROM NATURE, WITH PURPOSE</span></div>
      </section>


      <section className="journey-section" id="journey">
        <div className="journey-heading reveal">
          <span className="section-kicker">FOLLOW THE COCONUT</span>
          <h2>From the tree<br/><em>to your table.</em></h2>
          <p>One remarkable fruit, a world of natural goodness. Scroll through its journey.</p>
        </div>
        <div className="journey-scenes">
          <article className="journey-scene fall-scene">
            <div className="scene-top"><span>01 / HARVEST</span><span>THE BEGINNING</span></div>
            <div className="fall-art">
              <div className="mini-palm"><PalmTree/></div>
              <div className="journey-coconut"><Coconut/></div>
              <div className="ground-shadow"></div>
            </div>
            <div className="scene-copy"><span className="scene-icon"><TreePalm size={18}/></span><h3>Grown under<br/>the island sun.</h3><p>It all begins with the coconut palm — a familiar part of the Sri Lankan landscape.</p></div>
          </article>
          <article className="journey-scene water-scene">
            <div className="scene-top"><span>02 / REFRESH</span><span>PURE & SIMPLE</span></div>
            <div className="water-art">
              <div className="open-coconut">
                <div className="coconut-half left"><span className="coconut-flesh"/></div>
                <div className="coconut-half right"><span className="coconut-flesh"/></div>
              </div>
              <div className="water-stream"></div>
              <div className="water-glass"><span className="water-fill"></span></div>
              <span className="water-drop drop-one"></span><span className="water-drop drop-two"></span>
            </div>
            <div className="scene-copy"><span className="scene-icon"><Droplets size={18}/></span><h3>A little taste<br/>of refreshment.</h3><p>Fresh coconut water is nature’s simple way to refresh and revive.</p></div>
          </article>
          <article className="journey-scene milk-scene">
            <div className="scene-top"><span>03 / CREATE</span><span>CREAMY GOODNESS</span></div>
            <div className="milk-art">
              <div className="milk-coconut"><Coconut/></div>
              <div className="milk-stream"></div>
              <div className="pour-cup"><span className="cup-milk"></span><span className="cup-handle"></span></div>
              <span className="milk-sparkle sparkle-one">✳</span><span className="milk-sparkle sparkle-two">✧</span>
            </div>
            <div className="scene-copy"><span className="scene-icon"><Package size={18}/></span><h3>Made for the<br/>things you love.</h3><p>From creamy coconut milk to useful everyday materials, the possibilities keep growing.</p></div>
          </article>
        </div>
        <div className="journey-foot"><span>THE COCONUT HAS MANY STORIES TO TELL</span><a href="#products">Explore the collection <ArrowDown size={15}/></a></div>
      </section>
\n      <section className="products-section" id="products">
        <div className="section-heading reveal"><div><span className="section-kicker">THE SARUSARA COLLECTION</span><h2>Good things grow<br/><em>from one tree.</em></h2></div><p>Explore our range of coconut products — natural essentials, useful materials and simple goodness for everyday life.</p></div>
        <div className="product-grid">
          {products.map((p) => <article className={'product-card '+p.tone} key={p.no}>
            <div className="product-image"><img src={p.image} alt={p.title} loading="lazy"/><span className="product-number">{p.no}</span><span className="product-arrow"><ArrowUpRight size={20}/></span></div>
            <div className="product-info"><div><span className="product-tag">{p.tag}</span><h3>{p.title}</h3><p>{p.copy}</p></div><a href="#contact" aria-label={'Enquire about '+p.title}><ArrowRight size={19}/></a></div>
          </article>)}
        </div>
        <div className="collection-foot"><span>FIVE EXPRESSIONS OF ONE INCREDIBLE FRUIT</span><a href="#contact">Ask about our full range <ArrowUpRight size={16}/></a></div>
      </section>

      <section className="story-band">
        <div className="story-image"><img src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1300&q=85" alt="Sunlit tropical coast" loading="lazy"/><div className="image-caption">THE ISLAND THAT INSPIRES US</div></div>
        <div className="story-panel reveal"><span className="section-kicker">A SRI LANKAN SPIRIT</span><h2>Grounded in<br/><em>goodness.</em></h2><p>Inspired by the generous coconut palm and the resourcefulness of island life, Sarusara Products brings together a world of coconut essentials under one name.</p><a className="button button-light" href="#contact">Get to know us <ArrowRight size={16}/></a><span className="panel-decoration">S</span></div>
      </section>

      <section className="promise-section" id="promise">
        <div className="promise-head reveal"><span className="section-kicker">THE SARUSARA PROMISE</span><h2>Nature does it best.<br/><em>We make the most of it.</em></h2></div>
        <div className="promise-grid">
          <div className="promise-item reveal"><span className="promise-icon"><Leaf/></span><span className="promise-no">01</span><h3>Inspired by nature</h3><p>We celebrate the versatility and everyday value of the coconut.</p></div>
          <div className="promise-item reveal"><span className="promise-icon"><Recycle/></span><span className="promise-no">02</span><h3>Made to be useful</h3><p>From food ingredients to natural fibres, every product has a purpose.</p></div>
          <div className="promise-item reveal"><span className="promise-icon"><Package/></span><span className="promise-no">03</span><h3>Many ways to connect</h3><p>Products for households, retailers, makers and businesses.</p></div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-left reveal"><span className="section-kicker">LET’S START SOMETHING NATURAL</span><h2>Looking for<br/><em>coconut goodness?</em></h2><p>Tell us what you need. We’d love to hear from you and help you find the right products.</p>
          <div className="contact-details"><a href="tel:+94771234567"><Phone size={17}/> +94 77 123 4567 <small>Demo contact — update with the company number</small></a><a href="mailto:hello@sarusaraproducts.lk"><Mail size={17}/> hello@sarusaraproducts.lk</a><span><MapPin size={17}/> Sri Lanka</span></div>
        </div>
        <form className="contact-form reveal" onSubmit={submit}>
          {sent ? <div className="success-message"><span>✓</span><h3>Thank you for reaching out.</h3><p>WhatsApp should open with your enquiry details. If it did not, please use the WhatsApp chat button.</p><button type="button" className="text-link" onClick={() => setSent(false)}>Send another enquiry</button></div> : <>
            <label>Your name<input required name="name" placeholder="How should we call you?"/></label>
            <label>Email address<input required type="email" name="email" placeholder="you@example.com"/></label>
            <label>What are you interested in?<select name="interest" defaultValue=""><option value="" disabled>Select a product category</option><option>Fresh coconuts</option><option>Coconut milk</option><option>Coconut shells</option><option>Husks & coir</option><option>Brooms</option><option>Other / bulk enquiry</option></select></label>
            <label>Your message<textarea required name="message" rows="3" placeholder="Tell us a little about what you need..."/></label>
            <button className="button button-dark submit-button" type="submit">Send enquiry via WhatsApp <MessageCircle size={17}/></button>
          </>}
        </form>
      </section>
    </main>
    <a className="whatsapp-float" href="https://wa.me/94771234567?text=Hello%20Sarusara%20Products%2C%20I%20would%20like%20to%20make%20an%20enquiry." target="_blank" rel="noreferrer" aria-label="Chat with Sarusara Products on WhatsApp"><MessageCircle size={22}/><span>Chat with us</span></a>\n    <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark"><TreePalm size={22}/></span><span>SARUSARA<small>PRODUCTS</small></span></a><span className="footer-line">NATURE, IN EVERY FORM.</span><div className="socials"><a href="#contact" aria-label="Instagram"><Instagram size={17}/></a><a href="#contact" aria-label="Facebook"><Facebook size={17}/></a></div><small>© {new Date().getFullYear()} Sarusara Products. All rights reserved.</small></footer>
  </div>;
}

export default App;