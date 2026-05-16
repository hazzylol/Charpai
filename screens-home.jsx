// home.jsx — Explore screen with multiple hero styles

function HomeScreen({ heroStyle, priceMode, setPriceMode, audience, onSearch, onCity, onHostel, onMap, onMenu, onHost }) {
  // filter hostels by audience if any selected
  const filteredHostels = React.useMemo(() => {
    if (!audience || audience.length === 0) return HOSTELS;
    return HOSTELS.filter(h => h.audience.some(a => audience.includes(a)));
  }, [audience]);

  return (
    <div className="app-scroll">
      <div className="top-pad" />
      {/* Top brand row */}
      <div style={{ padding: '8px 16px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
        <button onClick={onMenu} style={{
          width: 38, height: 38, borderRadius: 999, border: '1px solid var(--border)',
          background: 'var(--surface)', color: 'var(--text)',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="menu" size={18} />
        </button>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 9 }}>
          <LogoMark size={32} />
          <div>
            <Logo size={17} />
            <div className="meta" style={{ fontSize: 9.5, marginTop: 1 }}>HOSTELS · PAKISTAN</div>
          </div>
        </div>
        <button style={{
          width: 38, height: 38, borderRadius: 999, border: '1px solid var(--border)',
          background: 'var(--surface)', color: 'var(--text)',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative',
        }}>
          <Icon name="bell" size={18} />
          <span style={{
            position: 'absolute', top: 7, right: 8, width: 8, height: 8, borderRadius: 999,
            background: 'var(--coral)', border: '2px solid var(--surface)',
          }} />
        </button>
      </div>

      {heroStyle === 'image' && <HeroImage onSearch={onSearch} priceMode={priceMode} setPriceMode={setPriceMode} />}
      {heroStyle === 'search' && <HeroSearch onSearch={onSearch} priceMode={priceMode} setPriceMode={setPriceMode} />}
      {heroStyle === 'map' && <HeroMap onMap={onMap} onSearch={onSearch} priceMode={priceMode} setPriceMode={setPriceMode} />}

      {/* Audience strip — only visible when filtering */}
      {audience && audience.length > 0 && audience.length < 3 && (
        <div style={{ padding: '14px 20px 0', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="meta" style={{ fontSize: 10 }}>SHOWING FOR</span>
          {audience.map(a => (
            <span key={a} className="aud-chip" style={{
              background: 'var(--coral)', color: 'white',
            }}>
              <Icon name={AUDIENCE_ICONS[a]} size={10} /> {AUDIENCE_LABELS[a]}
            </span>
          ))}
        </div>
      )}

      {/* Cities row */}
      <div style={{ padding: '24px 0 0' }}>
        <SectionHead title="where to" tag={`04 cities · ${filteredHostels.length} hostels`} />
        <div style={{ display: 'flex', gap: 12, overflowX: 'auto', padding: '12px 20px 4px', scrollbarWidth: 'none' }}>
          {CITIES.map(c => (
            <button key={c.id} onClick={() => onCity(c.id)} className="card-tap" style={{
              flexShrink: 0, width: 138, height: 168,
              border: 'none', padding: 0, borderRadius: 16, overflow: 'hidden',
              position: 'relative', textAlign: 'left', color: 'white',
              background: 'transparent',
            }}>
              <HostelScene scene={c.scene} hue={c.hue} style={{ position: 'absolute', inset: 0, borderRadius: 0 }} />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.62), transparent 55%)',
              }} />
              <div style={{ position: 'absolute', bottom: 10, left: 12, right: 12 }}>
                <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 18, letterSpacing: '-0.01em' }}>
                  {c.name}
                </div>
                <div style={{ fontSize: 11, opacity: 0.88, marginTop: 1 }}>
                  <span className="mono">{c.count}</span> hostels · {c.tag}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Audience explorer band */}
      <div style={{ padding: '24px 16px 0' }}>
        <SectionHead title="who's staying" inline />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginTop: 12 }}>
          <AudienceCard icon="book" label="Students" sub="Monthly · mess included" tint="rgba(255, 77, 77, 0.10)" iconColor="var(--coral)" />
          <AudienceCard icon="briefcase" label="Working" sub="Wi-Fi · co-working" tint="rgba(27, 31, 78, 0.10)" iconColor="var(--indigo)" />
          <AudienceCard icon="compass" label="Travelers" sub="Short stays" tint="rgba(58, 196, 160, 0.14)" iconColor="var(--mint-deep)" />
        </div>
      </div>

      {/* Trust band */}
      <div style={{ margin: '24px 16px 0', borderRadius: 18, background: 'var(--surface)', border: '1px solid var(--border)', padding: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12,
          background: 'rgba(58,196,160,0.16)', color: 'var(--mint-deep)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="shield" size={22} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 14.5, letterSpacing: '-0.01em' }}>
            Every charpai is verified
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-2)', marginTop: 1 }}>
            In-person inspection · ID-checked owners · safe-for-solo rating
          </div>
        </div>
        <Icon name="chevR" size={18} color="var(--text-3)" />
      </div>

      {/* Top picks */}
      <div style={{ padding: '28px 0 0' }}>
        <SectionHead title={priceMode === 'monthly' ? 'top monthly stays' : 'top picks this week'}
                     tag={`04 / ${filteredHostels.length}`} />
        <div style={{ padding: '12px 16px 0', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {filteredHostels.slice(0, 4).map(h => (
            <HostelCard key={h.id} hostel={h} onClick={onHostel} priceMode={priceMode} />
          ))}
        </div>
      </div>

      {/* Become a host CTA */}
      <div style={{ padding: '32px 16px 0' }}>
        <button onClick={onHost} className="card-tap" style={{
          width: '100%', textAlign: 'left', padding: '20px 18px',
          borderRadius: 20, position: 'relative', overflow: 'hidden',
          background: 'linear-gradient(135deg, var(--ink) 0%, var(--indigo) 100%)',
          color: 'var(--cream)', border: 'none',
          display: 'flex', alignItems: 'center', gap: 14,
        }}>
          <div style={{ flex: 1 }}>
            <div className="meta" style={{ color: 'var(--lemon)', fontSize: 10 }}>FOR HOSTEL OWNERS</div>
            <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 20, margin: '6px 0 4px', letterSpacing: '-0.015em', lineHeight: 1.05 }}>
              Run a hostel? <br/>List it in 5 minutes.
            </div>
            <div style={{ fontSize: 12, color: 'rgba(245,242,236,0.75)', marginTop: 4 }}>
              0% setup · payouts via JazzCash
            </div>
          </div>
          <div style={{
            width: 44, height: 44, borderRadius: 14, flexShrink: 0,
            background: 'var(--coral)', color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon name="arrowR" size={18} />
          </div>
          {/* decorative */}
          <div style={{ position: 'absolute', top: -16, right: -16, width: 64, height: 64, borderRadius: 999, background: 'var(--coral)', opacity: 0.25 }} />
          <div style={{ position: 'absolute', bottom: -22, right: 50, width: 42, height: 42, borderRadius: 999, background: 'var(--lemon)', opacity: 0.18 }} />
        </button>
      </div>

      {/* Why charpai */}
      <div style={{ padding: '28px 16px 24px' }}>
        <SectionHead title="why charpai" inline />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 12 }}>
          <FeatureCell icon="lock" title="Bed-level booking" body="Pick your exact bunk before you arrive." />
          <FeatureCell icon="calendar" title="Nightly or monthly" body="Stay 1 night or 12 months — same app." />
          <FeatureCell icon="wallet" title="JazzCash · Easypaisa" body="Local payments. Or pay cash at check-in." />
          <FeatureCell icon="shield" title="Safe for solo stays" body="Verified hostels with female-only floors." />
        </div>
      </div>

      {/* Filler */}
      <div style={{ padding: '0 16px 32px', textAlign: 'center', color: 'var(--text-3)', fontSize: 11 }}>
        <Logo size={11} withDot={false} />
        <span> · made for the road & the long haul · </span>
        <span className="mono">v0.2.0</span>
      </div>
    </div>
  );
}

function SectionHead({ title, tag, inline }) {
  return (
    <div style={{
      padding: inline ? '0' : '0 20px',
      display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
    }}>
      <h2 className="h-2" style={{ margin: 0, fontWeight: 600 }}>{title}</h2>
      {tag && <span className="meta" style={{ fontSize: 10 }}>{tag}</span>}
    </div>
  );
}

function FeatureCell({ icon, title, body }) {
  return (
    <div style={{
      background: 'var(--surface)', border: '1px solid var(--border)',
      borderRadius: 14, padding: 14,
    }}>
      <div style={{
        width: 32, height: 32, borderRadius: 9,
        background: 'var(--coral-soft)', color: 'var(--coral)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8,
      }}>
        <Icon name={icon} size={16} />
      </div>
      <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 13, letterSpacing: '-0.005em' }}>{title}</div>
      <div style={{ fontSize: 11.5, color: 'var(--text-2)', lineHeight: 1.4, marginTop: 3 }}>{body}</div>
    </div>
  );
}

function AudienceCard({ icon, label, sub, tint, iconColor }) {
  return (
    <div className="card-tap" style={{
      padding: '14px 12px', borderRadius: 14, background: 'var(--surface)', border: '1px solid var(--border)',
      cursor: 'pointer',
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 10, background: tint, color: iconColor,
        display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8,
      }}>
        <Icon name={icon} size={18} />
      </div>
      <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 13.5 }}>{label}</div>
      <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2, lineHeight: 1.3 }}>{sub}</div>
    </div>
  );
}

// ── Hero variants ───────────────────────────────────────────────

function HeroImage({ onSearch, priceMode, setPriceMode }) {
  return (
    <div style={{ padding: '18px 16px 0' }}>
      <div style={{
        height: 340, borderRadius: 22, overflow: 'hidden',
        position: 'relative', color: 'white',
      }}>
        <HostelScene scene="margalla" hue={148} style={{ position: 'absolute', inset: 0, borderRadius: 0 }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.7) 100%)',
        }} />
        <div style={{ position: 'absolute', top: 18, left: 18, right: 18 }}>
          <span className="meta" style={{ color: 'rgba(255,255,255,0.85)' }}>TRAVELERS · STUDENTS · WORKING PROS</span>
        </div>
        <div style={{ position: 'absolute', bottom: 110, left: 18, right: 18 }}>
          <h1 className="h-display" style={{
            margin: 0, fontSize: 42, fontWeight: 600, lineHeight: 0.96,
            textWrap: 'pretty',
          }}>
            Find your<br/>
            <span style={{ color: 'var(--lemon)' }}>charpai</span> across pakistan.
          </h1>
          <p style={{ margin: '12px 0 0', fontSize: 13.5, color: 'rgba(255,255,255,0.85)', maxWidth: '90%' }}>
            For a night. For a semester. For a job posting in a new city.
          </p>
        </div>
        <button onClick={onSearch} className="card-tap" style={{
          position: 'absolute', bottom: 18, left: 18, right: 18,
          height: 54, borderRadius: 16, border: 'none',
          background: 'white', color: 'var(--ink)',
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '0 16px', fontWeight: 600, fontSize: 14.5,
        }}>
          <Icon name="search" size={20} color="var(--coral)" />
          <span>Search Lahore, Karachi, Islamabad…</span>
          <span style={{ flex: 1 }} />
          <span style={{
            width: 34, height: 34, borderRadius: 12, background: 'var(--coral)', color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon name="arrowR" size={15} />
          </span>
        </button>
      </div>

      {/* Price toggle below hero */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 14 }}>
        <PriceToggle mode={priceMode} onChange={setPriceMode} />
      </div>
    </div>
  );
}

function HeroSearch({ onSearch, priceMode, setPriceMode }) {
  return (
    <div style={{ padding: '16px 16px 0' }}>
      <h1 className="h-display" style={{
        margin: '8px 4px 8px', fontSize: 34, fontWeight: 600, lineHeight: 0.98,
        textWrap: 'balance',
      }}>
        find your<br/>
        <span style={{ color: 'var(--coral)' }}>charpai</span> across pakistan.
      </h1>
      <p style={{ margin: '0 4px 16px', fontSize: 13, color: 'var(--text-2)' }}>
        For travelers, students & working professionals.
      </p>

      {/* Stay type toggle */}
      <div style={{ marginBottom: 12, display: 'flex', justifyContent: 'center' }}>
        <PriceToggle mode={priceMode} onChange={setPriceMode} />
      </div>

      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 22, padding: 14, display: 'flex', flexDirection: 'column', gap: 8,
      }}>
        <SearchRow icon="pin" label="WHERE" value="Anywhere · Pakistan" onClick={onSearch} />
        <div className="hairline" />
        {priceMode === 'monthly' ? (
          <SearchRow icon="calendar" label="MOVE IN" value="From 1 Jun · 1 month" onClick={onSearch} />
        ) : (
          <div style={{ display: 'flex', gap: 8 }}>
            <SearchRow icon="calendar" label="CHECK IN" value="Sat 16 May" onClick={onSearch} compact />
            <SearchRow icon="calendar" label="CHECK OUT" value="Tue 19 May" onClick={onSearch} compact />
          </div>
        )}
        <div className="hairline" />
        <SearchRow icon="users" label="WHO" value="1 person · 1 bed" onClick={onSearch} />
        <button onClick={onSearch} className="btn btn-primary btn-block" style={{ marginTop: 6 }}>
          <Icon name="search" size={18} />
          Search 71 hostels
        </button>
      </div>
    </div>
  );
}

function HeroMap({ onMap, onSearch, priceMode, setPriceMode }) {
  return (
    <div style={{ padding: '16px 16px 0' }}>
      <h1 className="h-display" style={{
        margin: '8px 4px 6px', fontSize: 30, fontWeight: 600, lineHeight: 0.98,
      }}>
        beds for every stay.<br/>
        mapped <span style={{ color: 'var(--coral)' }}>nationwide.</span>
      </h1>
      <p style={{ margin: '0 4px 14px', fontSize: 13, color: 'var(--text-2)' }}>
        From one night to one year. 71 verified hostels.
      </p>

      <button onClick={onMap} className="card-tap" style={{
        width: '100%', height: 230, borderRadius: 20, overflow: 'hidden',
        border: '1px solid var(--border)', position: 'relative', padding: 0,
        background: 'transparent',
      }}>
        <MapBackground compact />
        <div style={{
          position: 'absolute', bottom: 12, left: 12, right: 12,
          background: 'rgba(255,255,255,0.94)', borderRadius: 14,
          padding: '12px 14px', color: 'var(--ink)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <Icon name="map" size={18} color="var(--coral)" />
          <div style={{ flex: 1, textAlign: 'left' }}>
            <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 14 }}>Open the map</div>
            <div style={{ fontSize: 11.5, color: 'var(--text-2)' }}>71 hostels in 4 cities</div>
          </div>
          <Icon name="arrowR" size={16} />
        </div>
      </button>
      <div style={{ display: 'flex', gap: 10, marginTop: 12, alignItems: 'center' }}>
        <button onClick={onSearch} className="input" style={{
          flex: 1, display: 'flex', alignItems: 'center', gap: 10, textAlign: 'left', cursor: 'pointer',
        }}>
          <Icon name="search" size={18} color="var(--coral)" />
          <span style={{ color: 'var(--text-2)' }}>Search city or hostel</span>
        </button>
        <PriceToggle mode={priceMode} onChange={setPriceMode} />
      </div>
    </div>
  );
}

function SearchRow({ icon, label, value, onClick, compact }) {
  return (
    <button onClick={onClick} style={{
      flex: compact ? 1 : 'initial',
      width: compact ? 'auto' : '100%',
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '8px 4px', background: 'none', border: 'none',
      color: 'inherit', textAlign: 'left', minWidth: 0,
    }}>
      <Icon name={icon} size={18} color="var(--coral)" />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontFamily: 'JetBrains Mono', fontSize: 9.5, letterSpacing: '0.06em',
          color: 'var(--text-3)', textTransform: 'uppercase', marginBottom: 1,
        }}>{label}</div>
        <div style={{ fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {value}
        </div>
      </div>
    </button>
  );
}

// Tiny stylized map of Pakistan with pins
function MapBackground({ compact = false, pins = HOSTELS, activeId, onPin }) {
  return (
    <div className="map-wrap">
      {/* Pakistan outline — stylized */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        {/* coast bottom */}
        <path d="M10,85 Q20,82 35,86 Q50,78 60,82 Q70,80 78,78 L78,90 L10,90 Z"
              fill="rgba(58,196,160,0.18)" />
        {/* country mass approx outline */}
        <path d="M62,8 L74,14 L82,28 L78,40 L82,50 L70,60 L62,78 L50,82 Q40,78 30,80 Q18,72 14,60 Q10,48 14,38 Q8,28 14,18 Q22,8 38,10 Q50,6 62,8 Z"
              fill="rgba(255,255,255,0.55)" stroke="rgba(14,17,41,0.22)" strokeWidth="0.4" />
        {/* rivers */}
        <path d="M40,16 Q42,32 38,48 Q34,62 30,82" stroke="rgba(58,196,160,0.5)" strokeWidth="0.6" fill="none" />
        {/* mountain hatching N */}
        <g stroke="rgba(14,17,41,0.3)" strokeWidth="0.5" fill="none">
          <path d="M30,14 l3,-3 l3,3" /><path d="M40,12 l3,-3 l3,3" /><path d="M50,14 l3,-3 l3,3" /><path d="M60,16 l3,-3 l3,3" />
        </g>
      </svg>
      {/* pins */}
      {pins.map(p => (
        <button key={p.id} onClick={() => onPin && onPin(p)} style={{
          position: 'absolute', left: `${p.coord.x}%`, top: `${p.coord.y}%`,
          transform: 'translate(-50%, -100%)',
          background: 'transparent', border: 'none', padding: 0, color: activeId === p.id ? 'var(--lemon)' : 'var(--coral)',
        }}>
          <Icon name="pinFilled" size={compact ? 22 : 30} />
        </button>
      ))}
      {/* city labels */}
      {!compact && CITIES.map(c => {
        const h = HOSTELS.find(x => x.city === c.id);
        if (!h) return null;
        return (
          <div key={c.id} style={{
            position: 'absolute', left: `${h.coord.x}%`, top: `${h.coord.y - 8}%`,
            transform: 'translate(-50%, -100%)',
            fontFamily: 'JetBrains Mono', fontSize: 9.5, fontWeight: 600,
            color: 'var(--ink-2)', letterSpacing: '0.06em', textTransform: 'uppercase',
            pointerEvents: 'none', whiteSpace: 'nowrap',
          }}>{c.name}</div>
        );
      })}
    </div>
  );
}

Object.assign(window, { HomeScreen, MapBackground });
