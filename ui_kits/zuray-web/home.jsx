// Home page — bento hero, category mosaic, story strip, bestsellers, about teaser
const { useState } = React;

function Home() {
  const products = window.ZURAY_PRODUCTS;
  const cats = window.ZURAY_CATEGORIES;
  const addToCart = (p) => window.zurayToast && window.zurayToast(`«${p.name.split(',')[0]}» добавлен в корзину`);
  return (
    <Page active="home">
      {/* ============================ BENTO HERO ============================ */}
      <section className="container" style={{ paddingTop: 28 }}>
        <div className="bento-hero">
          <div className="bento-tile bento-hero-main reveal">
            <img src="../../assets/products/product-07-lifestyle.jpg" alt="ZURAY workshop" />
            <div className="overlay"></div>
            <span className="pill pill-brand badge">Производитель с 2018</span>
            <h1>ZURAY. Кошачья мебель из мастерской.</h1>
          </div>
          <div className="bento-tile bento-hero-stat reveal">
            <span className="eyebrow">Производство</span>
            <div className="bento-stat-num" style={{ marginTop: 18 }}>≈ 1000</div>
            <div className="bento-stat-cap">комплексов в год</div>
          </div>
          <div className="bento-tile bento-hero-cta reveal">
            <span style={{ fontWeight: 600, fontSize: 15, lineHeight: 1.3 }}>Экскурсия на производство — бесплатно</span>
            <ZIcon.ArrowRight size={22} />
          </div>
        </div>

        <div className="bento-cat-row" style={{ marginTop: 16 }}>
          {cats.map((c, i) => (
            <a key={c.slug} href="catalog.html" className="bento-tile bento-cat reveal">
              <img src={c.image} alt={c.name} />
              <div className="label">{c.name} <span style={{ fontWeight: 400, opacity: 0.85, fontSize: 13 }}>· {c.count}</span></div>
            </a>
          ))}
        </div>
      </section>

      {/* ============================ STORY STRIP ============================ */}
      <section className="container" style={{ marginTop: 80 }}>
        <div className="story-strip reveal">
          <div className="story-strip-grid">
            <div>
              <span className="eyebrow">О нас</span>
              <h2 style={{ marginTop: 14 }}>Мы делаем то, что хотели бы видеть у себя дома.</h2>
              <p style={{ marginTop: 18 }}>Семь лет производим кошачью мебель в собственной мастерской, отправляем по всей России, принимаем заказы на индивидуальные комплексы.</p>
              <div style={{ display: 'flex', gap: 10, marginTop: 22, flexWrap: 'wrap' }}>
                <a href="about.html" className="btn btn-outline">О производстве</a>
                <a href="#" className="btn btn-ghost">Записаться на экскурсию <ZIcon.ArrowRight size={16} /></a>
              </div>
            </div>
            <img src="../../assets/products/product-03-condo-grey.png" alt="" />
          </div>
        </div>
      </section>

      {/* ============================ BESTSELLERS ============================ */}
      <section className="container section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Хиты</span>
            <h2 style={{ marginTop: 8 }}>Покупают чаще всего</h2>
          </div>
          <a href="catalog.html">Весь каталог →</a>
        </div>
        <div className="product-grid">
          {products.slice(0, 4).map((p) => (
            <div key={p.slug} className="reveal">
              <ProductCard p={p} onAdd={addToCart} />
            </div>
          ))}
        </div>
      </section>

      {/* ============================ STATS BENTO ============================ */}
      <section className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 16 }}>
          <div className="reveal" style={{ gridColumn: 'span 4', padding: 28, borderRadius: 20, border: '1px solid var(--border)', background: 'var(--surface-2)' }}>
            <div className="bento-stat-num">7</div>
            <div className="bento-stat-cap">лет на рынке</div>
          </div>
          <div className="reveal" style={{ gridColumn: 'span 4', padding: 28, borderRadius: 20, border: '1px solid var(--border)', background: 'var(--surface-2)' }}>
            <div className="bento-stat-num">100+</div>
            <div className="bento-stat-cap">моделей в каталоге</div>
          </div>
          <div className="reveal" style={{ gridColumn: 'span 4', padding: 28, borderRadius: 20, background: 'var(--accent-deep)', color: '#fff' }}>
            <div className="bento-stat-num" style={{ color: '#fff' }}>85 регионов</div>
            <div className="bento-stat-cap" style={{ color: 'rgba(255,255,255,0.85)' }}>отправляем по всей России</div>
          </div>
        </div>
      </section>

      {/* ============================ TOUR CTA BENTO ============================ */}
      <section className="container" style={{ marginTop: 64 }}>
        <div className="reveal" style={{ background: 'var(--brand)', color: '#fff', borderRadius: 28, padding: 'clamp(28px, 4vw, 56px)', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 32, alignItems: 'center' }}>
          <div>
            <span className="eyebrow" style={{ color: 'rgba(255,255,255,0.8)' }}><span style={{ background: 'rgba(255,255,255,0.4)' }}>{''}</span>Экскурсия</span>
            <h2 style={{ marginTop: 14, color: '#fff' }}>Приезжайте к нам в мастерскую</h2>
            <p style={{ marginTop: 14, color: 'rgba(255,255,255,0.85)' }}>Покажем, как делаются комплексы — от каркаса до обмотки. Можно с детьми, можно с котиками. Бесплатно по записи.</p>
            <a href="#" className="btn btn-on-dark btn-lg" style={{ marginTop: 22 }}>Записаться <ZIcon.ArrowRight size={16} /></a>
          </div>
          <img src="../../assets/products/product-07-lifestyle.jpg" alt="" style={{ borderRadius: 20, aspectRatio: '4/3', objectFit: 'cover', width: '100%' }} />
        </div>
      </section>
    </Page>
  );
}

ReactDOM.createRoot(document.getElementById('app')).render(<Home />);
