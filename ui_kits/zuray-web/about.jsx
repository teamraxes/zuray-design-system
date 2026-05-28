// About page — editorial long-read with bento blocks
function About() {
  return (
    <Page active="about">
      <section className="container" style={{ paddingTop: 24 }}>
        <div className="breadcrumb"><a href="index.html">Главная</a> &nbsp;/&nbsp; О компании</div>

        <div className="about-head">
          <div>
            <span className="eyebrow">Производство с 2018</span>
            <h1 style={{ marginTop: 14, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(2rem, 1.2rem + 3vw, 4rem)', letterSpacing: '-0.025em', lineHeight: 1.05 }}>Мы делаем то, что хотели бы видеть у себя дома.</h1>
          </div>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--text-mute)', margin: 0 }}>Семь лет производим кошачью мебель в собственной мастерской под Москвой. Отправляем по всей России, принимаем заказы на индивидуальные комплексы.</p>
        </div>

        {/* ============= HERO BENTO ============= */}
        <div className="about-hero reveal">
          <div style={{ borderRadius: 28, overflow: 'hidden', aspectRatio: '4/3', background: '#F1EFEA', position: 'relative' }}>
            <img src="../../assets/products/product-02-tower-beige.jpg" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="" />
          </div>
          <div className="about-hero-right">
            <div style={{ borderRadius: 28, overflow: 'hidden', background: '#F1EFEA', aspectRatio: '4/3' }}>
              <img src="../../assets/products/product-08-hammock-lifestyle.png" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="" />
            </div>
            <div style={{ borderRadius: 28, background: 'var(--warm)', padding: 'clamp(20px, 2vw, 28px)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 140, gap: 18 }}>
              <span className="eyebrow">В цифрах</span>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(2rem, 1rem + 2.6vw, 3rem)', lineHeight: 1, letterSpacing: '-0.025em' }}>≈ 1000</div>
                <div style={{ fontSize: 13, color: 'var(--accent-deep)', marginTop: 6, fontWeight: 500 }}>комплексов в год · 85 регионов</div>
              </div>
            </div>
          </div>
        </div>

        {/* ============= BENTO STATS ============= */}
        <div className="about-stats">
          <div className="s-1 reveal" style={{ borderRadius: 20, padding: 'clamp(20px, 3vw, 28px)', background: 'var(--accent-deep)', color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
            <span style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, opacity: 0.7 }}>Производство</span>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(2.2rem, 1.2rem + 2.6vw, 4rem)', lineHeight: 1, letterSpacing: '-0.025em' }}>≈ 1000</div>
              <div style={{ fontSize: 14, opacity: 0.85, marginTop: 6 }}>комплексов в год</div>
            </div>
          </div>
          <div className="s-2 reveal" style={{ borderRadius: 20, padding: 22, background: 'var(--warm)' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 36, lineHeight: 1, letterSpacing: '-0.025em' }}>7</div>
            <div style={{ fontSize: 13, color: 'var(--accent-deep)', marginTop: 4, fontWeight: 500 }}>лет в мастерской</div>
          </div>
          <div className="s-3 reveal" style={{ borderRadius: 20, overflow: 'hidden' }}>
            <img src="../../assets/products/product-10-detail.png" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', background: '#F1EFEA' }} />
          </div>
          <div className="s-4 reveal" style={{ borderRadius: 20, padding: 22, background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 28, lineHeight: 1, letterSpacing: '-0.025em' }}>85 регионов</div>
            <div style={{ fontSize: 13, color: 'var(--text-mute)', marginTop: 4 }}>отправляем по всей России</div>
          </div>
        </div>

        {/* ============= TIMELINE ============= */}
        <div style={{ marginTop: 64 }}>
          <span className="eyebrow">Как мы росли</span>
          <h2 style={{ marginTop: 14, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(1.6rem, 1rem + 1.8vw, 2.4rem)', letterSpacing: '-0.025em', lineHeight: 1.1, marginBottom: 32 }}>Хронология мастерской</h2>
          <div className="about-timeline">
            {[
              { y: '2018', t: 'Первый стол в гараже', d: 'Линар собирал первые комплексы для своих кошек.' },
              { y: '2020', t: 'Аренда мастерской', d: 'Переехали в 80-метровый цех под Москвой.' },
              { y: '2023', t: 'Сменные элементы', d: 'Запустили линейку запчастей — обмотки, чехлы.' },
              { y: '2026', t: 'Свой сайт', d: 'Отказались от шаблонов — пишем собственный.' },
            ].map((s, i) => (
              <div key={i} className="reveal" style={{ borderRadius: 20, padding: 24, background: i === 3 ? 'var(--brand)' : 'var(--surface-2)', color: i === 3 ? '#fff' : 'var(--ink)', border: i === 3 ? '0' : '1px solid var(--border)' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 32, lineHeight: 1, letterSpacing: '-0.025em' }}>{s.y}</div>
                <div style={{ marginTop: 14, fontWeight: 600, fontSize: 15 }}>{s.t}</div>
                <div style={{ marginTop: 6, fontSize: 13, opacity: i === 3 ? 0.85 : 1, color: i === 3 ? '#fff' : 'var(--text-mute)' }}>{s.d}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ============= INNOVATION LIST ============= */}
        <div style={{ marginTop: 80 }}>
          <span className="eyebrow">Инновации</span>
          <h2 style={{ marginTop: 14, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(1.6rem, 1rem + 1.8vw, 2.4rem)', letterSpacing: '-0.025em', lineHeight: 1.1, marginBottom: 32 }}>Что мы делаем иначе</h2>

          <div className="about-innov-top">
            <div className="reveal photo" style={{ borderRadius: 20, overflow: 'hidden', position: 'relative', minHeight: 320 }}>
              <img src="../../assets/products/product-08-hammock-lifestyle.png" style={{ width: '100%', height: '100%', objectFit: 'cover', background: '#fff' }} alt="" />
              <div style={{ position: 'absolute', left: 24, right: 24, bottom: 24, color: '#fff', textShadow: '0 1px 8px rgba(0,0,0,0.5)' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em' }}>Сменная обмотка</div>
                <div style={{ fontSize: 13, opacity: 0.95, marginTop: 4 }}>Когда джут стачивается — меняете сами за 5 минут.</div>
              </div>
            </div>

            <div className="reveal" style={{ borderRadius: 20, background: 'var(--warm)', padding: 28, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24, minHeight: 240 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.1rem, 0.8rem + 0.8vw, 1.4rem)', fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.3, color: 'var(--ink)' }}>«Мы делаем мебель, а не товары. Каждый комплекс собран в одной мастерской — без сборочных линий.»</div>
              <div style={{ fontSize: 13, color: 'var(--accent-deep)' }}>— Линар Бабаевский, основатель</div>
            </div>
          </div>

          <div className="about-innov-bottom">
            <div className="reveal" style={{ borderRadius: 20, padding: 24, background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 28, lineHeight: 1, letterSpacing: '-0.025em', color: 'var(--brand)' }}>18 мм</div>
              <div style={{ marginTop: 12, fontWeight: 600 }}>Берёзовая фанера</div>
              <div style={{ marginTop: 4, fontSize: 13, color: 'var(--text-mute)' }}>Каркас держит даже 12-килограммового мейн-куна.</div>
            </div>
            <div className="reveal" style={{ borderRadius: 20, padding: 24, background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 28, lineHeight: 1, letterSpacing: '-0.025em', color: 'var(--brand)' }}>12 мес.</div>
              <div style={{ marginTop: 12, fontWeight: 600 }}>Гарантия</div>
              <div style={{ marginTop: 4, fontSize: 13, color: 'var(--text-mute)' }}>Если что-то отошло или сломалось — починим бесплатно.</div>
            </div>
            <div className="reveal" style={{ borderRadius: 20, padding: 24, background: 'var(--brand)', color: '#fff' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 28, lineHeight: 1, letterSpacing: '-0.025em' }}>Custom</div>
              <div style={{ marginTop: 12, fontWeight: 600 }}>Под вашу нишу</div>
              <div style={{ marginTop: 4, fontSize: 13, opacity: 0.85 }}>Скажете размер — пришлём эскиз и смету за 2 дня.</div>
            </div>
          </div>
        </div>

        {/* ============= TOUR CTA ============= */}
        <div className="about-tour">
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(1.4rem, 0.8rem + 1.6vw, 2.2rem)', letterSpacing: '-0.025em', lineHeight: 1.15, color: '#fff', margin: 0 }}>Приезжайте посмотреть, как мы работаем</h2>
            <p style={{ marginTop: 10, marginBottom: 0, color: 'rgba(255,255,255,0.85)', fontSize: 16 }}>Экскурсия по мастерской — бесплатно, по записи.</p>
          </div>
          <a href="#" className="btn btn-on-dark btn-lg">Записаться →</a>
        </div>
      </section>
    </Page>
  );
}
ReactDOM.createRoot(document.getElementById('app')).render(<About />);
