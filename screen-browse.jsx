// Home + Category browse screens

const HomeScreen = ({ state, dispatch, accent, cardStyle }) => {
  const { cart } = state;
  const cartQty = (id) => cart.find(c => c.id === id)?.qty || 0;

  // Filtered sets per category — order matters: cheese + bread first
  const cheeseItems = PRODUCTS.filter(p => p.cat === 'cheese');
  const breadItems  = PRODUCTS.filter(p => p.cat === 'bread');
  const dairyItems  = PRODUCTS.filter(p => p.cat === 'dairy');
  const vegItems    = PRODUCTS.filter(p => p.cat === 'veg');
  const fruitItems  = PRODUCTS.filter(p => p.cat === 'fruit');

  const handleAdd = (product, fromPoint, explicitQty) => {
    if (explicitQty !== undefined) {
      dispatch({ type: 'set-qty', id: product.id, qty: explicitQty });
      return;
    }
    dispatch({ type: 'add', id: product.id });
    if (fromPoint) dispatch({ type: 'fly', from: fromPoint });
  };

  const onPromo = (pr) => dispatch({ type: 'category', cat: pr.target });

  return (
    <>
      <AppHeader cartCount={cart.reduce((s, c) => s + c.qty, 0)}
                 onCartClick={() => dispatch({ type: 'tab', tab: 'cart' })}
                 onSearch={() => dispatch({ type: 'sheet', sheet: 'search' })} />

      {/* delivery status */}
      <div className="px-20" style={{ marginBottom: 8 }}>
        <div className="status-row">
          <div className="dot-live"></div>
          <span><strong>التوصيل خلال ٢٥ دقيقة</strong> · فرع دمياط الجديدة</span>
        </div>
      </div>

      {/* ─── PROMO CAROUSEL — first thing the user sees ─── */}
      <PromoCarousel promos={PROMOS} onPromo={onPromo} />

      {/* category strip */}
      <SectionHead title="تسوّق حسب الفئة" eyebrow="الفئات" action="الكل"
        onAction={() => dispatch({ type: 'tab', tab: 'categories' })} />
      <div className="h-rail" style={{ padding: '4px 20px 4px', display: 'flex', gap: 14 }}>
        {CATEGORIES.map(c => (
          <div key={c.id} className="cat-tile tap"
               onClick={() => dispatch({ type: 'category', cat: c.id })}>
            <Placeholder tint={c.tint} label={c.name.split(' ')[0]} stripes={false} src={c.img} />
            <div className="cat-name">{c.name}</div>
          </div>
        ))}
      </div>

      {/* ─── FEATURED: CHEESE & BAKERY combo tile pair ─── */}
      <SectionHead title="الجبن والمخبوزات" eyebrow="المميّز اليوم" action="عرض الكل"
        onAction={() => dispatch({ type: 'category', cat: 'cheese' })} />
      <div className="feature-pair">
        <FeatureTile
          eyebrow="جبن دمياطي"
          title="بيت الجبن"
          sub="من ١٢ نوع جبن طازج"
          ctaLabel="تسوّق الجبن"
          tone="navy"
          src={cheeseItems[0]?.img}
          onClick={() => dispatch({ type: 'category', cat: 'cheese' })}
        />
        <FeatureTile
          eyebrow="من الفرن"
          title="مخبوزات اليوم"
          sub="عيش وفينو وكرواسون"
          ctaLabel="اطلب طازج"
          tone="warm"
          src={breadItems[2]?.img}
          onClick={() => dispatch({ type: 'category', cat: 'bread' })}
        />
      </div>

      {/* cheese rail */}
      <SectionHead title="أفضل أنواع الجبن" eyebrow="موصى به"
        onAction={() => dispatch({ type: 'category', cat: 'cheese' })} />
      <div className="h-rail" style={{ padding: '4px 20px 4px', display: 'flex', gap: 12 }}>
        {cheeseItems.map(p => (
          <ProductMini key={p.id} product={p} cartQty={cartQty(p.id)} accent={accent}
            onAdd={handleAdd}
            onOpen={(p) => dispatch({ type: 'product', product: p })} />
        ))}
      </div>

      {/* bread rail */}
      <SectionHead title="مخبوزات طازجة" eyebrow="من ٥ صباحاً"
        onAction={() => dispatch({ type: 'category', cat: 'bread' })} />
      <div className="h-rail" style={{ padding: '4px 20px 4px', display: 'flex', gap: 12 }}>
        {breadItems.map(p => (
          <ProductMini key={p.id} product={p} cartQty={cartQty(p.id)} accent={accent}
            onAdd={handleAdd}
            onOpen={(p) => dispatch({ type: 'product', product: p })} />
        ))}
      </div>

      {/* dairy grid */}
      <SectionHead title="ألبان طازجة" eyebrow="يومياً من المزرعة"
        onAction={() => dispatch({ type: 'category', cat: 'dairy' })} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: '0 20px' }}>
        {dairyItems.slice(0, 4).map(p => (
          <ProductCard key={p.id} product={p} cartQty={cartQty(p.id)} accent={accent} cardStyle={cardStyle}
            onAdd={handleAdd}
            onOpen={(p) => dispatch({ type: 'product', product: p })} />
        ))}
      </div>

      {/* veg rail */}
      <SectionHead title="خضروات اليوم" eyebrow="من السوق"
        onAction={() => dispatch({ type: 'category', cat: 'veg' })} />
      <div className="h-rail" style={{ padding: '4px 20px 4px', display: 'flex', gap: 12 }}>
        {vegItems.map(p => (
          <ProductMini key={p.id} product={p} cartQty={cartQty(p.id)} accent={accent}
            onAdd={handleAdd}
            onOpen={(p) => dispatch({ type: 'product', product: p })} />
        ))}
      </div>

      {/* fruit grid */}
      <SectionHead title="فواكه الموسم" eyebrow="من المزارع المحلية"
        onAction={() => dispatch({ type: 'category', cat: 'fruit' })} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: '0 20px' }}>
        {fruitItems.slice(0, 4).map(p => (
          <ProductCard key={p.id} product={p} cartQty={cartQty(p.id)} accent={accent} cardStyle={cardStyle}
            onAdd={handleAdd}
            onOpen={(p) => dispatch({ type: 'product', product: p })} />
        ))}
      </div>

      {/* trust strip */}
      <div className="px-20" style={{ paddingBlock: 24 }}>
        <div className="surface" style={{ padding: 18, display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--primary-soft)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
            <Icon name="leaf" size={22} />
          </div>
          <div className="col gap-4 flex-1">
            <div className="h-3">طازج ١٠٠٪ أو استرد فلوسك</div>
            <div className="body-2">كل المنتجات الطازجة مضمونة لمدة ٢٤ ساعة من التوصيل.</div>
          </div>
        </div>
      </div>
    </>
  );
};

const CategoriesScreen = ({ state, dispatch, accent, cardStyle }) => {
  const { cart, activeCategory } = state;
  const cartQty = (id) => cart.find(c => c.id === id)?.qty || 0;
  const cat = activeCategory || 'cheese';
  const items = PRODUCTS.filter(p => p.cat === cat);

  const handleAdd = (product, fromPoint, explicitQty) => {
    if (explicitQty !== undefined) { dispatch({ type: 'set-qty', id: product.id, qty: explicitQty }); return; }
    dispatch({ type: 'add', id: product.id });
    if (fromPoint) dispatch({ type: 'fly', from: fromPoint });
  };

  return (
    <>
      <div className="app-header">
        <div className="row">
          <div className="h-display" style={{ fontSize: 22 }}>الفئات</div>
          <div style={{ marginInlineStart: 'auto' }}><BrandLockup /></div>
        </div>
        <div className="searchbar tap" onClick={() => dispatch({ type: 'sheet', sheet: 'search' })}>
          <Icon name="search" size={18} />
          <span>ابحث في الفئة</span>
        </div>
      </div>

      {/* category chip row */}
      <div className="h-rail" style={{ padding: '8px 20px 12px', display: 'flex', gap: 8 }}>
        {CATEGORIES.map(c => (
          <div key={c.id}
               className={`chip ${c.id === cat ? 'is-active accent' : ''}`}
               onClick={() => dispatch({ type: 'category', cat: c.id })}>
            {c.name}
          </div>
        ))}
      </div>

      <div className="px-20" style={{ paddingBottom: 8 }}>
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div className="h-1">{CATEGORIES.find(c => c.id === cat).name} <span className="body-2" style={{ marginInlineStart: 6 }}>({items.length} منتج)</span></div>
          <div className="link tap" style={{ fontSize: 12, color: 'var(--ink-2)' }}>↕ ترتيب</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: '0 20px 20px' }}>
        {items.map(p => (
          <ProductCard key={p.id} product={p} cartQty={cartQty(p.id)} accent={accent} cardStyle={cardStyle}
            onAdd={handleAdd}
            onOpen={(p) => dispatch({ type: 'product', product: p })} />
        ))}
      </div>
    </>
  );
};

Object.assign(window, { HomeScreen, CategoriesScreen });
