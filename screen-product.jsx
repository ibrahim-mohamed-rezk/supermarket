// Product detail sheet + Search sheet

const ProductSheet = ({ state, dispatch, accent, cardStyle }) => {
  const p = state.viewProduct;
  if (!p) return null;
  const cartItem = state.cart.find(c => c.id === p.id);
  const [qty, setQty] = React.useState(cartItem ? cartItem.qty : 1);
  const similar = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);

  return (
    <>
      <div className="sheet-grabber"></div>
      <div className="sheet-body">
        <div className="row" style={{ justifyContent: 'flex-end', paddingBlock: 6 }}>
          <button onClick={() => dispatch({ type: 'sheet', sheet: null })}
                  style={{ background: 'var(--surface-2)', border: 0, width: 36, height: 36, borderRadius: '50%', cursor: 'pointer' }}>
            <Icon name="close" size={18} />
          </button>
        </div>

        {/* Large image */}
        <div style={{ position: 'relative', marginBottom: 18 }}>
          <Placeholder tint={p.tint} label={p.name} stripes={true} src={p.img} />
          <button style={{ position: 'absolute', top: 12, insetInlineStart: 12,
                          width: 40, height: 40, borderRadius: '50%', background: 'var(--surface)',
                          border: '1px solid var(--line)', display: 'flex', alignItems: 'center',
                          justifyContent: 'center', cursor: 'pointer' }}>
            <Icon name="heart" size={18} />
          </button>
          {p.tag && <div style={{ position: 'absolute', top: 12, insetInlineEnd: 12 }}><Tag kind={p.tag} /></div>}
        </div>

        <div className="col gap-6">
          <div className="row gap-6" style={{ alignItems: 'center' }}>
            <span className="eyebrow">{CATEGORIES.find(c => c.id === p.cat)?.name}</span>
            <span className="caption">·</span>
            <span className="caption">منتج محلي</span>
          </div>
          <div className="h-display" style={{ fontSize: 24 }}>{p.name}</div>
          <div className="body-1">{p.unit}</div>
        </div>

        <div className="row" style={{ marginTop: 14, justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <Money n={p.price} was={p.was} big />
          <Stepper value={qty} onChange={setQty} light />
        </div>

        <div className="divider"></div>

        {/* attributes */}
        <div className="row gap-10" style={{ marginBottom: 14 }}>
          {[
            { icon: 'leaf', label: 'طازج اليوم' },
            { icon: 'truck', label: 'توصيل خلال ٢٥ د' },
            { icon: 'check', label: 'مضمون' },
          ].map((a, i) => (
            <div key={i} className="flex-1 col gap-6" style={{ alignItems: 'center',
              padding: 12, background: 'var(--surface-2)', borderRadius: 14 }}>
              <Icon name={a.icon} size={20} color="var(--primary)" />
              <div className="caption" style={{ color: 'var(--ink-1)', fontWeight: 600, textAlign: 'center' }}>{a.label}</div>
            </div>
          ))}
        </div>

        <div className="h-2" style={{ marginBottom: 6 }}>الوصف</div>
        <div className="body-1" style={{ marginBottom: 18 }}>
          منتج {p.name} طازج من مزارع محلية مختارة. يصلك في نفس اليوم بعد قطفه،
          مغسول وجاهز للاستخدام. مصدر طبيعي للفيتامينات والألياف.
        </div>

        <div className="h-2" style={{ marginBottom: 12 }}>قد يعجبك أيضاً</div>
        <div className="h-rail" style={{ display: 'flex', gap: 12, paddingBottom: 6 }}>
          {similar.map(sp => (
            <ProductMini key={sp.id} product={sp}
              cartQty={state.cart.find(c => c.id === sp.id)?.qty || 0}
              accent={accent}
              onAdd={(prod, fromPoint, explicitQty) => {
                if (explicitQty !== undefined) dispatch({ type: 'set-qty', id: prod.id, qty: explicitQty });
                else { dispatch({ type: 'add', id: prod.id }); if (fromPoint) dispatch({ type: 'fly', from: fromPoint }); }
              }}
              onOpen={(prod) => dispatch({ type: 'product', product: prod })} />
          ))}
        </div>
      </div>

      <div className="sheet-footer">
        <button className={`btn btn-primary ${accent ? 'accent-bg' : ''} btn-block`}
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  dispatch({ type: 'set-qty', id: p.id, qty });
                  dispatch({ type: 'fly', from: { x: rect.left + rect.width / 2, y: rect.top } });
                  dispatch({ type: 'sheet', sheet: null });
                }}>
          أضف للسلة · {qty * p.price} ج.م
        </button>
      </div>
    </>
  );
};

// ─────────────────────────────────────────────────────────────
const SearchSheet = ({ state, dispatch, accent }) => {
  const [q, setQ] = React.useState('');
  const recent = ['طماطم', 'حليب طازج', 'فراولة', 'عيش بلدي'];
  const trending = ['مانجو', 'زيت زيتون', 'دجاج طازج', 'زبادي يوناني', 'فلفل ألوان'];
  const results = q.trim() ? PRODUCTS.filter(p => p.name.includes(q.trim())) : [];

  return (
    <>
      <div className="sheet-grabber"></div>
      <div className="sheet-body">
        <div className="row gap-10" style={{ paddingBlock: 8 }}>
          <div className="searchbar flex-1" style={{ background: 'var(--surface-2)', borderColor: 'transparent' }}>
            <Icon name="search" size={18} />
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ابحث عن منتج..."
              style={{ flex: 1, border: 0, background: 'transparent', outline: 'none',
                font: 'inherit', fontSize: 14, color: 'var(--ink-1)', direction: 'rtl' }} />
            {q && <button onClick={() => setQ('')} style={{ border: 0, background: 'transparent', cursor: 'pointer', color: 'var(--ink-3)' }}>
              <Icon name="close" size={16} />
            </button>}
          </div>
          <div className="link tap" onClick={() => dispatch({ type: 'sheet', sheet: null })}>إلغاء</div>
        </div>

        {!q && (
          <>
            <div className="eyebrow" style={{ marginTop: 18, marginBottom: 10 }}>عمليات بحث سابقة</div>
            <div className="row" style={{ flexWrap: 'wrap', gap: 8 }}>
              {recent.map(t => (
                <div key={t} className="chip" onClick={() => setQ(t)}>
                  <Icon name="clock" size={12} /> {t}
                </div>
              ))}
            </div>
            <div className="eyebrow" style={{ marginTop: 22, marginBottom: 10 }}>الأكثر بحثاً</div>
            <div className="col gap-4">
              {trending.map((t, i) => (
                <div key={t} className="row gap-10 tap" style={{ padding: '10px 0', borderBottom: '1px solid var(--line)' }}
                     onClick={() => setQ(t)}>
                  <span style={{ width: 22, color: 'var(--ink-3)', fontFamily: 'var(--mono)', fontSize: 12 }}>{i + 1}</span>
                  <span className="flex-1">{t}</span>
                  <Icon name="spark" size={14} color="var(--warm)" />
                </div>
              ))}
            </div>
          </>
        )}

        {q && (
          <div className="col gap-10" style={{ marginTop: 18 }}>
            {results.length === 0 ? (
              <div className="body-1" style={{ textAlign: 'center', padding: 24 }}>
                لا توجد نتائج بحث عن "{q}"
              </div>
            ) : (
              results.map(p => (
                <div key={p.id} className="row gap-12 tap" style={{ padding: '8px 0' }}
                     onClick={() => dispatch({ type: 'product', product: p })}>
                  <Placeholder tint={p.tint} label={p.name.split(' ')[0]} size="sm" stripes={false} src={p.img} />
                  <div className="flex-1">
                    <div className="h-3">{p.name}</div>
                    <div className="body-2">{p.unit} · {CATEGORIES.find(c => c.id === p.cat)?.name}</div>
                  </div>
                  <Money n={p.price} was={p.was} />
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </>
  );
};

Object.assign(window, { ProductSheet, SearchSheet });
