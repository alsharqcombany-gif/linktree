const APP_LINKS = {
  android: 'https://play.google.com/store/apps/details?id=com.dynamic.suc',
  ios: 'https://apps.apple.com/sa/app/suc-car-rental/id6476980820',
  other: 'https://rebrand.ly/blozzrs',
};

function getAppLink() {
  if (typeof navigator === 'undefined') return APP_LINKS.other;
  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return APP_LINKS.android;
  const isIPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  if (/iphone|ipad|ipod/i.test(ua) || isIPadOS) return APP_LINKS.ios;
  return APP_LINKS.other;
}

const links = [
  { name: 'SUC App', description: 'Download our app.', href: getAppLink(), type: 'app' },
  { name: 'Website', description: 'Explore our website.', href: 'https://succar.com.sa/', type: 'website' },
  { name: 'Call us', description: '+966 9200 09262', href: 'tel:+966920009262', type: 'phone' },
  { name: 'Facebook', description: 'Follow us on Facebook.', href: 'https://www.facebook.com/suc.com.sa', type: 'facebook' },
  { name: 'Instagram', description: 'Follow us on Instagram.', href: 'https://www.instagram.com/', type: 'instagram' },
  { name: 'X', description: 'Follow us on X.', href: 'https://x.com/suc_car1', type: 'x' },
  { name: 'TikTok', description: 'Follow us on TikTok.', href: 'https://www.tiktok.com/@suc_car1?', type: 'tiktok' },
  { name: 'Snapchat', description: 'Follow us on Snapchat.', href: 'https://snapchat.com/t/uYaKrEax', type: 'snapchat' },
  { name: 'Locations', description: 'Find our branches.', href: '/locations.html', type: 'location' },
];

const TIKTOK_PATH = 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z';

function SocialIcon({ type }) {
  if (type === 'app') return <svg className="brand-icon" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="app-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b82f6" /><stop offset="1" stopColor="#1d4ed8" /></linearGradient></defs><rect width="24" height="24" rx="6" fill="url(#app-grad)" /><rect x="7.5" y="4.5" width="9" height="15" rx="2" fill="none" stroke="#fff" strokeWidth="1.6" /><path d="M12 8.3v5.2M9.9 11.5 12 13.6l2.1-2.1M10.8 17h2.4" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  if (type === 'website') return <svg className="brand-icon" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="web-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#22b8f0" /><stop offset="1" stopColor="#0a6fd6" /></linearGradient></defs><rect width="24" height="24" rx="6" fill="url(#web-grad)" /><g fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"><circle cx="12" cy="12" r="6.8" /><path d="M5.2 12h13.6M12 5.2c1.8 1.9 2.6 4.2 2.6 6.8s-.8 4.9-2.6 6.8c-1.8-1.9-2.6-4.2-2.6-6.8s.8-4.9 2.6-6.8Z" /></g></svg>;
  if (type === 'phone') return <svg className="brand-icon" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="phone-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fe07a" /><stop offset="1" stopColor="#1fb141" /></linearGradient></defs><rect width="24" height="24" rx="6" fill="url(#phone-grad)" /><path fill="#fff" transform="translate(4.8 4.8) scale(.6)" d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" /></svg>;
  if (type === 'facebook') return <svg className="brand-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11.5" fill="#fff" /><path fill="#1877F2" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" /></svg>;
  if (type === 'instagram') return <svg className="brand-icon" viewBox="0 0 24 24" aria-hidden="true"><defs><radialGradient id="ig-grad" cx="30%" cy="107%" r="150%"><stop offset="0" stopColor="#fdf497" /><stop offset=".05" stopColor="#fdf497" /><stop offset=".45" stopColor="#fd5949" /><stop offset=".6" stopColor="#d6249f" /><stop offset=".9" stopColor="#285AEB" /></radialGradient></defs><rect width="24" height="24" rx="6" fill="url(#ig-grad)" /><rect x="5" y="5" width="14" height="14" rx="4.2" fill="none" stroke="#fff" strokeWidth="1.8" /><circle cx="12" cy="12" r="3.4" fill="none" stroke="#fff" strokeWidth="1.8" /><circle cx="16.3" cy="7.7" r="1.05" fill="#fff" /></svg>;
  if (type === 'x') return <svg className="brand-icon" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#000" /><path fill="#fff" transform="translate(5.4 5.4) scale(.55)" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" /></svg>;
  if (type === 'tiktok') return <svg className="brand-icon" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#000" /><g transform="translate(5.6 5.2) scale(.55)"><path fill="#25F4EE" transform="translate(-.9 -.9)" d={TIKTOK_PATH} /><path fill="#FE2C55" transform="translate(.9 .9)" d={TIKTOK_PATH} /><path fill="#fff" d={TIKTOK_PATH} /></g></svg>;
  if (type === 'snapchat') return <svg className="brand-icon" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#FFFC00" /><path fill="#fff" stroke="#000" strokeWidth=".9" strokeLinejoin="round" d="M12 3.5c-2.9 0-4.9 2.1-4.9 5v2.6c-.5.3-1.1.2-1.5.1-.5-.1-.8.5-.4.8.6.5 1.4.7 1.9.9-.4 1.2-1.4 2.3-2.8 2.8-.4.1-.4.6 0 .8.6.3 1.3.4 1.8.5.2.3.2.9.5 1 .5.1 1.1-.1 1.8 0 .9.2 1.5 1.3 3.6 1.3s2.7-1.1 3.6-1.3c.7-.1 1.3.1 1.8 0 .3-.1.3-.7.5-1 .5-.1 1.2-.2 1.8-.5.4-.2.4-.7 0-.8-1.4-.5-2.4-1.6-2.8-2.8.5-.2 1.3-.4 1.9-.9.4-.3.1-.9-.4-.8-.4.1-1 .2-1.5-.1V8.5c0-2.9-2-5-4.9-5Z" /></svg>;
  if (type === 'location') return <svg className="brand-icon" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="loc-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff6b5b" /><stop offset="1" stopColor="#e1301f" /></linearGradient></defs><rect width="24" height="24" rx="6" fill="url(#loc-grad)" /><path fill="#fff" d="M12 4.6a5.3 5.3 0 0 0-5.3 5.3c0 3.9 5.3 9.5 5.3 9.5s5.3-5.6 5.3-9.5A5.3 5.3 0 0 0 12 4.6Zm0 7.3a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z" /></svg>;
  return null;
}

function App() {
  return (
    <main className="page-shell">
      <section className="profile" aria-label="SUC social links">
        <div className="brand-panel" role="img" aria-label="SUC cars background photo" />

        <div className="content-panel">
          <header className="profile-header">
            <h1>Find us<span>!</span></h1>
            <p className="intro">All the ways to connect with SUC.</p>
          </header>

          <nav className="link-list" aria-label="SUC links">
            {links.map((link, index) => {
              const contents = <><span className="social-icon"><SocialIcon type={link.type} /></span><span className="link-copy"><span className="link-title">{link.name}</span><span className="link-detail">{link.description}</span></span><span className="link-arrow" aria-hidden="true">›</span></>;
              return link.href ? (
                <a className={`link-card ${link.type}`} href={link.href} {...(link.href.startsWith('/') ? {} : { target: '_blank', rel: 'noreferrer' })} key={link.type} style={{ '--i': index }}>{contents}</a>
              ) : (
                <div className={`link-card ${link.type} pending-link`} aria-disabled="true" key={link.type} style={{ '--i': index }}>{contents}</div>
              );
            })}
          </nav>
        </div>
      </section>
    </main>
  );
}

export default App;
