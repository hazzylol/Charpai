// screens-results.jsx — Search results + Map screens

function ResultsScreen({ city, onBack, onHostel, onMap, onFilter, priceMode, setPriceMode, audience }) {
  const cityObj = CITIES.find(c => c.id === city) || CITIES[0];
  const list = HOSTELS.filter(h => {
    if (city && h.city !== city) return false;
    if (audience && audience.length > 0 && audience.length < 3 && !h.audience.some(a => audience.includes(a))) return false;
    return true;
  });
  const [sort, setSort] = React.useState('recommended');

  return (
    <div className="screen">
      <ScreenHeader title={cityObj.name} onBack={onBack} right={
        <button onClick={onMap} style={{
          height: 38, padding: '0 14px', borderRadius: 999, border: '1px solid var(--border)',
          background: 'var(--surface)', color: 'var(--text)', fontWeight: 600, fontSize: 13,
          display: 'inline-flex', alignItems: 'center', gap: 6,
        }}>
          <Icon name="map" size={15} /> Map
        </button>
      } />

      {/* Search summary bar */}
      <div style={{ padding: '0 16px 12px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button className="input" style={{
          display: 'flex', alignItems: 'center', gap: 10, height: 46,
          borderRadius: 14, padding: '0 14px',
        }}>
          <Icon name="search" size={16} color="var(--coral)" />
          <span style={{ flex: 1, textAlign: 'left', fontSize: 13.5 }}>
            {cityObj.name} · <span style={{ color: 'var(--text-2)' }}>
              {priceMode === 'monthly' ? '1 Jun · 1 month' : '16–19 May'} · 1 person
            </span>
          </span>
          <Icon name="close" size={14} color="var(--text-3)" />
        </button>

        {/* Price toggle row */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <PriceToggle mode={priceMode} onChange={setPriceMode} />
        </div>

        {/* Filter chips */}
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', margin: '0 -16px', padding: '2px 16px', scrollbarWidth: 'none' }}>
          <FilterChip onClick={onFilter} icon="sliders" active>All filters</FilterChip>
          <FilterChip icon="shield">Verified</FilterChip>
          <FilterChip icon="female">Female-only</FilterChip>
          <FilterChip icon="cash">Cash OK</FilterChip>
          <FilterChip icon="book">Study room</FilterChip>
          <FilterChip icon="pot">Mess included</FilterChip>
          <FilterChip icon="wifi">Fast Wi-Fi</FilterChip>
        </div>
      </div>

      <div className="hairline" />

      {/* Results header */}
      <div style={{ padding: '12px 20px 8px', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
        <div>
          <span className="h-3" style={{ fontFamily: 'Space Grotesk', fontWeight: 600 }}>
            {list.length} hostel{list.length !== 1 ? 's' : ''}
          </span>
          <span className="meta" style={{ marginLeft: 8, fontSize: 10 }}>
            FROM ₨{Math.min(...list.map(h => priceMode === 'monthly' ? h.monthly : h.price)).toLocaleString()}/{priceMode === 'monthly' ? 'mo' : 'night'}
          </span>
        </div>
        <button onClick={() => setSort(s => s === 'recommended' ? 'price' : 'recommended')} style={{
          background: 'none', border: 'none', color: 'var(--text-2)', fontWeight: 600, fontSize: 12.5,
          display: 'inline-flex', alignItems: 'center', gap: 4,
        }}>
          Sort: {sort === 'recommended' ? 'Recommended' : 'Price ↑'}
          <Icon name="chevD" size={12} />
        </button>
      </div>

      <div className="app-scroll">
        <div style={{ padding: '0 16px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {list.map(h => <HostelCard key={h.id} hostel={h} onClick={onHostel} priceMode={priceMode} />)}
          {list.length === 0 && (
            <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-2)' }}>No results.</div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterChip({ children, icon, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      flexShrink: 0,
      height: 36, padding: '0 14px', borderRadius: 999,
      border: '1.5px solid ' + (active ? 'var(--ink)' : 'var(--border-2)'),
      background: active ? 'var(--ink)' : 'var(--surface)',
      color: active ? 'var(--cream)' : 'var(--text)',
      fontWeight: 600, fontSize: 13,
      display: 'inline-flex', alignItems: 'center', gap: 5,
    }}>
      {icon && <Icon name={icon} size={14} />}
      {children}
    </button>
  );
}

// ─────────────── Map screen (fullscreen) ───────────────
function MapScreen({ onBack, onHostel }) {
  const [active, setActive] = React.useState(HOSTELS[0]);

  return (
    <div className="screen" style={{ position: 'relative' }}>
      {/* Fullscreen map */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <MapBackground pins={HOSTELS} activeId={active && active.id} onPin={setActive} />
      </div>

      {/* Floating header */}
      <ScreenHeader title="Map view" onBack={onBack} transparent right={
        <button style={{
          width: 38, height: 38, borderRadius: 999, border: '1px solid var(--border)',
          background: 'rgba(255,255,255,0.94)', color: 'var(--ink)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="sliders" size={18} />
        </button>
      } />

      {/* Floating filter chips */}
      <div style={{
        position: 'absolute', top: 110, left: 0, right: 0,
        padding: '0 16px', display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none',
        zIndex: 4,
      }}>
        <FilterChip icon="shield" active>Verified</FilterChip>
        <FilterChip icon="female">Female</FilterChip>
        <FilterChip icon="cash">Cash</FilterChip>
        <FilterChip>Under ₨1500</FilterChip>
      </div>

      {/* Active hostel card */}
      {active && (
        <div style={{
          position: 'absolute', bottom: 100, left: 16, right: 16, zIndex: 4,
          animation: 'slideUp 0.25s cubic-bezier(0.2,0.7,0.2,1)',
        }}>
          <button onClick={() => onHostel(active)} style={{
            width: '100%', background: 'var(--surface)', borderRadius: 18,
            border: '1px solid var(--border)',
            boxShadow: '0 12px 32px rgba(14,17,41,0.18)',
            padding: 12, display: 'flex', gap: 12,
            color: 'inherit', textAlign: 'left',
          }}>
            <div style={{ width: 80, height: 80, flexShrink: 0 }}>
              <HostelScene scene={active.scene} hue={active.hue} style={{ position: 'relative', height: 80, borderRadius: 12 }} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {active.badges.includes('verified') && <Badge kind="verified" />}
                <Stars rating={active.rating} size={11} />
              </div>
              <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 15, marginTop: 4, lineHeight: 1.15 }}>
                {active.name}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--text-2)', marginTop: 2 }}>{active.area}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 6 }}>
                <span style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 16 }}>
                  ₨{active.price.toLocaleString()}<span style={{ fontSize: 10, color: 'var(--text-3)', fontWeight: 500 }}>/night</span>
                </span>
                <span style={{ fontSize: 11, color: 'var(--coral)', fontWeight: 600 }}>View →</span>
              </div>
            </div>
          </button>
        </div>
      )}

      {/* Floating bottom bar with hostel count */}
      <div style={{
        position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)',
        zIndex: 3,
      }}>
        <div style={{
          height: 40, padding: '0 18px', borderRadius: 999,
          background: 'var(--ink)', color: 'var(--cream)',
          display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 600, fontSize: 13,
          boxShadow: '0 8px 20px rgba(14,17,41,0.25)',
        }}>
          <Icon name="layers" size={15} />
          <span><span className="mono">{HOSTELS.length}</span> hostels in view</span>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ResultsScreen, MapScreen, FilterChip });
