// chrome.jsx — Logo, BottomNav, headers, common bits

function Logo({ size = 18, color, withDot = true }) {
  // Stylized "charpai" wordmark — lowercase Space Grotesk with a lemon dot square
  return (
    <span style={{
      fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: size,
      letterSpacing: '-0.04em', lineHeight: 1, color: color || 'inherit',
      display: 'inline-flex', alignItems: 'baseline', gap: 1,
    }}>
      charpa
      <span style={{ position: 'relative', display: 'inline-block', paddingRight: 1 }}>
        i
        {withDot && (
          <span style={{
            position: 'absolute', top: -size * 0.18, left: '50%',
            transform: 'translateX(-50%)',
            width: size * 0.28, height: size * 0.28,
            background: 'var(--coral)', borderRadius: 2,
          }} />
        )}
      </span>
    </span>
  );
}

function LogoMark({ size = 28 }) {
  // tiny C-shape with lemon dot
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.32,
      background: 'var(--ink)', color: 'var(--cream)',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'Space Grotesk', fontWeight: 700,
      fontSize: size * 0.5, letterSpacing: '-0.04em',
      position: 'relative',
    }}>
      c
      <span style={{
        position: 'absolute', top: size * 0.18, right: size * 0.22,
        width: size * 0.16, height: size * 0.16,
        background: 'var(--coral)', borderRadius: 2,
      }} />
    </div>
  );
}

function BottomNav({ active, onChange }) {
  const tabs = [
    { id: 'home', label: 'Explore', icon: 'compass' },
    { id: 'map', label: 'Map', icon: 'map' },
    { id: 'trips', label: 'Trips', icon: 'trip' },
    { id: 'profile', label: 'Account', icon: 'user' },
  ];
  return (
    <div className="tabbar">
      {tabs.map(t => (
        <button key={t.id} className="tab" data-active={active === t.id ? '1' : '0'}
                onClick={() => onChange(t.id)}>
          <Icon name={t.icon} size={24} />
          <span>{t.label}</span>
        </button>
      ))}
    </div>
  );
}

function ScreenHeader({ title, onBack, right, transparent = false, dark = false }) {
  return (
    <div style={{
      flexShrink: 0,
      padding: '54px 16px 10px',
      display: 'flex', alignItems: 'center', gap: 10,
      background: transparent ? 'transparent' : 'var(--bg)',
      position: 'relative', zIndex: 5,
    }}>
      {onBack && (
        <button onClick={onBack} style={{
          width: 38, height: 38, borderRadius: 999,
          border: 'none', background: transparent ? 'rgba(255,255,255,0.92)' : 'var(--surface)',
          boxShadow: transparent ? '0 2px 8px rgba(0,0,0,0.12)' : 'none',
          border: '1px solid var(--border)',
          color: dark && transparent ? '#000' : 'var(--text)',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="chevL" size={18} />
        </button>
      )}
      <div style={{
        flex: 1, fontFamily: 'Space Grotesk', fontWeight: 600,
        fontSize: 17, letterSpacing: '-0.01em',
        color: dark && transparent ? '#000' : 'inherit',
      }}>{title}</div>
      {right}
    </div>
  );
}

function Badge({ kind, children, icon }) {
  const labels = {
    verified: 'Verified',
    cash: 'Cash OK',
    female: 'Female floor',
  };
  const icons = {
    verified: 'shield',
    cash: 'cash',
    female: 'female',
  };
  return (
    <span className={`pill pill-${kind}`}>
      <Icon name={icons[kind] || icon} size={12} />
      {children || labels[kind]}
    </span>
  );
}

function Stars({ rating, size = 13, color = 'var(--coral)' }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, color }}>
      <Icon name="star" size={size} />
      <span style={{ color: 'var(--text)', fontWeight: 600, fontSize: size + 1 }}>{rating}</span>
    </span>
  );
}

// Reusable hostel card used in home + results
function HostelCard({ hostel, onClick, dense = false, priceMode = 'night' }) {
  const [liked, setLiked] = React.useState(false);
  return (
    <button onClick={() => onClick(hostel)} className="card-tap" style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 18,
      padding: 0,
      textAlign: 'left',
      width: '100%',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      color: 'inherit',
    }}>
      <div className="hostel-card-img" style={{ position: 'relative', width: '100%', height: dense ? 120 : 160 }}>
        <HostelScene scene={hostel.scene} hue={hostel.hue} style={{ borderRadius: 0, position: 'absolute', inset: 0 }} />
        {/* heart */}
        <span role="button" tabIndex={0}
          onClick={(e) => { e.stopPropagation(); setLiked(l => !l); }}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.stopPropagation(); setLiked(l => !l); } }}
          style={{
            position: 'absolute', top: 10, right: 10,
            width: 32, height: 32, borderRadius: 999, border: 'none',
            background: 'rgba(255,255,255,0.92)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: liked ? 'var(--coral)' : 'var(--ink)',
            cursor: 'pointer', transition: 'transform 0.12s, color 0.18s',
          }}>
          <Icon name={liked ? 'heartFill' : 'heart'} size={16}
                style={liked ? { animation: 'pop 0.4s cubic-bezier(0.4, 1.6, 0.4, 1)' } : {}} />
        </span>
        {/* monthly ribbon */}
        {priceMode === 'monthly' && hostel.stayTypes.includes('monthly') && (
          <div style={{
            position: 'absolute', top: 10, left: 10,
            padding: '4px 9px', borderRadius: 6,
            background: 'var(--lemon)', color: 'var(--ink)',
            fontSize: 10.5, fontWeight: 700, letterSpacing: '-0.005em',
            display: 'inline-flex', alignItems: 'center', gap: 4,
          }}>
            <Icon name="calendar" size={11} />
            Monthly · {Math.round((1 - hostel.monthly / (hostel.price * 30)) * 100)}% off
          </div>
        )}
        {/* badges over photo */}
        <div style={{ position: 'absolute', bottom: 10, left: 10, display: 'flex', gap: 5 }}>
          {hostel.badges.includes('verified') && <Badge kind="verified" />}
          {hostel.badges.includes('female') && <Badge kind="female" />}
        </div>
      </div>
      <div style={{ padding: '12px 14px 14px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 16, letterSpacing: '-0.01em', lineHeight: 1.15 }}>
              {hostel.name}
            </div>
            <div style={{ color: 'var(--text-2)', fontSize: 12.5, marginTop: 3, display: 'flex', alignItems: 'center', gap: 4 }}>
              <Icon name="pin" size={12} /> {hostel.area}
            </div>
          </div>
          <Stars rating={hostel.rating} />
        </div>
        <div style={{ marginTop: 8 }}>
          <AudiencePills aud={hostel.audience} />
        </div>
        <div style={{
          marginTop: 10, display: 'flex',
          alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ color: 'var(--text-3)', fontSize: 11.5 }}>
            <span className="mono">{hostel.reviews}</span> reviews · {hostel.distance}
          </div>
          <div style={{ textAlign: 'right' }}>
            <PriceDisplay hostel={hostel} mode={priceMode} size="md" />
          </div>
        </div>
      </div>
    </button>
  );
}

Object.assign(window, { Logo, LogoMark, BottomNav, ScreenHeader, Badge, Stars, HostelCard });
