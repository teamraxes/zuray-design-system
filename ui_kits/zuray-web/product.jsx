// Product page — gallery + sticky info + tabs + recommended + custom CTA
const { useState } = React;

function Product() {
  const products = window.ZURAY_PRODUCTS;
  const p = products[0]; // Алтай — sale
  const [mainImg, setMainImg] = useState(0);
  const [color, setColor] = useState(0);
  const [mat, setMat] = useState(0);
  const [height, setHeight] = useState(1);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('description');
  const addToCart = () => window.zurayToast(`«${p.name.split(',')[0]}» × ${qty} добавлен в корзину`);

  return (
    <Page active="catalog">
      <section className="container" style={{ paddingTop: 24 }}>
        <div className="breadcrumb">
          <a href="index.html">Главная</a> &nbsp;/&nbsp;
          <a href="catalog.html">Каталог</a> &nbsp;/&nbsp;
          <a href="catalog.html">Комплексы</a> &nbsp;/&nbsp;
          {p.name.split(',')[0]}
        </div>

        <div className="product-layout" style={{ marginTop: 28 }}>
          {/* ============= GALLERY ============= */}
          <div className="gallery">
            <div className="gallery-thumbs">
              {p.images.map((src, i) => (
                <button key={i} className={'gallery-thumb' + (mainImg === i ? ' is-active' : '')} onClick={() => setMainImg(i)} aria-label={`Фото ${i+1}`}>
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
            <div className="gallery-main">
              <img src={p.images[mainImg]} alt={p.name} />
            </div>
          </div>

          {/* ============= INFO ============= */}
          <div className="product-info">
            <div className="feature-pills">
              {p.features.map(f => (
                <span key={f} className="pill pill-warm">{f}</span>
              ))}
            </div>
            <h1>{p.name}</h1>
            <div className="product-rating">
              <span className="stars">★★★★★</span>
              <span>{p.rating} · {p.reviews} отзывов</span>
              <span style={{ color: 'var(--border-strong)' }}>·</span>
              <a href="#" style={{ color: 'var(--text-mute)' }}>Артикул AL-165-J</a>
            </div>

            <div className="price-row">
              <span className="price">{window.fmtMoney(p.price)} ₽</span>
              {p.oldPrice && <span className="price-old">{window.fmtMoney(p.oldPrice)} ₽</span>}
              {p.oldPrice && <span className="price-save">Экономия {window.fmtMoney(p.oldPrice - p.price)} ₽</span>}
            </div>

            <div className="variant-group">
              <div className="variant-group-label">Цвет: <strong>обмотка джут, чехол {['бежевый','серый','графит','кремовый','коричневый'][color]}</strong></div>
              <div style={{ display: 'flex', gap: 8 }}>
                {p.swatches.map((c, i) => (
                  <button key={i}
                    className={'color-chip' + (color === i ? ' is-active' : '')}
                    style={{ background: c, width: 32, height: 32 }}
                    onClick={() => setColor(i)}
                    aria-label={'Цвет ' + (i+1)} />
                ))}
              </div>
            </div>

            <div className="variant-group">
              <div className="variant-group-label">Материал когтеточки: <strong>{p.materials[mat]}</strong></div>
              <div style={{ display: 'flex', gap: 8 }}>
                {p.materials.map((m, i) => (
                  <button key={m} className={'pill-btn' + (mat === i ? ' is-active' : '')} onClick={() => setMat(i)}>{m}</button>
                ))}
              </div>
            </div>

            <div className="variant-group">
              <div className="variant-group-label">Высота: <strong>{p.heights[height]}</strong></div>
              <div style={{ display: 'flex', gap: 8 }}>
                {p.heights.map((h, i) => (
                  <button key={h} className={'pill-btn' + (height === i ? ' is-active' : '')} onClick={() => setHeight(i)}>{h}</button>
                ))}
              </div>
            </div>

            <div className="buy-row" style={{ marginTop: 8 }}>
              <div className="qty-stepper">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="Меньше">−</button>
                <span className="val">{qty}</span>
                <button onClick={() => setQty(q => q + 1)} aria-label="Больше">+</button>
              </div>
              <button className="btn btn-primary btn-lg" onClick={addToCart} style={{ flex: 1 }}>В корзину</button>
            </div>
            <div className="buy-row">
              <button className="btn btn-outline btn-lg" style={{ flex: 1 }}>Купить в 1 клик</button>
            </div>

            <div className="shipping-estimator">
              <div className="shipping-estimator-title">Доставка</div>
              <input placeholder="Введите город — узнаем срок и стоимость" />
              <div style={{ marginTop: 10, display: 'flex', gap: 16, fontSize: 13, color: 'var(--accent-deep)' }}>
                <span>СДЭК · от 350 ₽</span>
                <span style={{ color: 'var(--text-mute)' }}>·</span>
                <span>Boxberry · от 290 ₽</span>
                <span style={{ color: 'var(--text-mute)' }}>·</span>
                <span>Почта России</span>
              </div>
            </div>
          </div>
        </div>

        {/* ============= TABS ============= */}
        <div className="product-tabs" style={{ marginTop: 56 }}>
          <div className="product-tabs-row">
            {[
              ['description', 'Описание'],
              ['specs', 'Характеристики'],
              ['reviews', `Отзывы · ${p.reviews}`],
              ['delivery', 'Доставка'],
            ].map(([k, label]) => (
              <button key={k} className={'product-tab' + (tab === k ? ' is-active' : '')} onClick={() => setTab(k)}>{label}</button>
            ))}
          </div>
        </div>
        <div className="tab-panel">
          {tab === 'description' && (
            <div>
              <p style={{ fontSize: 17, lineHeight: 1.6 }}>«Алтай» — высокий комплекс для одной взрослой кошки или семейства котят. Каркас из берёзовой фанеры 18 мм, столбики обмотаны натуральным джутом — обмотку можно заменить, когда сточится. Чехол съёмный, стирается.</p>
              <p style={{ marginTop: 14, color: 'var(--text-mute)' }}>Все детали мы режем и шьём сами в мастерской под Москвой. На комплекс — гарантия 12 месяцев. Если что-то отойдёт или сломается — починим бесплатно.</p>
            </div>
          )}
          {tab === 'specs' && (
            <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: 14 }}>
              <tbody>
                {[
                  ['Высота', '165 см'],
                  ['Размер основания', '50 × 50 см'],
                  ['Вес', '12 кг'],
                  ['Каркас', 'Берёзовая фанера 18 мм'],
                  ['Обмотка столбиков', 'Натуральный джут, сменная'],
                  ['Чехол', 'Плюш, съёмный'],
                  ['Гарантия', '12 месяцев'],
                ].map(([k, v]) => (
                  <tr key={k} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '14px 0', color: 'var(--text-mute)', width: 240 }}>{k}</td>
                    <td style={{ padding: '14px 0', fontWeight: 500 }}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {tab === 'reviews' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {[
                { name: 'Мария К.', rating: 5, date: '12 марта 2026', text: 'Кот в восторге. Особенно домик — сидит там как султан. Сборка заняла минут 20, всё подписано.' },
                { name: 'Алексей П.', rating: 5, date: '4 марта 2026', text: 'Брал на двух мейн-кунов. Стоит крепко, не шатается. Джут потолще, чем у конкурентов.' },
                { name: 'Елена С.', rating: 4, date: '28 февраля 2026', text: 'Хороший комплекс. Один шуруп пришёл с дефектом — написала в чат, прислали замену.' },
              ].map((r, i) => (
                <div key={i} style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 16, padding: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <strong>{r.name}</strong>
                    <span style={{ color: 'var(--text-mute)', fontSize: 13 }}>{r.date}</span>
                  </div>
                  <div style={{ color: 'var(--brand)', letterSpacing: 2, margin: '6px 0' }}>{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</div>
                  <p style={{ margin: 0, color: 'var(--ink)' }}>{r.text}</p>
                </div>
              ))}
            </div>
          )}
          {tab === 'delivery' && (
            <div style={{ fontSize: 15, lineHeight: 1.7 }}>
              <p><strong>По Москве и Подмосковью.</strong> Собственная доставка — 350 ₽, бесплатно при заказе от 5 000 ₽. Доставка в день заказа, если оформить до 14:00.</p>
              <p><strong>По России.</strong> СДЭК, Boxberry, Почта России. Срок — от 3 дней. Стоимость рассчитывается автоматически по адресу.</p>
              <p><strong>Самовывоз с производства.</strong> Бесплатно, со склада в Балашихе. Можно совместить с экскурсией.</p>
            </div>
          )}
        </div>

        {/* ============= RECOMMENDED ============= */}
        <div className="section-head" style={{ marginTop: 56 }}>
          <h2>С этим товаром берут</h2>
          <a href="catalog.html">К каталогу →</a>
        </div>
        <div className="product-grid">
          {products.slice(1, 5).map(rp => (
            <ProductCard key={rp.slug} p={rp} onAdd={() => window.zurayToast(`«${rp.name.split(',')[0]}» добавлен в корзину`)} />
          ))}
        </div>

        {/* ============= CUSTOM CTA ============= */}
        <div style={{ marginTop: 64, background: 'var(--warm)', borderRadius: 28, padding: 'clamp(28px, 4vw, 56px)', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 32, alignItems: 'center' }}>
          <div>
            <span className="eyebrow">Индивидуальный заказ</span>
            <h2 style={{ marginTop: 14, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(1.6rem, 1rem + 2vw, 2.4rem)', letterSpacing: '-0.025em', lineHeight: 1.1 }}>Не нашли подходящий?</h2>
            <p style={{ marginTop: 12, fontSize: 16, lineHeight: 1.55 }}>Соберём индивидуальный комплекс под вашу квартиру и кошку. Скажите размер ниши, вес и характер кота — пришлём эскиз и смету за 2 дня.</p>
            <div style={{ display: 'flex', gap: 10, marginTop: 22, flexWrap: 'wrap' }}>
              <a href="#" className="btn btn-primary btn-lg">Оставить заявку</a>
              <a href="#" className="btn btn-ghost">Примеры работ →</a>
            </div>
          </div>
          <img src="../../assets/products/product-05-tower-hammock.png" alt="" style={{ borderRadius: 20, aspectRatio: '4/3', objectFit: 'cover', width: '100%', background: '#fff' }} />
        </div>
      </section>
    </Page>
  );
}

ReactDOM.createRoot(document.getElementById('app')).render(<Product />);
