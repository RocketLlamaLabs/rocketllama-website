import Image from "next/image";
import Link from "next/link";

// Footer for version 7: the version 2 layout in the Rocket Llama colors,
// with the stacked logo (mascot, then Rocket / Llama on two lines).
// Phones: a slim "Schedule a call" bar fixed to the bottom of the screen. It shows once the visitor has
// scrolled past most of the first screen, hides again when the footer comes into view, and never shows on
// the booking pages (they are the form). Hidden on wider screens by CSS (v7.css .mbar).
// Phone "More" buttons: open or close the section they sit in (v7.css shortens closed sections on phones).
const MORE_SCRIPT = "(function(){if(window.__more)return;window.__more=1;document.addEventListener('click',function(e){var b=e.target.closest('.v7 .more-t');if(!b)return;var s=b.closest('section');var o=!s.classList.contains('open');s.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'Less':'More'})})()";
const MBAR_SCRIPT = "(function(){if(window.__mbar)return;window.__mbar=1;function u(){var b=document.querySelector('.mbar');if(!b)return;var show=scrollY>innerHeight*0.6&&!/^\\/(book|qualify|audit|free-audit)(\\/|$)/.test(location.pathname);var f=document.querySelector('footer');if(show&&f&&f.getBoundingClientRect().top<innerHeight)show=false;b.classList.toggle('on',show)}addEventListener('scroll',u,{passive:true});addEventListener('resize',u);setInterval(u,800);u()})()";

export function V7Footer({ note: _note }: { note: string }) {
  return (
    <>
    <div className="mbar" role="region" aria-label="Schedule a call">
      <a className="btn" href="/book">Schedule a call</a>
      <span>Free audit on the call.<br />No obligation.</span>
    </div>
    <script dangerouslySetInnerHTML={{ __html: MBAR_SCRIPT }} />
    <script dangerouslySetInnerHTML={{ __html: MORE_SCRIPT }} />
    <footer>
      {/* Desktop and tablets: logo and social icons on the left, the page links and the contact details in two
          labelled columns, then the copyright and policies in small print under a rule. Phones (≤700px,
          v7.css): the compact layout below it. */}
      <div className="wrap fd">
        <div className="fd-top">
          <div className="fd-brand">
            <Link className="wm" href="/" aria-label="Rocket Llama Labs home">
              <Image
                src="/brand/logo-nav.svg"
                alt="Rocket Llama Labs"
                width={249}
                height={40}
              />
            </Link>
            <span className="fd-social"><a className="social" href="https://www.facebook.com/rocketllamalabs" target="_blank" rel="me noopener" aria-label="Rocket Llama Labs on Facebook" title="Facebook"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z"/></svg></a><a className="social" href="https://www.instagram.com/rocketllamalabs/" target="_blank" rel="me noopener" aria-label="Rocket Llama Labs on Instagram" title="Instagram"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><defs><radialGradient id="ig-grad" cx="30%" cy="107%" r="150%"><stop offset="0" stopColor="#fdf497" /><stop offset=".05" stopColor="#fdf497" /><stop offset=".45" stopColor="#fd5949" /><stop offset=".6" stopColor="#d6249f" /><stop offset=".9" stopColor="#285aeb" /></radialGradient></defs><rect width="24" height="24" rx="6" fill="url(#ig-grad)" /><rect x="5" y="5" width="14" height="14" rx="4" fill="none" stroke="#fff" strokeWidth="1.8" /><circle cx="12" cy="12" r="3.3" fill="none" stroke="#fff" strokeWidth="1.8" /><circle cx="16.3" cy="7.7" r="1.05" fill="#fff" /></svg></a></span>
          </div>
          <nav className="fd-col" aria-label="Footer">
            <h2>Explore</h2>
            <Link href="/services">Services</Link>
            <Link href="/industries">Industries</Link>
            <Link href="/about">About</Link>
            <Link href="/blog">Blog</Link>
          </nav>
          <div className="fd-col">
            <h2>Get started</h2>
            <Link href="/book">Schedule a call</Link>
            <Link href="/free-audit/start">Get a free audit</Link>
          </div>
          <div className="fd-col">
            <h2>Contact</h2>
            <a href="tel:+18558757200">(855) 875-7200</a>
            <a href="tel:+14808855700">(480) 885-5700</a>
            <a href="mailto:info@rocketllamalabs.com">info@rocketllamalabs.com</a>
          </div>
        </div>
        <div className="fd-bottom">
          <span>&copy; 2026 Rocket Llama Labs LLC</span>
          <span className="fd-legal"><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Website Policy</Link><Link href="/ai-policy">AI Policy</Link></span>
        </div>
      </div>
      <div className="wrap ft">
        <div className="ft-row">
          <Link className="wm" href="/" aria-label="Rocket Llama Labs home">
            <Image
              src="/brand/logo-nav.svg"
              alt="Rocket Llama Labs"
              width={249}
              height={40}
            />
          </Link>
          <span className="ft-social"><a className="social" href="https://www.facebook.com/rocketllamalabs" target="_blank" rel="me noopener" aria-label="Rocket Llama Labs on Facebook" title="Facebook"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z"/></svg></a><a className="social" href="https://www.instagram.com/rocketllamalabs/" target="_blank" rel="me noopener" aria-label="Rocket Llama Labs on Instagram" title="Instagram"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><defs><radialGradient id="ig-grad-m" cx="30%" cy="107%" r="150%"><stop offset="0" stopColor="#fdf497" /><stop offset=".05" stopColor="#fdf497" /><stop offset=".45" stopColor="#fd5949" /><stop offset=".6" stopColor="#d6249f" /><stop offset=".9" stopColor="#285aeb" /></radialGradient></defs><rect width="24" height="24" rx="6" fill="url(#ig-grad-m)" /><rect x="5" y="5" width="14" height="14" rx="4" fill="none" stroke="#fff" strokeWidth="1.8" /><circle cx="12" cy="12" r="3.3" fill="none" stroke="#fff" strokeWidth="1.8" /><circle cx="16.3" cy="7.7" r="1.05" fill="#fff" /></svg></a></span>
        </div>
        <nav className="ft-links" aria-label="Footer"><Link href="/services">Services</Link><Link href="/industries">Industries</Link><Link href="/about">About</Link><Link href="/blog">Blog</Link><Link href="/book">Schedule a call</Link><Link href="/free-audit/start">Get a free audit</Link></nav>
        <span className="ft-contact"><a className="ft-mail" href="tel:+18558757200">(855) 875-7200</a><a className="ft-mail" href="tel:+14808855700">(480) 885-5700</a><a className="ft-mail" href="mailto:info@rocketllamalabs.com">info@rocketllamalabs.com</a></span>
        <div className="ft-bottom"><span>&copy; 2026 Rocket Llama Labs LLC</span><span className="ft-legal"><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Website Policy</Link><Link href="/ai-policy">AI Policy</Link></span></div>
      </div>
    </footer>
    </>
  );
}
