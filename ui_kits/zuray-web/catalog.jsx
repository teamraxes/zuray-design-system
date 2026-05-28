// Catalog page — sidebar filter + 4-col grid + sort
const { useState } = React;

function Catalog() {
  const all = window.ZURAY_PRODUCTS;
  // duplicate to fill a denser grid (demo)
  const products = [...all, ...all].map((p, i) => ({ ...p, slug: p.slug + '-' + i }));
  const addToCart = (p) => window.zurayToast && window.zurayToast(`«${p.name.split(',')[0]}» добавлен в корзину`);
  const [checked, setChecked] = useState({ materials: ['Джут', 'Ковролин'], features: [] });
  const toggle = (group, val) => setChecked((c) => ({
    ...c, [group]: c[group].includes(val) ? c[group].filter(v => v !== val) : [...c[group], val]
  }));
  const colors = [['#A89C82','beige'],['#8C8983','grey'],['#3B3B3B','graphite'],['#D8C7A6','cream'],['#5A4838','brown'],['#E8DEC8','warm']];
  const [activeColor, setActiveColor] = useState(1);

  return (
    <Page active="catalog">
      <section className="container" style={{ paddingTop: 24 }}>
        <div className="breadcrumb"><a href="index.html">Главная</a> &nbsp;/&nbsp; <a href="#">Каталог</a> &nbsp;/&nbsp; Комплексы</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 8, marginBottom: 24, flexWrap: 'wrap' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(1.8rem, 1rem + 2vw, 2.6rem)', letterSpacing: '-0.025em', margin: 0 }}>Комплексы</h1>
          <span style={{ color: 'var(--text-mute)', fontSize: 14 }}>{products.length} товаров</span>
        </div>

        <div className="catalog-layout">
          {/* ===================== SIDEBAR ===================== */}
          <aside className="filter-sidebar">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 16 }}>Фильтры</div>
              <button className="filter-clear">Сбросить</button>
            </div>

            <div className="filter-group" style={{ borderTop: 0, paddingTop: 0, marginTop: 0 }}>
              <div className="filter-group-title">Цена, ₽</div>
              <div className="range">
                <div className="track" style={{ left: '20%', right: '25%' }}></div>
                <div className="thumb" style={{ left: '20%' }}></div>
                <div className="thumb" style={{ left: '75%' }}></div>
              </div>
              <div className="range-values"><span>3 200 ₽</span><span>18 500 ₽</span></div>
            </div>

            <div className="filter-group">
              <div className="filter-group-title">Материал <span className="count">(124)</span></div>
              {[['Джут', 64], ['Ковролин', 42], ['Плюш', 82], ['Сизаль', 18]].map(([m, n]) => (
                <label key={m} className="filter-check">
                  <input type="checkbox" checked={checked.materials.includes(m)} onChange={() => toggle('materials', m)} />
                  <span className="box"></span>
                  {m}
                  <span className="count">{n}</span>
                </label>
              ))}
            </div>

            <div className="filter-group">
              <div className="filter-group-title">Высота</div>
              {[['до 100 см', 12], ['100–150 см', 28], ['150–200 см', 41], ['свыше 200 см', 18]].map(([h, n]) => (
                <label key={h} className="filter-check">
                  <input type="checkbox" />
                  <span className="box"></span>
                  {h}
                  <span className="count">{n}</span>
                </label>
              ))}
            </div>

            <div className="filter-group">
              <div className="filter-group-title">Цвет</div>
              <div className="color-chip-row">
                {colors.map(([c, n], i) => (
                  <button key={i} className={'color-chip' + (activeColor === i ? ' is-active' : '')} title={n} style={{ background: c }} onClick={() => setActiveColor(i)} aria-label={n} />
                ))}
              </div>
            </div>

            <div className="filter-group">
              <div className="filter-group-title">Особенности</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {['С гамаком', 'С домиком', 'С когтеточкой', 'Сменная обмотка', 'Для крупных кошек', '4 уровня'].map(t => {
                  const on = checked.features.includes(t);
                  return (
                    <button key={t}
                      onClick={() => toggle('features', t)}
                      style={{ padding: '6px 12px', borderRadius: 999, fontSize: 12, fontWeight: 600, fontFamily: 'var(--font-body)', cursor: 'pointer', border: '1.5px solid ' + (on ? 'var(--brand)' : 'var(--border)'), background: on ? 'var(--brand-a08)' : 'transparent', color: on ? 'var(--brand-deep)' : 'var(--ink)' }}>{t}</button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* ===================== GRID ===================== */}
          <div>
            <div className="catalog-toolbar">
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {checked.materials.map(m => (
                  <span key={m} className="pill pill-neutral" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, cursor: 'pointer' }} onClick={() => toggle('materials', m)}>
                    {m} <ZIcon.X size={12} />
                  </span>
                ))}
              </div>
              <select className="sort-select">
                <option>По популярности</option>
                <option>Сначала дешёвые</option>
                <option>Сначала дорогие</option>
                <option>Новинки</option>
              </select>
            </div>
            <div className="product-grid">
              {products.map((p) => (
                <ProductCard key={p.slug} p={p} onAdd={addToCart} />
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: 40, color: 'var(--text-mute)', fontSize: 14 }}>
              Загружено {products.length} из {products.length * 3}
              <div style={{ marginTop: 16 }}>
                <button className="btn btn-outline">Показать ещё</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Page>
  );
}

ReactDOM.createRoot(document.getElementById('app')).render(<Catalog />);
