// screens-sidebar.jsx — Drawer menu + Price toggle + Audience filter

function PriceToggle({ mode, onChange, dark = false }) {
  // segmented control: per night / per month
  const trackRef = React.useRef(null);
  const idx = mode === 'monthly' ? 1 : 0;
  return (
    <div className="price-toggle" ref={trackRef}>
      <div className="price-toggle-thumb"
           style={{ left: `calc(3px + ${idx} * 50%)`, width: 'calc(50% - 3px)' }} />
      <button data-on={mode === 'night' ? '1' : '0'} onClick={() => onChange('night')}>
        <Icon name="clock" size={12} /> Per night
      </button>
      <button data-on={mode === 'monthly' ? '1' : '0'} onClick={() => onChange('monthly')}>
        <Icon name="calendar" size={12} /> Per month
      </button>
    </div>
  );
}

function PriceDisplay({ hostel, room, mode, size = 'md', muted = true }) {
  const v = room ? (mode === 'monthly' ? room.monthly : room.price) : (mode === 'monthly' ? hostel.monthly : hostel.price);
  const unit = mode === 'monthly' ? '/month' : '/night';
  const sizes = {
    sm: { num: 14, unit: 9 },
    md: { num: 18, unit: 10.5 },
    lg: { num: 22, unit: 12 },
    xl: { num: 28, unit: 13 },
  };
  const s = sizes[size];
  return (
    <span>
      <span style={{
        fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: s.num,
        letterSpacing: '-0.015em',
      }}>
        ₨{v.toLocaleString()}
      </span>
      <span style={{ color: muted ? 'var(--text-3)' : 'var(--text-2)', fontSize: s.unit, marginLeft: 3, fontWeight: 500 }}>
        {unit}
      </span>
    </span>
  );
}

function AudiencePills({ aud, max = 3 }) {
  return (
    <span style={{ display: 'inline-flex', gap: 4, flexWrap: 'wrap' }}>
      {aud.slice(0, max).map(a => (
        <span key={a} className="aud-chip">
          <Icon name={AUDIENCE_ICONS[a]} size={10} />
          {AUDIENCE_LABELS[a].split(' ')[0]}
        </span>
      ))}
    </span>
  );
}

// ─────────────── Sidebar drawer ───────────────
function Sidebar({ open, onClose, onNav, onHost, priceMode, setPriceMode, audience, setAudience }) {
  if (!open) return null;
  return (
    <div className="sidebar-backdrop" onClick={onClose}>
      <div className="sidebar" onClick={(e) => e.stopPropagation()}>
        {/* Top region with profile */}
        <div style={{ padding: '54px 20px 16px', background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 52, height: 52, borderRadius: 999,
              background: 'var(--coral)', color: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 20,
            }}>AT</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 16 }}>Ahsan Tariq</div>
              <div style={{ fontSize: 11.5, color: 'var(--text-2)' }}>
                <Icon name="wallet" size={11} /> ₨2,400 credit
              </div>
            </div>
            <button onClick={onClose} style={{
              width: 32, height: 32, borderRadius: 999,
              background: 'var(--surface-2)', border: 'none', color: 'var(--text)',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon name="close" size={16} />
            </button>
          </div>
        </div>

        <div style={{ overflowY: 'auto', flex: 1, padding: '8px 0 20px' }}>
          {/* Stay type */}
          <div style={{ padding: '14px 20px 10px' }}>
            <div className="meta" style={{ fontSize: 10, marginBottom: 8 }}>STAY TYPE</div>
            <PriceToggle mode={priceMode} onChange={setPriceMode} />
          </div>

          <SidebarSection label="WHO'S STAYING">
            <AudienceRow active={audience.includes('students')} onClick={() => setAudience(a => toggleArr(a, 'students'))} icon="book" label="Students" sub="Discounts on monthly plans" />
            <AudienceRow active={audience.includes('working')} onClick={() => setAudience(a => toggleArr(a, 'working'))} icon="briefcase" label="Working professionals" sub="9-to-5 friendly · 24/7 Wi-Fi" />
            <AudienceRow active={audience.includes('travelers')} onClick={() => setAudience(a => toggleArr(a, 'travelers'))} icon="compass" label="Travelers" sub="Short stays · backpacker rates" />
          </SidebarSection>

          <SidebarSection label="BROWSE">
            <NavRow icon="home" label="Home" onClick={() => onNav('home')} />
            <NavRow icon="map" label="Map view" onClick={() => onNav('map')} />
            <NavRow icon="trending" label="Trending this week" badge="04" onClick={() => onNav('home')} />
            <NavRow icon="bookmark" label="Saved hostels" badge="04" />
            <NavRow icon="trip" label="My trips" badge="01" onClick={() => onNav('trips')} />
          </SidebarSection>

          {/* Hostel owner CTA */}
          <div style={{ padding: '20px 16px 0' }}>
            <button onClick={onHost} className="card-tap" style={{
              width: '100%', textAlign: 'left', padding: '18px 16px',
              borderRadius: 18, position: 'relative', overflow: 'hidden',
              background: 'linear-gradient(135deg, var(--ink) 0%, var(--indigo) 100%)',
              color: 'var(--cream)', border: 'none',
              display: 'flex', alignItems: 'center', gap: 14,
            }}>
              <div style={{ flex: 1 }}>
                <div className="meta" style={{ color: 'var(--lemon)', fontSize: 10 }}>FOR HOSTEL OWNERS</div>
                <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 17, margin: '4px 0 4px', letterSpacing: '-0.01em' }}>
                  List your hostel
                </div>
                <div style={{ fontSize: 11.5, color: 'rgba(245,242,236,0.75)' }}>
                  Reach 12k+ travelers and students
                </div>
              </div>
              <div style={{
                width: 38, height: 38, borderRadius: 12, flexShrink: 0,
                background: 'var(--coral)', color: 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon name="arrowR" size={16} />
              </div>
              {/* decorative dots */}
              <div style={{ position: 'absolute', top: -10, right: -10, width: 50, height: 50, borderRadius: 999, background: 'var(--coral)', opacity: 0.18 }} />
              <div style={{ position: 'absolute', bottom: -16, right: 24, width: 30, height: 30, borderRadius: 999, background: 'var(--lemon)', opacity: 0.2 }} />
            </button>
          </div>

          <SidebarSection label="ACCOUNT" topGap>
            <NavRow icon="user" label="Profile" onClick={() => onNav('profile')} />
            <NavRow icon="wallet" label="Payments & wallet" />
            <NavRow icon="bell" label="Notifications" badge="02" />
            <NavRow icon="shield" label="Verify CNIC" sub="Unlocks female floors" highlight />
          </SidebarSection>

          <SidebarSection label="HELP">
            <NavRow icon="message" label="Contact support" />
            <NavRow icon="help" label="How charpai works" />
          </SidebarSection>

          <div style={{ padding: '20px 20px 0' }}>
            <button className="btn btn-ghost" style={{ width: '100%' }}>
              <Icon name="logout" size={16} /> Sign out
            </button>
            <div style={{ textAlign: 'center', fontSize: 10.5, color: 'var(--text-3)', marginTop: 12 }}>
              <Logo size={11} withDot={false} /> · <span className="mono">v0.2.0</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarSection({ label, children, topGap }) {
  return (
    <div style={{ padding: topGap ? '20px 0 0' : '10px 0 0' }}>
      <div className="meta" style={{ fontSize: 10, padding: '8px 20px' }}>{label}</div>
      <div>{children}</div>
    </div>
  );
}

function NavRow({ icon, label, sub, badge, highlight, onClick }) {
  return (
    <button onClick={onClick} className="list-row" style={{
      width: '100%', display: 'flex', alignItems: 'center', gap: 12,
      padding: '12px 20px', background: 'transparent', border: 'none',
      color: 'inherit', textAlign: 'left',
    }}>
      <div style={{
        width: 32, height: 32, borderRadius: 9,
        background: highlight ? 'var(--coral-soft)' : 'var(--surface-2)',
        color: highlight ? 'var(--coral)' : 'var(--text)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon name={icon} size={16} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 14, lineHeight: 1.2 }}>{label}</div>
        {sub && <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>{sub}</div>}
      </div>
      {badge && (
        <span style={{
          minWidth: 22, height: 20, padding: '0 7px', borderRadius: 999,
          background: highlight ? 'var(--coral)' : 'var(--surface-2)',
          color: highlight ? 'white' : 'var(--text-2)',
          fontFamily: 'JetBrains Mono', fontWeight: 600, fontSize: 10,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}>{badge}</span>
      )}
      <Icon name="chevR" size={14} color="var(--text-3)" />
    </button>
  );
}

function AudienceRow({ active, onClick, icon, label, sub }) {
  return (
    <button onClick={onClick} className="list-row" style={{
      width: '100%', display: 'flex', alignItems: 'center', gap: 12,
      padding: '12px 20px', background: 'transparent', border: 'none',
      color: 'inherit', textAlign: 'left',
    }}>
      <div style={{
        width: 32, height: 32, borderRadius: 9,
        background: active ? 'var(--coral)' : 'var(--surface-2)',
        color: active ? 'white' : 'var(--text)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'background 0.18s',
      }}>
        <Icon name={icon} size={16} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 14, lineHeight: 1.2 }}>{label}</div>
        <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>{sub}</div>
      </div>
      <span style={{
        width: 36, height: 20, borderRadius: 999, padding: 2,
        background: active ? 'var(--coral)' : 'var(--border-2)',
        position: 'relative', transition: 'background 0.15s', flexShrink: 0,
      }}>
        <span style={{
          display: 'block', width: 16, height: 16, borderRadius: 999, background: 'white',
          transform: active ? 'translateX(16px)' : 'translateX(0)',
          transition: 'transform 0.18s',
        }} />
      </span>
    </button>
  );
}

function toggleArr(arr, v) {
  return arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v];
}

Object.assign(window, { Sidebar, PriceToggle, PriceDisplay, AudiencePills, toggleArr });
