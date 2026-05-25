// Shared UI components for السلّة

// ─── Icons (simple, single-stroke) ────────────────────────────
const Icon = ({ name, size = 22, color = 'currentColor', strokeWidth = 1.8 }) => {
  const p = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    stroke: color, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'home':     return <svg {...p}><path d="M3 11l9-7 9 7v9a2 2 0 0 1-2 2h-4v-7h-6v7H5a2 2 0 0 1-2-2z"/></svg>;
    case 'grid':     return <svg {...p}><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>;
    case 'cart':     return <svg {...p}><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.2a2 2 0 0 0 2-1.5L20.5 8H7"/><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/></svg>;
    case 'receipt':  return <svg {...p}><path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/></svg>;
    case 'user':     return <svg {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>;
    case 'search':   return <svg {...p}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>;
    case 'plus':     return <svg {...p}><path d="M12 5v14M5 12h14"/></svg>;
    case 'minus':    return <svg {...p}><path d="M5 12h14"/></svg>;
    case 'close':    return <svg {...p}><path d="M6 6l12 12M18 6l-12 12"/></svg>;
    case 'chev-down':return <svg {...p}><path d="M6 9l6 6 6-6"/></svg>;
    case 'chev-back':return <svg {...p}><path d="M9 6l6 6-6 6"/></svg>; // RTL back = chevron pointing right
    case 'pin':      return <svg {...p}><path d="M12 21s7-7.5 7-13a7 7 0 0 0-14 0c0 5.5 7 13 7 13z"/><circle cx="12" cy="8" r="2.5"/></svg>;
    case 'clock':    return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case 'truck':    return <svg {...p}><path d="M3 7h12v9H3z"/><path d="M15 10h4l2 3v3h-6"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg>;
    case 'check':    return <svg {...p}><path d="M5 12l5 5L20 7"/></svg>;
    case 'heart':    return <svg {...p}><path d="M12 21s-8-5-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 6-8 11-8 11z"/></svg>;
    case 'spark':    return <svg {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/></svg>;
    case 'phone':    return <svg {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>;
    case 'wallet':   return <svg {...p}><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M16 13h2"/><path d="M3 9h18"/></svg>;
    case 'card':     return <svg {...p}><rect x="2.5" y="6" width="19" height="13" rx="2"/><path d="M2.5 10h19M6 15h3"/></svg>;
    case 'cash':     return <svg {...p}><rect x="2.5" y="7" width="19" height="11" rx="2"/><circle cx="12" cy="12.5" r="2.5"/><path d="M6 11v3M18 11v3"/></svg>;
    case 'leaf':     return <svg {...p}><path d="M4 20c0-8 6-14 16-14 0 10-6 16-14 16-1 0-2-1-2-2z"/><path d="M4 20l9-9"/></svg>;
    default:         return null;
  }
};

// ─── Placeholder (product image stand-in, real-photo first) ──
const Placeholder = ({ tint = 'leaf', label, tag = 'صورة', size = 'lg', stripes = true, src }) => {
  const [errored, setErrored] = React.useState(false);
  const [loaded, setLoaded]   = React.useState(false);
  const showImg = src && !errored;
  const style = { background: `var(--tint-${tint})` };
  return (
    <div className={`ph ${stripes && !showImg ? 'ph-bg-stripes' : ''} ${size === 'sm' ? 'ph-sm' : ''} ${showImg ? 'ph-img' : ''}`} style={style}>
      {showImg ? (
        <img src={src} alt={label || ''}
             loading="lazy"
             onLoad={() => setLoaded(true)}
             onError={() => setErrored(true)}
             style={{ opacity: loaded ? 1 : 0 }} />
      ) : (
        <>
          <div className="ph-label">{label}</div>
          {size !== 'sm' && <div className="ph-tag">{tag}</div>}
        </>
      )}
    </div>
  );
};

// ─── Qty stepper ──────────────────────────────────────────────
const Stepper = ({ value, onChange, light = false }) => (
  <div className={`stepper ${light ? 'stepper-light' : ''}`}>
    <button onClick={() => onChange(Math.max(0, value - 1))} aria-label="ناقص">−</button>
    <div className="qty">{value}</div>
    <button onClick={() => onChange(value + 1)} aria-label="زيادة">+</button>
  </div>
);

// ─── Tag (sale / fresh / new) ─────────────────────────────────
const Tag = ({ kind }) => {
  const labels = { sale: 'خصم', fresh: 'طازج', new: 'جديد' };
  if (!kind) return null;
  return <span className={`tag tag-${kind}`}>{labels[kind] || kind}</span>;
};

// ─── Currency ─────────────────────────────────────────────────
const Money = ({ n, was, big = false }) => (
  <div className="col" style={{ alignItems: 'flex-start' }}>
    <div className="row gap-4" style={{ alignItems: 'baseline' }}>
      <span className="price-now" style={big ? { fontSize: 22 } : {}}>{n}</span>
      <span className="currency">ج.م</span>
    </div>
    {was && <span className="price-was">{was} ج.م</span>}
  </div>
);

// ─── Product card (grid tile) ────────────────────────────────
const ProductCard = ({ product, cartQty, onAdd, onOpen, accent = true, cardStyle = 'default' }) => {
  const handleAdd = (e) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    onAdd(product, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  };
  return (
    <div className={`product-card style-${cardStyle} tap`} onClick={() => onOpen(product)}>
      {product.tag && <div className="corner-tag"><Tag kind={product.tag} /></div>}
      <Placeholder tint={product.tint} label={product.name.split(' ')[0]} src={product.img} />
      <div className="col gap-4" style={{ paddingInline: 2 }}>
        <div className="name">{product.name}</div>
        <div className="unit">{product.unit}</div>
      </div>
      <div className="meta-row" style={{ paddingInline: 2 }}>
        <Money n={product.price} was={product.was} />
        {cartQty > 0 ? (
          <Stepper value={cartQty} onChange={(q) => onAdd(product, null, q)} />
        ) : (
          <button className={`add-btn ${accent ? 'accent' : ''}`} onClick={handleAdd} aria-label="أضف">
            <Icon name="plus" size={18} />
          </button>
        )}
      </div>
    </div>
  );
};

// ─── Mini product card (horizontal rail) ────────────────────
const ProductMini = ({ product, cartQty, onAdd, onOpen, accent = true }) => {
  const handleAdd = (e) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    onAdd(product, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  };
  return (
    <div className="product-mini tap" onClick={() => onOpen(product)}>
      <Placeholder tint={product.tint} label={product.name.split(' ')[0]} src={product.img} />
      <div className="name">{product.name}</div>
      <div className="meta-row">
        <Money n={product.price} was={product.was} />
        {cartQty > 0 ? (
          <Stepper value={cartQty} onChange={(q) => onAdd(product, null, q)} light />
        ) : (
          <button className={`add-btn ${accent ? 'accent' : ''}`} onClick={handleAdd} aria-label="أضف">
            <Icon name="plus" size={18} />
          </button>
        )}
      </div>
    </div>
  );
};

// ─── Section header ─────────────────────────────────────────
const SectionHead = ({ title, eyebrow, action = 'الكل', onAction }) => (
  <div className="section-head">
    <div className="col gap-4">
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <div className="h-1">{title}</div>
    </div>
    {onAction && <div className="link tap" onClick={onAction}>{action} ›</div>}
  </div>
);

// ─── App-wide header (logo + address + cart icon) ───────────
const BrandLockup = ({ size = 'sm' }) => (
  <div className="brand-lockup">
    <img src="assets/logo.jpg" alt="ماركت فايد" />
    <div className="brand-name">
      <span className="market">ماركت</span>
      <span className="fayed">فايد</span>
    </div>
  </div>
);

const AppHeader = ({ address = 'دمياط الجديدة', cartCount = 0, onCartClick, onSearch }) => (
  <div className="app-header">
    <div className="row">
      <BrandLockup />
      <div className="address-row tap" style={{ marginInlineStart: 'auto', alignItems: 'flex-end' }}>
        <div className="label row gap-4">
          <Icon name="pin" size={12} />
          <span>التوصيل إلى</span>
        </div>
        <div className="value">{address} <Icon name="chev-down" size={14} /></div>
      </div>
    </div>
    <div className="searchbar tap" onClick={onSearch}>
      <Icon name="search" size={18} />
      <span>ابحث عن منتج، فئة، أو علامة...</span>
    </div>
  </div>
);

// ─── Tab bar ────────────────────────────────────────────────
const TabBar = ({ current, onChange, cartCount = 0 }) => {
  const tabs = [
    { id: 'home',     label: 'الرئيسية', icon: 'home' },
    { id: 'categories', label: 'الفئات',  icon: 'grid' },
    { id: 'cart',     label: 'السلة',    icon: 'cart' },
    { id: 'orders',   label: 'طلباتي',   icon: 'receipt' },
    { id: 'account',  label: 'حسابي',    icon: 'user' },
  ];
  return (
    <div className="tabbar">
      {tabs.map(t => (
        <div key={t.id}
             data-tab={t.id}
             className={`tab ${current === t.id ? 'is-active' : ''}`}
             onClick={() => onChange(t.id)}>
          <Icon name={t.icon} size={22} strokeWidth={current === t.id ? 2.2 : 1.6} />
          <span>{t.label}</span>
          {t.id === 'cart' && cartCount > 0 && <div className="tab-badge">{cartCount}</div>}
        </div>
      ))}
    </div>
  );
};

// ─── Hero promo (compact strip) ─────────────────────────────
const Hero = ({ onAction }) => (
  <div className="hero">
    <div className="hero-bg"></div>
    <div className="col gap-6" style={{ position: 'relative', maxWidth: '70%', zIndex: 1 }}>
      <div className="eyebrow" style={{ color: 'rgba(255,255,255,0.7)' }}>عروض هذا الأسبوع</div>
      <div className="h-display" style={{ color: 'white' }}>٣٠٪ خصم على<br />الجبن الدمياطي</div>
    </div>
    <button className="btn" onClick={onAction} style={{ position: 'relative', zIndex: 1, background: 'white', color: 'var(--secondary)', height: 40, padding: '0 18px', fontSize: 13 }}>
      <span>اطلب الآن</span>
      <Icon name="chev-back" size={14} />
    </button>
  </div>
);

// ─── Promo Carousel (snap-scroll, full-bleed cards) ─────────
const PromoCarousel = ({ promos = [], onPromo }) => {
  const railRef = React.useRef(null);
  const [active, setActive] = React.useState(0);
  React.useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const onScroll = () => {
      const w = el.clientWidth;
      const idx = Math.round(el.scrollLeft / w);
      // RTL: scrollLeft is negative or positive depending on browser; normalise
      const norm = Math.abs(idx);
      if (norm !== active) setActive(norm);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [active]);

  return (
    <div className="promo-carousel">
      <div className="promo-rail" ref={railRef}>
        {promos.map((pr) => (
          <div key={pr.id} className="promo-card tap"
               style={{ background: pr.accent }}
               onClick={() => onPromo && onPromo(pr)}>
            <div className="promo-img">
              <Placeholder tint="cream" label={pr.eyebrow} stripes={false} src={pr.img} />
            </div>
            <div className="promo-text">
              <div className="promo-eyebrow">{pr.eyebrow}</div>
              <div className="promo-title">{pr.title}</div>
              <div className="promo-sub">{pr.sub}</div>
              <div className="promo-cta">
                <span>{pr.cta}</span>
                <Icon name="chev-back" size={14} />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="promo-dots">
        {promos.map((_, i) => (
          <span key={i} className={`promo-dot ${i === active ? 'is-active' : ''}`} />
        ))}
      </div>
    </div>
  );
};

// ─── Featured combo tile (cheese & bakery hero) ─────────────
const FeatureTile = ({ eyebrow, title, sub, ctaLabel, onClick, src, tint = 'cream', tone = 'navy' }) => (
  <div className={`feature-tile tap tone-${tone}`} onClick={onClick}>
    <div className="feature-img">
      <Placeholder tint={tint} label={eyebrow} stripes={false} src={src} />
    </div>
    <div className="feature-body">
      <div className="feature-eyebrow">{eyebrow}</div>
      <div className="feature-title">{title}</div>
      {sub && <div className="feature-sub">{sub}</div>}
      <div className="feature-cta">
        <span>{ctaLabel}</span>
        <Icon name="chev-back" size={14} />
      </div>
    </div>
  </div>
);

Object.assign(window, {
  Icon, Placeholder, Stepper, Tag, Money,
  ProductCard, ProductMini, SectionHead, AppHeader, BrandLockup, TabBar, Hero,
  PromoCarousel, FeatureTile,
});
