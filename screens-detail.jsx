// screens-detail.jsx — Hostel detail + Bed selection

function DetailScreen({ hostel, onBack, onBook, priceMode, setPriceMode }) {
  const [tab, setTab] = React.useState('overview');
  const [selRoom, setSelRoom] = React.useState(hostel.rooms[0].id);

  return (
    <div className="screen">
      <div className="app-scroll" style={{ paddingBottom: 0 }}>
        {/* Hero photo */}
        <div style={{ position: 'relative', height: 360 }}>
          <HostelScene scene={hostel.scene} hue={hostel.hue} style={{ position: 'absolute', inset: 0, borderRadius: 0 }} />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, transparent 30%, transparent 70%, rgba(0,0,0,0.55) 100%)',
          }} />

          {/* top floating controls */}
          <div style={{
            position: 'absolute', top: 54, left: 16, right: 16,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <button onClick={onBack} style={{
              width: 40, height: 40, borderRadius: 999, border: 'none',
              background: 'rgba(255,255,255,0.94)', color: 'var(--ink)',
              boxShadow: '0 2px 10px rgba(0,0,0,0.18)',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon name="chevL" size={18} />
            </button>
            <div style={{ display: 'flex', gap: 8 }}>
              <button style={{
                width: 40, height: 40, borderRadius: 999, border: 'none',
                background: 'rgba(255,255,255,0.94)', color: 'var(--ink)',
                boxShadow: '0 2px 10px rgba(0,0,0,0.18)',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon name="share" size={16} />
              </button>
              <button style={{
                width: 40, height: 40, borderRadius: 999, border: 'none',
                background: 'rgba(255,255,255,0.94)', color: 'var(--ink)',
                boxShadow: '0 2px 10px rgba(0,0,0,0.18)',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon name="heart" size={16} />
              </button>
            </div>
          </div>

          {/* badges */}
          <div style={{
            position: 'absolute', bottom: 18, left: 16, right: 16,
            display: 'flex', gap: 6, flexWrap: 'wrap',
          }}>
            {hostel.badges.includes('verified') && <Badge kind="verified" />}
            {hostel.badges.includes('female') && <Badge kind="female" />}
            {hostel.badges.includes('cash') && <Badge kind="cash" />}
          </div>

          {/* photo count */}
          <div style={{
            position: 'absolute', bottom: 18, right: 16,
            height: 26, padding: '0 10px', borderRadius: 999,
            background: 'rgba(14,17,41,0.7)', color: 'white',
            display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11.5,
            fontFamily: 'JetBrains Mono', fontWeight: 600,
          }}>
            <Icon name="layers" size={12} /> 01 / 24
          </div>
        </div>

        {/* Title block */}
        <div style={{ padding: '20px 20px 0' }}>
          <div className="meta" style={{ fontSize: 10 }}>{hostel.area.toUpperCase()}</div>
          <h1 className="h-display" style={{ fontSize: 28, margin: '6px 0 8px', letterSpacing: '-0.02em' }}>
            {hostel.name}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-2)', fontSize: 13 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, color: 'var(--text)' }}>
              <Icon name="star" size={14} color="var(--coral)" />
              <b>{hostel.rating}</b>
            </span>
            <span>·</span>
            <span>{hostel.reviews} reviews</span>
            <span>·</span>
            <span>{hostel.distance}</span>
          </div>
          <div style={{ marginTop: 10 }}>
            <AudiencePills aud={hostel.audience} />
          </div>
          <p style={{ marginTop: 14, fontSize: 14.5, lineHeight: 1.55, color: 'var(--text)', textWrap: 'pretty' }}>
            {hostel.blurb}
          </p>

          {/* Price toggle inline */}
          <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-start' }}>
            <PriceToggle mode={priceMode} onChange={setPriceMode} />
          </div>
        </div>

        {/* Tab strip */}
        <div style={{
          display: 'flex', gap: 4, margin: '20px 16px 0',
          borderBottom: '1px solid var(--border)',
        }}>
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'rooms', label: 'Rooms · ' + hostel.rooms.length },
            { id: 'reviews', label: 'Reviews · ' + hostel.reviews },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: '12px 4px', background: 'none', border: 'none',
              borderBottom: '2px solid ' + (tab === t.id ? 'var(--coral)' : 'transparent'),
              color: tab === t.id ? 'var(--text)' : 'var(--text-2)',
              fontWeight: 600, fontSize: 13.5, marginRight: 14,
              marginBottom: -1,
            }}>{t.label}</button>
          ))}
        </div>

        {tab === 'overview' && <OverviewTab hostel={hostel} />}
        {tab === 'rooms' && <RoomsTab hostel={hostel} selRoom={selRoom} setSelRoom={setSelRoom} priceMode={priceMode} />}
        {tab === 'reviews' && <ReviewsTab hostel={hostel} />}

        {/* spacer for sticky CTA */}
        <div style={{ height: 100 }} />
      </div>

      {/* Sticky bottom CTA */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '12px 16px 24px',
        background: 'var(--bg)', borderTop: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em' }}>
            ₨{(priceMode === 'monthly' ? hostel.monthly : hostel.price).toLocaleString()}
            <span style={{ fontSize: 12, color: 'var(--text-3)', fontWeight: 500, marginLeft: 3 }}>
              /{priceMode === 'monthly' ? 'month' : 'night'}
            </span>
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--text-2)', marginTop: 1 }}>
            {priceMode === 'monthly'
              ? '1 month · ₨' + hostel.monthly.toLocaleString() + ' total'
              : '16–19 May · 3 nights · ₨' + (hostel.price * 3).toLocaleString() + ' total'}
          </div>
        </div>
        <button onClick={() => onBook(hostel, hostel.rooms.find(r => r.id === selRoom) || hostel.rooms[0])}
                className="btn btn-primary" style={{ flexShrink: 0, padding: '0 22px' }}>
          Choose bed
          <Icon name="arrowR" size={16} />
        </button>
      </div>
    </div>
  );
}

function OverviewTab({ hostel }) {
  return (
    <div style={{ padding: '20px 20px 0' }}>
      <div className="meta" style={{ fontSize: 10, marginBottom: 10 }}>WHAT'S HERE</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {hostel.amenities.map((a, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 9,
            padding: '10px 12px',
            border: '1px solid var(--border)', borderRadius: 12,
            background: 'var(--surface)',
            fontSize: 12.5, fontWeight: 500,
          }}>
            <Icon name={AMENITY_ICONS[a] || 'check'} size={16} color="var(--coral)" />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{a}</span>
          </div>
        ))}
      </div>

      {/* Location preview */}
      <div className="meta" style={{ fontSize: 10, marginTop: 24, marginBottom: 8 }}>LOCATION</div>
      <div style={{ position: 'relative', height: 160, borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border)' }}>
        <MapBackground compact pins={[hostel]} />
      </div>
      <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-2)', fontSize: 13 }}>
        <Icon name="pin" size={14} color="var(--coral)" />
        <span>{hostel.area} · {hostel.distance}</span>
      </div>

      {/* Host */}
      <div className="meta" style={{ fontSize: 10, marginTop: 24, marginBottom: 8 }}>HOSTED BY</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, border: '1px solid var(--border)', borderRadius: 14, background: 'var(--surface)' }}>
        <div style={{
          width: 48, height: 48, borderRadius: 999,
          background: 'var(--coral-soft)', color: 'var(--coral)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 20,
        }}>UK</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 14.5 }}>Usman Khan</div>
          <div style={{ fontSize: 11.5, color: 'var(--text-2)' }}>Superhost · responds in <span className="mono">~12m</span></div>
        </div>
        <button className="btn btn-sm btn-ghost">Message</button>
      </div>
    </div>
  );
}

function RoomsTab({ hostel, selRoom, setSelRoom, priceMode }) {
  return (
    <div style={{ padding: '16px 16px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
      {hostel.rooms.map(r => (
        <button key={r.id} onClick={() => setSelRoom(r.id)} style={{
          textAlign: 'left', padding: 16, borderRadius: 14,
          border: '1.5px solid ' + (selRoom === r.id ? 'var(--coral)' : 'var(--border)'),
          background: selRoom === r.id ? 'var(--coral-soft)' : 'var(--surface)',
          color: 'inherit',
          display: 'flex', gap: 12, alignItems: 'flex-start',
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: 8, marginTop: 2,
            border: '2px solid ' + (selRoom === r.id ? 'var(--coral)' : 'var(--border-2)'),
            background: selRoom === r.id ? 'var(--coral)' : 'transparent',
            color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            transition: 'background 0.18s, border-color 0.18s',
          }}>
            {selRoom === r.id && <Icon name="check" size={14} />}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 15 }}>{r.type}</div>
            <div style={{ fontSize: 12, color: 'var(--text-2)', marginTop: 2 }}>
              <span className="mono">{r.available}</span> of {r.beds} beds available
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 18 }}>
              ₨{(priceMode === 'monthly' ? r.monthly : r.price).toLocaleString()}
            </div>
            <div style={{ fontSize: 10.5, color: 'var(--text-3)' }}>
              per bed/{priceMode === 'monthly' ? 'month' : 'night'}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

function ReviewsTab({ hostel }) {
  return (
    <div style={{ padding: '20px 20px 0' }}>
      {/* Rating summary */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 14,
        padding: 16, border: '1px solid var(--border)', borderRadius: 14,
        background: 'var(--surface)',
      }}>
        <div>
          <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 38, letterSpacing: '-0.03em', lineHeight: 1 }}>
            {hostel.rating}
          </div>
          <div style={{ display: 'flex', gap: 1, marginTop: 4 }}>
            {[1,2,3,4,5].map(n => <Icon key={n} name="star" size={12} color={n <= Math.round(hostel.rating) ? 'var(--coral)' : 'var(--border-2)'} />)}
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4, fontSize: 11 }}>
          {[
            ['Cleanliness', 4.9],
            ['Location', 4.9],
            ['Wi-Fi', 4.7],
            ['Value', 4.8],
          ].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 70, color: 'var(--text-2)' }}>{k}</span>
              <span style={{ flex: 1, height: 4, background: 'var(--border)', borderRadius: 999, overflow: 'hidden' }}>
                <span style={{ display: 'block', width: `${(v / 5) * 100}%`, height: '100%', background: 'var(--coral)' }} />
              </span>
              <span className="mono" style={{ width: 22, textAlign: 'right' }}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {REVIEWS.map(r => (
          <div key={r.id} style={{ padding: '0 0 14px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 999,
                background: 'var(--surface-2)', color: 'var(--text)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 13,
              }}>{r.name[0]}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{r.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-3)' }}>{r.when}</div>
              </div>
              <div style={{ display: 'flex', gap: 1 }}>
                {[1,2,3,4,5].map(n => <Icon key={n} name="star" size={11} color={n <= r.rating ? 'var(--coral)' : 'var(--border-2)'} />)}
              </div>
            </div>
            <p style={{ margin: '8px 0 0', fontSize: 13, lineHeight: 1.5, color: 'var(--text)' }}>{r.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────── Bed selection ───────────────
function BedSelectScreen({ hostel, room, onBack, onContinue, priceMode }) {
  const total = room.beds;
  // pretend some beds are taken — derive from room availability
  const takenSet = React.useMemo(() => {
    const s = new Set();
    const taken = total - room.available;
    for (let i = 0; i < taken; i++) s.add(i + 1);
    return s;
  }, [total, room.available]);

  const [picked, setPicked] = React.useState(() => {
    for (let i = 1; i <= total; i++) if (!takenSet.has(i)) return [i];
    return [];
  });

  const toggle = (n) => {
    if (takenSet.has(n)) return;
    setPicked(p => p.includes(n) ? p.filter(x => x !== n) : [...p, n]);
  };

  // Layout the dorm as bunk pairs (lower/upper)
  const pairs = Math.ceil(total / 2);
  const unitPrice = priceMode === 'monthly' ? room.monthly : room.price;
  const duration = priceMode === 'monthly' ? 1 : 3;
  const totalPrice = picked.length * unitPrice * duration;

  return (
    <div className="screen">
      <ScreenHeader title="Pick your bed" onBack={onBack} />
      <div className="app-scroll">
        <div style={{ padding: '0 20px 0' }}>
          <div className="meta" style={{ fontSize: 10 }}>{hostel.name.toUpperCase()}</div>
          <h2 className="h-2" style={{ margin: '4px 0 4px' }}>{room.type}</h2>
          <p style={{ fontSize: 13, color: 'var(--text-2)', margin: '0 0 12px' }}>
            Tap a bunk to claim it. Lower bunks are odd numbers, upper bunks even.
          </p>

          {priceMode === 'monthly' && (
            <div style={{
              padding: '10px 14px', borderRadius: 12,
              background: 'rgba(255,210,63,0.18)', color: '#8a6700',
              fontSize: 12, fontWeight: 600,
              display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16,
            }}>
              <Icon name="calendar" size={14} />
              Monthly stay — your bed is reserved for the full month.
            </div>
          )}

          {/* Floor plan */}
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 18, padding: 18,
          }}>
            {/* Door */}
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: 6, marginBottom: 14,
              borderBottom: '2px dashed var(--border-2)', color: 'var(--text-3)', fontSize: 11,
              fontFamily: 'JetBrains Mono', letterSpacing: '0.06em', textTransform: 'uppercase',
            }}>
              <Icon name="arrowUL" size={12} style={{ marginRight: 4 }} /> door & windows
            </div>

            {/* Bunk grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(' + Math.min(pairs, 3) + ', 1fr)', gap: 10 }}>
              {Array.from({ length: pairs }, (_, i) => i).map(p => {
                const upper = p * 2 + 2;
                const lower = p * 2 + 1;
                return (
                  <div key={p} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {upper <= total ? (
                      <BunkCell n={upper} taken={takenSet.has(upper)} selected={picked.includes(upper)} onClick={() => toggle(upper)} pos="upper" />
                    ) : <div />}
                    {lower <= total ? (
                      <BunkCell n={lower} taken={takenSet.has(lower)} selected={picked.includes(lower)} onClick={() => toggle(lower)} pos="lower" />
                    ) : <div />}
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div style={{ display: 'flex', gap: 14, marginTop: 16, fontSize: 11, color: 'var(--text-2)' }}>
              <LegendDot color="var(--surface)" border="1.5px solid var(--border-2)"> Available</LegendDot>
              <LegendDot color="var(--coral-soft)" border="1.5px solid var(--coral)"> Selected</LegendDot>
              <LegendDot color="var(--surface-2)" border="1.5px solid var(--border-2)" muted> Taken</LegendDot>
            </div>
          </div>

          {/* Add-ons */}
          <div className="meta" style={{ fontSize: 10, margin: '24px 0 8px' }}>OPTIONAL ADD-ONS</div>
          <Addon icon="shower" title="Fresh linen pack" price={200} />
          <Addon icon="coffee" title="Breakfast (3 days)" price={750} />
          <Addon icon="walk" title="Walled City walking tour" price={500} />
        </div>

        <div style={{ height: 110 }} />
      </div>

      {/* Sticky CTA */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '14px 16px 24px',
        background: 'var(--bg)', borderTop: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11.5, color: 'var(--text-2)' }}>
            <span className="mono">{picked.length}</span> bed{picked.length !== 1 ? 's' : ''} · {priceMode === 'monthly' ? '1 month' : '3 nights'}
          </div>
          <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
            ₨{totalPrice.toLocaleString()}
          </div>
        </div>
        <button onClick={() => onContinue(hostel, room, picked)} disabled={!picked.length}
                className="btn btn-primary" style={{
          flexShrink: 0, padding: '0 20px',
          opacity: picked.length ? 1 : 0.4,
        }}>
          Continue <Icon name="arrowR" size={16} />
        </button>
      </div>
    </div>
  );
}

function BunkCell({ n, taken, selected, onClick, pos }) {
  const state = taken ? 'taken' : selected ? 'selected' : 'free';
  return (
    <button className="bunk" data-state={state} onClick={onClick} disabled={taken}>
      <Icon name="lock" size={12} style={{ opacity: 0.5 }} />
      <span className="bunk-num">B{String(n).padStart(2, '0')}</span>
      <span style={{ fontSize: 9, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{pos}</span>
    </button>
  );
}

function LegendDot({ children, color, border, muted }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, opacity: muted ? 0.6 : 1 }}>
      <span style={{ width: 14, height: 14, borderRadius: 4, background: color, border }} />
      {children}
    </span>
  );
}

function Addon({ icon, title, price }) {
  const [on, setOn] = React.useState(false);
  return (
    <button onClick={() => setOn(o => !o)} style={{
      width: '100%', padding: 12, borderRadius: 12,
      border: '1.5px solid ' + (on ? 'var(--coral)' : 'var(--border)'),
      background: on ? 'var(--coral-soft)' : 'var(--surface)',
      color: 'inherit', textAlign: 'left',
      display: 'flex', alignItems: 'center', gap: 12,
      marginBottom: 8,
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 9,
        background: on ? 'var(--coral)' : 'var(--surface-2)', color: on ? 'white' : 'var(--text)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon name={icon} size={16} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600, fontSize: 13.5 }}>{title}</div>
        <div style={{ fontSize: 11, color: 'var(--text-3)' }}>One-time add-on</div>
      </div>
      <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 14 }}>+₨{price}</div>
    </button>
  );
}

Object.assign(window, { DetailScreen, BedSelectScreen });
