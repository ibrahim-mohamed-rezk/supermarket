// السلّة — main app
// Mounts inside the iOS device frame, manages global state + screen routing.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette":   ["#E30613", "#0D1F4A", "#faf6ee"],
  "dark":      false,
  "density":   "regular",
  "cardStyle": "default"
}/*EDITMODE-END*/;

// Curated palettes: [primary, secondary, bg].
const PALETTES = [
  ["#E30613", "#0D1F4A", "#faf6ee"],  // Market Fayed brand (default)
  ["#0D1F4A", "#E30613", "#f0f4f8"],  // navy lead, red accent
  ["#2a8d4f", "#0D1F4A", "#faf6ee"],  // fresh green
  ["#c8602e", "#0D1F4A", "#faf3ec"],  // clay orange
];

function applyPalette(root, palette, dark) {
  // palette[0] = primary, palette[1] = secondary, palette[2] = bg
  if (!root) return;
  root.style.setProperty('--primary', palette[0]);
  root.style.setProperty('--secondary', palette[1]);
  if (!dark) {
    root.style.removeProperty('--bg');
    root.style.removeProperty('--ink-1');
  }
}

function initialState() {
  return {
    tab: 'home',
    sheet: null, // 'search' | 'product' | 'checkout' | 'order-success'
    viewProduct: null,
    activeCategory: 'cheese',
    cart: window.INITIAL_CART,
    flying: [], // [{id, from}]
    cartIconRef: null,
    orderPlaced: false,
    lastOrderTotal: 0,
  };
}

function reducer(s, a) {
  switch (a.type) {
    case 'tab': return { ...s, tab: a.tab, sheet: null };
    case 'category': return { ...s, tab: 'categories', activeCategory: a.cat };
    case 'sheet': return { ...s, sheet: a.sheet, viewProduct: a.sheet === null ? null : s.viewProduct };
    case 'product': return { ...s, sheet: 'product', viewProduct: a.product };
    case 'add': {
      const ex = s.cart.find(c => c.id === a.id);
      const cart = ex ? s.cart.map(c => c.id === a.id ? { ...c, qty: c.qty + 1 } : c)
                      : [...s.cart, { id: a.id, qty: 1 }];
      return { ...s, cart };
    }
    case 'set-qty': {
      if (a.qty === 0) return { ...s, cart: s.cart.filter(c => c.id !== a.id) };
      const ex = s.cart.find(c => c.id === a.id);
      const cart = ex ? s.cart.map(c => c.id === a.id ? { ...c, qty: a.qty } : c)
                      : [...s.cart, { id: a.id, qty: a.qty }];
      return { ...s, cart };
    }
    case 'fly': return { ...s, flying: [...s.flying, { id: Date.now() + Math.random(), from: a.from }] };
    case 'fly-done': return { ...s, flying: s.flying.filter(f => f.id !== a.id) };
    case 'place-order': {
      const items = s.cart.map(c => ({ ...PRODUCTS.find(p => p.id === c.id), qty: c.qty })).filter(Boolean);
      const total = items.reduce((sum, p) => sum + p.price * p.qty, 0) + 15;
      return { ...s, sheet: 'success', orderPlaced: true, lastOrderTotal: total };
    }
    case 'order-done': return { ...s, sheet: null, cart: [], tab: 'orders' };
    default: return s;
  }
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [state, dispatch] = React.useReducer(reducer, undefined, initialState);
  const rootRef = React.useRef(null);
  const cartIconRef = React.useRef(null);

  // Apply palette
  React.useEffect(() => {
    applyPalette(rootRef.current, t.palette, t.dark);
  }, [t.palette, t.dark]);

  const cartCount = state.cart.reduce((s, c) => s + c.qty, 0);
  const accent = true;
  const cardStyle = t.cardStyle;

  let screen;
  switch (state.tab) {
    case 'home':       screen = <HomeScreen state={state} dispatch={dispatch} accent={accent} cardStyle={cardStyle} />; break;
    case 'categories': screen = <CategoriesScreen state={state} dispatch={dispatch} accent={accent} cardStyle={cardStyle} />; break;
    case 'cart':       screen = <CartScreen state={state} dispatch={dispatch} accent={accent} />; break;
    case 'orders':     screen = <OrdersScreen state={state} dispatch={dispatch} />; break;
    case 'account':    screen = <AccountScreen state={state} dispatch={dispatch} />; break;
    default:           screen = null;
  }

  // Fly-to-cart effect: position relative to viewport, animate to cart tab
  React.useEffect(() => {
    if (state.flying.length === 0) return;
    state.flying.forEach(f => {
      setTimeout(() => dispatch({ type: 'fly-done', id: f.id }), 720);
    });
  }, [state.flying]);

  const targetCartPos = () => {
    const el = document.querySelector('.tab[data-tab="cart"]');
    if (!el) return { x: 0, y: 0 };
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };

  return (
    <div className="app-root"
         ref={rootRef}
         data-theme={t.dark ? 'dark' : 'light'}
         data-density={t.density}>

      {/* Top status bar inset (the iOS frame draws the bar; this is the touch area inside) */}
      <div className="app-scroll">
        {screen}
      </div>

      <TabBar current={state.tab}
              onChange={(tab) => dispatch({ type: 'tab', tab })}
              cartCount={cartCount} />

      {/* Sheets */}
      {state.sheet && (
        <>
          <div className="sheet-backdrop" onClick={() => dispatch({ type: 'sheet', sheet: null })} />
          <div className="sheet">
            {state.sheet === 'product'  && <ProductSheet state={state} dispatch={dispatch} accent={accent} cardStyle={cardStyle} />}
            {state.sheet === 'search'   && <SearchSheet state={state} dispatch={dispatch} accent={accent} />}
            {state.sheet === 'checkout' && <CheckoutSheet state={state} dispatch={dispatch} accent={accent} />}
            {state.sheet === 'success'  && <OrderSuccessSheet state={state} dispatch={dispatch} accent={accent} />}
          </div>
        </>
      )}

      {/* Fly dots */}
      {state.flying.map(f => {
        const target = targetCartPos();
        const fx = target.x - f.from.x;
        const fy = target.y - f.from.y;
        return (
          <div key={f.id} className="fly-dot"
               style={{ left: f.from.x - 9, top: f.from.y - 9,
                        '--fx': fx + 'px', '--fy': fy + 'px' }} />
        );
      })}

      {/* Tweaks panel */}
      <TweaksPanel title="ماركت فايد — تعديلات">
        <TweakSection label="الألوان" />
        <TweakColor label="نظام الألوان"
          value={t.palette}
          options={PALETTES}
          onChange={(v) => setTweak('palette', v)} />
        <TweakToggle label="الوضع الداكن" value={t.dark} onChange={(v) => setTweak('dark', v)} />

        <TweakSection label="التخطيط" />
        <TweakRadio label="الكثافة" value={t.density}
          options={[
            { value: 'compact', label: 'مكثف' },
            { value: 'regular', label: 'عادي' },
            { value: 'comfy',   label: 'مريح' },
          ]}
          onChange={(v) => setTweak('density', v)} />
        <TweakRadio label="شكل الكروت" value={t.cardStyle}
          options={[
            { value: 'sharp',   label: 'حاد' },
            { value: 'default', label: 'افتراضي' },
            { value: 'soft',    label: 'دائري' },
          ]}
          onChange={(v) => setTweak('cardStyle', v)} />
      </TweaksPanel>
    </div>
  );
}

// ─── Order success sheet (declared here since it's small) ───
function OrderSuccessSheet({ state, dispatch, accent }) {
  return (
    <>
      <div className="sheet-grabber"></div>
      <div className="sheet-body" style={{ paddingTop: 30 }}>
        <div className="col" style={{ alignItems: 'center', textAlign: 'center', gap: 14, padding: '40px 20px 20px' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--primary)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            <Icon name="check" size={40} strokeWidth={2.5} color="white" />
          </div>
          <div className="h-display" style={{ fontSize: 26 }}>تم استلام طلبك!</div>
          <div className="body-1">يصلك خلال <strong style={{ color: 'var(--primary)' }}>٢٥ دقيقة</strong>. هنبدأ نحضّر طلبك حالاً.</div>
        </div>

        <div className="surface" style={{ padding: 18, margin: '12px 0' }}>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <span className="eyebrow">رقم الطلب</span>
            <span style={{ fontFamily: 'var(--mono)', fontWeight: 600 }}>MF-2026-0892</span>
          </div>
          <div className="divider"></div>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <span className="body-1">الإجمالي</span>
            <span style={{ fontWeight: 800, fontSize: 18 }}>{state.lastOrderTotal} ج.م</span>
          </div>
        </div>
      </div>
      <div className="sheet-footer">
        <button className={`btn btn-primary ${accent ? 'accent-bg' : ''} btn-block`} onClick={() => dispatch({ type: 'order-done' })}>
          متابعة الطلب
        </button>
      </div>
    </>
  );
}

Object.assign(window, { App });
