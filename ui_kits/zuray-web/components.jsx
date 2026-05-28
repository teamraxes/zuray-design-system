// ZURAY web kit — shared chrome components
// Used across all pages via window. (Header, Footer, FloatingCTA, MobileBottomNav, ProductCard, ...)

const { useState, useEffect, useRef } = React;

// ---- tiny icon helpers (lucide-style 1.5px stroke, inline) ----
const I = ({ d, size = 20, fill = 'none', stroke = 'currentColor', children, viewBox = '0 0 24 24' }) => (
  <svg width={size} height={size} viewBox={viewBox} fill={fill} stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {d ? <path d={d} /> : children}
  </svg>
);
const Icon = {
  Search:   (p) => <I {...p}><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></I>,
  User:     (p) => <I {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></I>,
  Bag:      (p) => <I {...p}><path d="M6 7h12l-1 13H7L6 7Z" /><path d="M9 7a3 3 0 0 1 6 0" /></I>,
  Heart:    (p) => <I {...p}><path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.5-7 10-7 10Z" /></I>,
  MapPin:   (p) => <I {...p}><path d="M12 22s-7-7.3-7-12a7 7 0 0 1 14 0c0 4.7-7 12-7 12Z" /><circle cx="12" cy="10" r="2.5" /></I>,
  Phone:    (p) => <I {...p}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 2.5a2 2 0 0 1-.5 2L8 9.5a16 16 0 0 0 6 6l1.3-1.1a2 2 0 0 1 2-.5l2.5.5a2 2 0 0 1 1.7 2Z" /></I>,
  Message:  (p) => <I {...p}><path d="M21 12a8 8 0 0 1-12 7l-5 1 1-5a8 8 0 1 1 16-3Z" /></I>,
  Telegram: (p) => <I {...p}><path d="M22 3 2 11l6 2 2 6 4-4 6 5 2-17Z" /></I>,
  PhoneRing:(p) => <I {...p}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 2.5a2 2 0 0 1-.5 2L8 9.5a16 16 0 0 0 6 6l1.3-1.1a2 2 0 0 1 2-.5l2.5.5a2 2 0 0 1 1.7 2Z" /><path d="M16 2a6 6 0 0 1 6 6" /><path d="M16 6a2 2 0 0 1 2 2" /></I>,
  Home:     (p) => <I {...p}><path d="M3 11 12 3l9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V11Z" /></I>,
  Grid:     (p) => <I {...p}><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></I>,
  Star:     (p) => <I {...p}><path d="m12 3 2.6 5.6 6.1.6-4.6 4.2 1.4 6L12 16.7 6.5 19.4 7.9 13.4 3.3 9.2l6.1-.6L12 3Z" fill="currentColor" stroke="none" /></I>,
  ArrowRight:(p)=> <I {...p}><path d="M5 12h14" /><path d="m13 5 7 7-7 7" /></I>,
  Plus:     (p) => <I {...p}><path d="M12 5v14M5 12h14" /></I>,
  Minus:    (p) => <I {...p}><path d="M5 12h14" /></I>,
  X:        (p) => <I {...p}><path d="M6 6l12 12M18 6 6 18" /></I>,
  Chevron:  (p) => <I {...p}><path d="m9 6 6 6-6 6" /></I>,
};
window.ZIcon = Icon;

// ---------------------------------------------------------------- Header
function Header({ active }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = [
    { href: 'index.html',    label: 'Главная',     k: 'home' },
    { href: 'catalog.html',  label: 'Каталог',     k: 'catalog' },
    { href: 'about.html',    label: 'О компании',  k: 'about' },
    { href: '#',             label: 'Производство',k: 'tour' },
    { href: '#',             label: 'Оптовикам',   k: 'wholesale' },
    { href: '#',             label: 'Доставка',    k: 'delivery' },
    { href: '#',             label: 'Контакты',    k: 'contacts' },
  ];
  return (
    <header className={'zr-header' + (scrolled ? ' is-scrolled' : '')}>
      <div className="container">
        <div className="zr-header-inner">
          <a href="index.html" className="zr-logo" aria-label="ZURAY">
            <img src="../../assets/logo/zuray-logo.svg" alt="ZURAY" />
          </a>
          <nav className="zr-nav">
            {links.map(l => (
              <a key={l.k} href={l.href} className={active === l.k ? 'is-active' : ''}>{l.label}</a>
            ))}
          </nav>
          <div className="zr-header-tools">
            <div className="zr-search-wrap">
              <Icon.Search size={16} />
              <input className="zr-search-input" placeholder="Поиск по каталогу" />
            </div>
            <button className="zr-icon-btn" aria-label="Избранное"><Icon.Heart /></button>
            <button className="zr-icon-btn" aria-label="Аккаунт"><Icon.User /></button>
            <button className="zr-icon-btn" aria-label="Корзина">
              <Icon.Bag />
              <span className="zr-cart-count">2</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
window.Header = Header;

// ---------------------------------------------------------------- Footer
function Footer() {
  return (
    <footer className="zr-footer">
      <div className="container">
        <div className="zr-footer-top">
          <div>
            <h4>Каталог</h4>
            <ul>
              <li><a href="catalog.html">Комплексы</a></li>
              <li><a href="catalog.html">Домики</a></li>
              <li><a href="catalog.html">Когтеточки</a></li>
              <li><a href="catalog.html">Лежанки и гамаки</a></li>
              <li><a href="catalog.html">Сменные элементы</a></li>
            </ul>
          </div>
          <div>
            <h4>О компании</h4>
            <ul>
              <li><a href="about.html">О ZURAY</a></li>
              <li><a href="#">Производство</a></li>
              <li><a href="#">Экскурсия на цех</a></li>
              <li><a href="#">Оптовикам</a></li>
              <li><a href="#">Индивидуальный заказ</a></li>
            </ul>
          </div>
          <div>
            <h4>Помощь</h4>
            <ul>
              <li><a href="#">Доставка и оплата</a></li>
              <li><a href="#">Возврат и обмен</a></li>
              <li><a href="#">Гарантия</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Уход за мебелью</a></li>
            </ul>
          </div>
          <div>
            <h4>Связь</h4>
            <ul>
              <li><a href="tel:+78001234567">8 (800) 123-45-67</a></li>
              <li><a href="mailto:hello@zuray.ru">hello@zuray.ru</a></li>
              <li><a href="#">Telegram</a></li>
              <li><a href="#">VK</a></li>
            </ul>
          </div>
        </div>

        <div className="zr-footer-mid">
          <div className="zr-footer-logo">
            <img src="../../assets/logo/zuray-logo-white.svg" alt="ZURAY" />
          </div>
          <p>ZURAY — производственная компания. Мы делаем кошачью мебель с 2018 года в собственной мастерской под Москвой. Отправляем по всей России, принимаем заказы на индивидуальные комплексы.</p>
          <details className="req-accordion">
            <summary>Реквизиты</summary>
            <div className="req-accordion-body">
              ООО «ЗУРАЙ»<br/>
              ИНН 7700000000<br/>
              ОГРН 1187700000000<br/>
              Юр. адрес: г. Москва<br/>
            </div>
          </details>
        </div>

        <div className="zr-footer-bottom">
          <span>© 2018–2026 ZURAY. Все права защищены.</span>
          <span>Платежи через Robokassa · Доставка СДЭК, Boxberry, Почта России</span>
        </div>
      </div>
    </footer>
  );
}
window.Footer = Footer;

// ---------------------------------------------------------------- FloatingCTA
function FloatingCTA() {
  return (
    <div className="floating-cta">
      <button aria-label="Max чат"><Icon.Message /><span className="tooltip">Чат с Max</span></button>
      <button aria-label="Telegram"><Icon.Telegram /><span className="tooltip">Telegram</span></button>
      <button aria-label="Позвонить"><Icon.Phone /><span className="tooltip">Позвонить</span></button>
      <button aria-label="Обратный звонок"><Icon.PhoneRing /><span className="tooltip">Обратный звонок</span></button>
    </div>
  );
}
window.FloatingCTA = FloatingCTA;

// ---------------------------------------------------------------- MobileBottomNav
function MobileBottomNav({ active }) {
  const items = [
    { k: 'home',     icon: Icon.Home,   label: 'Главная',    href: 'index.html' },
    { k: 'catalog',  icon: Icon.Grid,   label: 'Каталог',    href: 'catalog.html' },
    { k: 'search',   icon: Icon.Search, label: 'Поиск',      href: '#' },
    { k: 'wishlist', icon: Icon.Heart,  label: 'Избранное',  href: '#' },
    { k: 'cart',     icon: Icon.Bag,    label: 'Корзина',    href: '#' },
  ];
  return (
    <nav className="mobile-bottom-nav">
      <div className="mobile-bottom-nav-inner">
        {items.map(it => (
          <a key={it.k} href={it.href} className={active === it.k ? 'is-active' : ''}>
            <it.icon size={22} />
            <span>{it.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
window.MobileBottomNav = MobileBottomNav;

// ---------------------------------------------------------------- ProductCard
function fmt(n) { return n.toLocaleString('ru-RU').replace(/,/g, ' '); }
function ProductCard({ p, onAdd }) {
  const isSale = !!p.oldPrice;
  return (
    <a href="product.html" className="product-card" style={{ textDecoration: 'none' }}>
      <div className="image-wrap">
        <img src={p.image} alt={p.name} loading="lazy" />
        {p.badges?.length > 0 && (
          <div className="badges">
            {p.badges.map((b, i) => (
              <span key={i} className={'pill pill-' + b.kind}>{b.text}</span>
            ))}
          </div>
        )}
        <button className="wishlist" aria-label="В избранное" onClick={(e)=>{e.preventDefault();}}>
          <Icon.Heart size={18} />
        </button>
      </div>
      <div className="body">
        <div className="name">{p.name}</div>
        <div className="price-line">
          <span className={'price' + (isSale ? ' is-sale' : '')}>{fmt(p.price)} ₽</span>
          {isSale && <span className="price-old">{fmt(p.oldPrice)} ₽</span>}
        </div>
        <div className="swatches">
          {p.swatches.slice(0, 4).map((c, i) => (
            <span key={i} className="swatch" style={{ background: c }} />
          ))}
          {p.swatches.length > 4 && <span className="swatch-more">+{p.swatches.length - 4}</span>}
        </div>
        <button className="btn btn-primary btn-block cart-btn"
          onClick={(e)=>{ e.preventDefault(); onAdd && onAdd(p); }}>
          В корзину
        </button>
      </div>
    </a>
  );
}
window.ProductCard = ProductCard;
window.fmtMoney = fmt;

// ---------------------------------------------------------------- Toast
function useToast() {
  const [msg, setMsg] = useState(null);
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(null), 2200);
    return () => clearTimeout(t);
  }, [msg]);
  const el = msg ? <div className={'toast in'}>{msg}</div> : null;
  return [el, setMsg];
}
window.useToast = useToast;

// ---------------------------------------------------------------- ScrollReveal helper
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('in'), i * 80);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
window.useReveal = useReveal;

// ---------------------------------------------------------------- Page wrapper
function Page({ active, children }) {
  useReveal();
  const [toast, setToast] = useToast();
  window.zurayToast = setToast;
  return (
    <React.Fragment>
      <Header active={active} />
      <main>{children}</main>
      <Footer />
      <FloatingCTA />
      <MobileBottomNav active={active} />
      {toast}
    </React.Fragment>
  );
}
window.Page = Page;
