// Cart + Checkout + Order tracking + Account screens

const CartScreen = ({ state, dispatch, accent }) => {
  const { cart } = state;
  const items = cart.map(c => ({ ...PRODUCTS.find(p => p.id === c.id), qty: c.qty })).filter(Boolean);
  const subtotal = items.reduce((s, p) => s + p.price * p.qty, 0);
  const delivery = subtotal > 0 ? 15 : 0;
  const discount = items.some(p => p.was) ? items.reduce((s, p) => s + ((p.was || p.price) - p.price) * p.qty, 0) : 0;
  const total = subtotal + delivery;

  if (items.length === 0) {
    return (
      <>
        <div className="app-header"><div className="h-display" style={{ fontSize: 22 }}>سلتك</div></div>
        <div className="col" style={{ alignItems: 'center', textAlign: 'center', padding: '80px 40px 20px', gap: 14 }}>
          <div className="ph ph-bg-stripes" style={{ background: 'var(--surface-2)', width: 120, height: 120, borderRadius: 30 }}>
            <Icon name="cart" size={40} color="var(--ink-3)" />
          </div>
          <div className="h-1">سلتك فاضية</div>
          <div className="body-1">أضف منتجات طازجة من الصفحة الرئيسية وابدأ التسوق.</div>
          <button className="btn btn-primary accent-bg" onClick={() => dispatch({ type: 'tab', tab: 'home' })}>
            ابدأ التسوق
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="app-header"><div className="h-display" style={{ fontSize: 22 }}>سلتك <span className="body-2">({items.length} منتج)</span></div></div>

      <div className="px-20" style={{ marginBottom: 8 }}>
        <div className="status-row">
          <Icon name="truck" size={18} color="var(--primary)" />
          <span>أضف بـ <strong>{Math.max(0, 200 - subtotal)} ج.م</strong> للحصول على توصيل مجاني</span>
        </div>
      </div>

      <div className="px-20">
        {items.map(p => (
          <div key={p.id} className="cart-row">
            <Placeholder tint={p.tint} label={p.name.split(' ')[0]} size="sm" stripes={false} src={p.img} />
            <div className="info">
              <div className="name">{p.name}</div>
              <div className="unit">{p.unit}</div>
            </div>
            <div className="col gap-8" style={{ alignItems: 'flex-end' }}>
              <div className="price-now">{p.price * p.qty} <span className="currency">ج.م</span></div>
              <Stepper value={p.qty} onChange={(q) => dispatch({ type: 'set-qty', id: p.id, qty: q })} light />
            </div>
          </div>
        ))}
      </div>

      <div className="divider-thick" style={{ marginInline: 0 }}></div>

      {/* coupon */}
      <div className="px-20">
        <div className="surface tap" style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--primary-soft)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
            <Icon name="spark" size={18} />
          </div>
          <div className="flex-1">
            <div className="h-3">أضف كوبون خصم</div>
            <div className="body-2">جرّب <strong>FAYED15</strong> لخصم ١٥٪</div>
          </div>
          <Icon name="chev-back" size={16} color="var(--ink-3)" />
        </div>
      </div>

      {/* totals */}
      <div className="px-20" style={{ paddingTop: 18 }}>
        <div className="col gap-10" style={{ paddingBlock: 6 }}>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <span className="body-1">المجموع الفرعي</span>
            <span style={{ fontWeight: 600 }}>{subtotal} ج.م</span>
          </div>
          {discount > 0 && (
            <div className="row" style={{ justifyContent: 'space-between', color: 'var(--primary)' }}>
              <span className="body-1" style={{ color: 'inherit' }}>خصم العروض</span>
              <span style={{ fontWeight: 600 }}>−{discount} ج.م</span>
            </div>
          )}
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <span className="body-1">رسوم التوصيل</span>
            <span style={{ fontWeight: 600 }}>{delivery} ج.م</span>
          </div>
          <div className="divider"></div>
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span className="h-2">الإجمالي</span>
            <span style={{ fontWeight: 800, fontSize: 22, fontVariantNumeric: 'tabular-nums' }}>{total} <span className="currency">ج.م</span></span>
          </div>
        </div>
      </div>

      <div className="px-20" style={{ paddingTop: 14 }}>
        <button className={`btn btn-primary ${accent ? 'accent-bg' : ''} btn-block`}
                onClick={() => dispatch({ type: 'sheet', sheet: 'checkout' })}>
          إتمام الشراء · {total} ج.م
          <Icon name="chev-back" size={16} />
        </button>
      </div>
    </>
  );
};

// ─────────────────────────────────────────────────────────────
const CheckoutSheet = ({ state, dispatch, accent }) => {
  const [step, setStep] = React.useState(1);
  const [payment, setPayment] = React.useState('cash');
  const items = state.cart.map(c => ({ ...PRODUCTS.find(p => p.id === c.id), qty: c.qty })).filter(Boolean);
  const subtotal = items.reduce((s, p) => s + p.price * p.qty, 0);
  const total = subtotal + 15;

  const place = () => {
    dispatch({ type: 'place-order' });
  };

  return (
    <>
      <div className="sheet-grabber"></div>
      <div className="sheet-body">
        <div className="row" style={{ justifyContent: 'space-between', paddingBlock: 6 }}>
          <div className="h-display" style={{ fontSize: 22 }}>إتمام الشراء</div>
          <button onClick={() => dispatch({ type: 'sheet', sheet: null })}
                  style={{ background: 'var(--surface-2)', border: 0, width: 36, height: 36, borderRadius: '50%', cursor: 'pointer' }}>
            <Icon name="close" size={18} />
          </button>
        </div>

        {/* step indicator */}
        <div className="row gap-6" style={{ marginBottom: 16 }}>
          {[1,2,3].map(s => (
            <div key={s} style={{ flex: 1, height: 4, borderRadius: 2,
              background: s <= step ? 'var(--primary)' : 'var(--line)' }}></div>
          ))}
        </div>
        <div className="eyebrow" style={{ marginBottom: 18 }}>الخطوة {step} من ٣</div>

        {step === 1 && (
          <div className="col gap-12">
            <div className="h-1">عنوان التوصيل</div>
            <div className="surface" style={{ padding: 16, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <Icon name="pin" size={18} color="var(--primary)" />
              <div className="flex-1">
                <div className="h-3">المنزل</div>
                <div className="body-2" style={{ marginTop: 4 }}>شارع النيل، دمياط الجديدة، دمياط</div>
                <div className="body-2">عمارة رقم ١٢ — الدور الثالث، شقة ٨</div>
              </div>
              <div className="link tap">تغيير</div>
            </div>

            <div className="h-1" style={{ marginTop: 6 }}>وقت التوصيل</div>
            <div className="col gap-8">
              {[
                { id: 'asap', label: 'في أسرع وقت', sub: '٢٥ دقيقة', price: 15, active: true },
                { id: 'scheduled', label: 'جدولة لاحقاً', sub: 'اختر الوقت', price: 10 },
              ].map(opt => (
                <div key={opt.id} className="surface tap" style={{
                  padding: 14, display: 'flex', alignItems: 'center', gap: 12,
                  borderColor: opt.active ? 'var(--primary)' : 'var(--line)',
                  borderWidth: opt.active ? 2 : 1, boxShadow: opt.active ? '0 0 0 4px var(--primary-soft)' : 'none',
                }}>
                  <Icon name="clock" size={18} color={opt.active ? 'var(--primary)' : 'var(--ink-2)'} />
                  <div className="flex-1">
                    <div className="h-3">{opt.label}</div>
                    <div className="body-2">{opt.sub}</div>
                  </div>
                  <div style={{ fontWeight: 700 }}>{opt.price} ج.م</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="col gap-12">
            <div className="h-1">طريقة الدفع</div>
            <div className="col gap-8">
              {[
                { id: 'card', label: 'بطاقة ائتمان', sub: '•••• ٤٢٨٤', icon: 'card' },
                { id: 'wallet', label: 'محفظة فودافون', sub: '٠١٠ ١٢٣ ٤٥٦٧', icon: 'wallet' },
                { id: 'cash', label: 'الدفع عند الاستلام', sub: 'كاش', icon: 'cash' },
              ].map(opt => (
                <div key={opt.id} className="surface tap" onClick={() => setPayment(opt.id)} style={{
                  padding: 14, display: 'flex', alignItems: 'center', gap: 12,
                  borderColor: payment === opt.id ? 'var(--primary)' : 'var(--line)',
                  borderWidth: payment === opt.id ? 2 : 1,
                  boxShadow: payment === opt.id ? '0 0 0 4px var(--primary-soft)' : 'none',
                }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--surface-2)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name={opt.icon} size={18} />
                  </div>
                  <div className="flex-1">
                    <div className="h-3">{opt.label}</div>
                    <div className="body-2">{opt.sub}</div>
                  </div>
                  <div style={{ width: 20, height: 20, borderRadius: '50%',
                    border: '2px solid ' + (payment === opt.id ? 'var(--primary)' : 'var(--line-2)'),
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {payment === opt.id && <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--primary)' }} />}
                  </div>
                </div>
              ))}
            </div>
            <div className="status-row" style={{ marginTop: 4 }}>
              <Icon name="check" size={16} color="var(--primary)" />
              <span>تأمين الدفع بتشفير ٢٥٦-bit</span>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="col gap-12">
            <div className="h-1">مراجعة الطلب</div>
            <div className="surface" style={{ padding: 14 }}>
              <div className="caption">{items.length} منتج</div>
              <div className="col gap-8" style={{ marginTop: 8 }}>
                {items.slice(0, 4).map(p => (
                  <div key={p.id} className="row" style={{ justifyContent: 'space-between' }}>
                    <span className="body-1" style={{ color: 'var(--ink-1)' }}>{p.qty}× {p.name}</span>
                    <span style={{ fontWeight: 600 }}>{p.price * p.qty} ج.م</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="col gap-8">
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <span className="body-1">المجموع الفرعي</span><span style={{ fontWeight: 600 }}>{subtotal} ج.م</span>
              </div>
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <span className="body-1">التوصيل</span><span style={{ fontWeight: 600 }}>١٥ ج.م</span>
              </div>
              <div className="divider"></div>
              <div className="row" style={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span className="h-2">الإجمالي</span>
                <span style={{ fontWeight: 800, fontSize: 22 }}>{total} <span className="currency">ج.م</span></span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="sheet-footer">
        {step > 1 && <button className="btn btn-ghost" onClick={() => setStep(step - 1)}>السابق</button>}
        {step < 3 ? (
          <button className={`btn btn-primary ${accent ? 'accent-bg' : ''} btn-block`} onClick={() => setStep(step + 1)}>
            متابعة <Icon name="chev-back" size={16} />
          </button>
        ) : (
          <button className={`btn btn-primary ${accent ? 'accent-bg' : ''} btn-block`} onClick={place}>
            تأكيد الطلب · {total} ج.م
          </button>
        )}
      </div>
    </>
  );
};

// ─────────────────────────────────────────────────────────────
const OrdersScreen = ({ state, dispatch }) => {
  const { orderPlaced } = state;

  const activeOrder = {
    id: 'MF-2026-' + (orderPlaced ? '0892' : '0891'),
    eta: '٢٥ دقيقة',
    step: 2, // 0=placed,1=preparing,2=on-the-way,3=delivered
    items: 6,
    total: orderPlaced ? state.lastOrderTotal : 287,
    driver: { name: 'أحمد محمود', phone: '٠١٠١ ١٢٣ ٤٥٦٧', rating: '٤.٩' },
  };

  const steps = [
    { id: 0, title: 'تم استلام الطلب', sub: 'الساعة ٤:١٢ مساءً', icon: 'check' },
    { id: 1, title: 'يتم التحضير', sub: 'فرع دمياط الجديدة · بيتم اختيار أطيب المنتجات', icon: 'spark' },
    { id: 2, title: 'الطريق إليك', sub: 'سائق على بعد ٤ دقائق', icon: 'truck' },
    { id: 3, title: 'تم التوصيل', sub: 'بصحتك!', icon: 'check' },
  ];

  return (
    <>
      <div className="app-header">
        <div className="h-display" style={{ fontSize: 22 }}>طلباتي</div>
      </div>

      {/* tabs */}
      <div className="h-rail" style={{ padding: '4px 20px 12px', display: 'flex', gap: 8 }}>
        <div className="chip is-active accent">جاري ({orderPlaced ? 2 : 1})</div>
        <div className="chip">مكتمل (١٢)</div>
        <div className="chip">ملغي</div>
      </div>

      {/* live order card */}
      <div className="px-20">
        <div className="surface" style={{ padding: 18, overflow: 'hidden', position: 'relative' }}>
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
            <div className="col gap-4">
              <div className="eyebrow">طلب نشط</div>
              <div className="h-2">#{activeOrder.id}</div>
            </div>
            <div className="status-row" style={{ padding: '6px 10px', background: 'var(--primary-soft)' }}>
              <div className="dot-live"></div>
              <span style={{ fontSize: 12, color: 'var(--primary)' }}><strong>{activeOrder.eta}</strong></span>
            </div>
          </div>

          {/* timeline */}
          <div className="timeline" style={{ marginTop: 18 }}>
            {steps.map(s => {
              const status = s.id < activeOrder.step ? 'done' : s.id === activeOrder.step ? 'active' : 'pending';
              return (
                <div key={s.id} className={`timeline-step ${status}`}>
                  <div className={`dot ${status}`}>
                    {status === 'done' && <Icon name="check" size={12} />}
                  </div>
                  <div className="text">
                    <div className="h-3">{s.title}</div>
                    <div className="body-2">{s.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="divider"></div>

          {/* driver */}
          <div className="row gap-12">
            <div className="avatar" style={{ width: 44, height: 44 }}>أ م</div>
            <div className="flex-1">
              <div className="h-3">{activeOrder.driver.name}</div>
              <div className="body-2">السائق · ★ {activeOrder.driver.rating}</div>
            </div>
            <button style={{ width: 40, height: 40, borderRadius: '50%', border: '1px solid var(--line)',
                            background: 'var(--surface)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="phone" size={18} color="var(--primary)" />
            </button>
          </div>

          {/* footer */}
          <div className="row" style={{ justifyContent: 'space-between', marginTop: 16,
                                        paddingTop: 12, borderTop: '1px solid var(--line)' }}>
            <span className="body-2">{activeOrder.items} منتج</span>
            <span style={{ fontWeight: 700 }}>{activeOrder.total} ج.م</span>
          </div>
        </div>
      </div>

      {/* past orders */}
      <SectionHead title="طلبات سابقة" eyebrow="هذا الشهر" />
      <div className="px-20 col gap-10">
        {[
          { id: 'MF-2026-0876', date: '١٨ مايو', total: 142, items: 4, status: 'تم التوصيل' },
          { id: 'MF-2026-0824', date: '١٥ مايو', total: 358, items: 9, status: 'تم التوصيل' },
          { id: 'MF-2026-0789', date: '١٢ مايو', total: 95, items: 3, status: 'تم التوصيل' },
        ].map(o => (
          <div key={o.id} className="surface tap" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--primary-soft)',
                          color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="check" size={18} />
            </div>
            <div className="flex-1 col gap-4">
              <div className="h-3">#{o.id}</div>
              <div className="body-2">{o.date} · {o.items} منتج · {o.status}</div>
            </div>
            <div className="col gap-4" style={{ alignItems: 'flex-end' }}>
              <span style={{ fontWeight: 700 }}>{o.total} ج.م</span>
              <span className="link" style={{ fontSize: 12 }}>أعد الطلب</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

// ─────────────────────────────────────────────────────────────
const AccountScreen = ({ state, dispatch }) => (
  <>
    <div className="app-header"><div className="h-display" style={{ fontSize: 22 }}>حسابي</div></div>
    <div className="px-20">
      <div className="surface" style={{ padding: 18, display: 'flex', gap: 14, alignItems: 'center' }}>
        <div className="avatar" style={{ width: 56, height: 56, fontSize: 18 }}>ل ع</div>
        <div className="flex-1 col gap-4">
          <div className="h-2">ليلى عبدالرحمن</div>
          <div className="body-2">leila@email.com · عميلة منذ ٢٠٢٤</div>
        </div>
      </div>
      <div className="row gap-10" style={{ marginTop: 14 }}>
        {[
          { label: 'الطلبات', value: '١٤' },
          { label: 'النقاط', value: '٢٨٤' },
          { label: 'الكوبونات', value: '٣' },
        ].map((s, i) => (
          <div key={i} className="surface flex-1" style={{ padding: 14, textAlign: 'center' }}>
            <div className="h-1" style={{ fontSize: 22 }}>{s.value}</div>
            <div className="body-2" style={{ marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>

    <SectionHead title="الحساب" />
    <div className="px-20 col">
      {[
        { icon: 'pin', label: 'العناوين المحفوظة', sub: 'المنزل، الشغل' },
        { icon: 'card', label: 'طرق الدفع', sub: '٢ بطاقات' },
        { icon: 'heart', label: 'المفضلة', sub: '٢٢ منتج' },
        { icon: 'spark', label: 'الكوبونات والعروض', sub: 'FAYED15 ساري' },
        { icon: 'phone', label: 'تواصل معنا', sub: '٢٤/٧' },
      ].map((it, i) => (
        <div key={i} className="row gap-12 tap" style={{
          padding: '14px 0',
          borderBottom: i < 4 ? '1px solid var(--line)' : 'none',
        }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--surface-2)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={it.icon} size={18} />
          </div>
          <div className="flex-1 col gap-4">
            <div className="h-3">{it.label}</div>
            <div className="body-2">{it.sub}</div>
          </div>
          <Icon name="chev-back" size={16} color="var(--ink-3)" />
        </div>
      ))}
    </div>
  </>
);

Object.assign(window, { CartScreen, CheckoutSheet, OrdersScreen, AccountScreen });
