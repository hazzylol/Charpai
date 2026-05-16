// screens-checkout.jsx — Checkout flow + Confirmation + auxiliary screens

function CheckoutScreen({ hostel, room, beds, onBack, onConfirm, priceMode }) {
  const [pay, setPay] = React.useState('jazzcash');
  const [name, setName] = React.useState('Ahsan Tariq');
  const [phone, setPhone] = React.useState('+92 332 4810933');
  const isMonthly = priceMode === 'monthly';
  const duration = isMonthly ? 1 : 3;
  const unitPrice = isMonthly ? room.monthly : room.price;
  const sub = beds.length * unitPrice * duration;
  const fee = Math.round(sub * (isMonthly ? 0.03 : 0.05));
  const total = sub + fee;

  return (
    <div className="screen">
      <ScreenHeader title="Confirm & pay" onBack={onBack} />
      <div className="app-scroll">
        <div style={{ padding: '0 16px' }}>
          {/* Trip summary */}
          <div style={{
            display: 'flex', gap: 12, padding: 12, borderRadius: 16,
            background: 'var(--surface)', border: '1px solid var(--border)',
          }}>
            <div style={{ width: 78, height: 78, flexShrink: 0 }}>
              <HostelScene scene={hostel.scene} hue={hostel.hue} style={{ position: 'relative', height: 78, borderRadius: 12 }} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 15 }}>{hostel.name}</div>
              <div style={{ fontSize: 11.5, color: 'var(--text-2)', marginTop: 2 }}>{room.type}</div>
              <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 4, fontFamily: 'JetBrains Mono' }}>
                BED {beds.map(b => 'B' + String(b).padStart(2, '0')).join(' · ')}
              </div>
            </div>
            {isMonthly && (
              <div className="aud-chip" style={{
                background: 'var(--lemon)', color: 'var(--ink)',
                alignSelf: 'flex-start', height: 22, fontSize: 10.5,
              }}>
                <Icon name="calendar" size={10} /> Monthly
              </div>
            )}
          </div>

          {/* Dates */}
          <div className="meta" style={{ fontSize: 10, margin: '20px 4px 8px' }}>
            {isMonthly ? 'YOUR LEASE' : 'YOUR TRIP'}
          </div>
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14,
            padding: 4, display: 'flex',
          }}>
            {isMonthly ? (
              <>
                <DatePill label="Move in" date="Sun 1 Jun" time="14:00" />
                <div style={{ width: 1, alignSelf: 'stretch', background: 'var(--border)', margin: '8px 0' }} />
                <DatePill label="Move out" date="Tue 1 Jul" time="11:00" />
              </>
            ) : (
              <>
                <DatePill label="Check in" date="Sat 16 May" time="14:00" />
                <div style={{ width: 1, alignSelf: 'stretch', background: 'var(--border)', margin: '8px 0' }} />
                <DatePill label="Check out" date="Tue 19 May" time="11:00" />
              </>
            )}
          </div>

          {/* Guest details */}
          <div className="meta" style={{ fontSize: 10, margin: '20px 4px 8px' }}>WHO'S STAYING</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <FieldInput label="Full name" value={name} onChange={setName} />
            <FieldInput label="Phone (CNIC-linked)" value={phone} onChange={setPhone} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-2)', fontSize: 11.5, padding: '4px 4px 0' }}>
              <Icon name="shield" size={13} color="var(--mint-deep)" />
              We share only your first name with the hostel until check-in.
            </div>
          </div>

          {/* Payment */}
          <div className="meta" style={{ fontSize: 10, margin: '24px 4px 8px' }}>HOW YOU'RE PAYING</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <PayOption id="jazzcash" cur={pay} onClick={setPay}
                       title="JazzCash" sub="Pay now from your wallet" mark="JC" markBg="#ED1A22" />
            <PayOption id="easypaisa" cur={pay} onClick={setPay}
                       title="Easypaisa" sub="Open Easypaisa to confirm" mark="EP" markBg="#1AA859" />
            <PayOption id="cash" cur={pay} onClick={setPay}
                       title="Cash on arrival" sub="Pay the host at check-in · ID required"
                       mark={<Icon name="cash" size={18} />} markBg="var(--ink)" />
            <PayOption id="card" cur={pay} onClick={setPay}
                       title="Debit / Credit card" sub="Visa, Mastercard"
                       mark={<Icon name="card" size={18} />} markBg="var(--indigo-2)" />
          </div>

          {/* Price breakdown */}
          <div className="meta" style={{ fontSize: 10, margin: '24px 4px 8px' }}>PRICE</div>
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 14, padding: 16,
          }}>
            <PriceRow
              label={isMonthly
                ? `₨${unitPrice.toLocaleString()} × ${beds.length} bed × 1 month`
                : `₨${unitPrice.toLocaleString()} × ${beds.length} bed × ${duration} nights`}
              value={'₨' + sub.toLocaleString()}
            />
            <PriceRow label="Charpai service fee" value={'₨' + fee.toLocaleString()} muted />
            <div style={{ height: 1, background: 'var(--border)', margin: '10px 0' }} />
            <PriceRow label="Total (PKR)" value={'₨' + total.toLocaleString()} bold />
            <div style={{ marginTop: 10, padding: 10, borderRadius: 10, background: 'var(--coral-soft)', color: 'var(--coral)', fontSize: 11.5, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Icon name="zap" size={13} />
              {isMonthly
                ? '1-week notice to leave · refundable security deposit waived.'
                : 'Free cancel until 24h before check-in.'}
            </div>
          </div>

          <div style={{ height: 110 }} />
        </div>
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
            Total · {isMonthly ? '1 month' : duration + ' nights'}
          </div>
          <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
            ₨{total.toLocaleString()}
          </div>
        </div>
        <button onClick={() => onConfirm({ hostel, room, beds, total, pay, name, nights: duration, isMonthly })} className="btn btn-primary"
                style={{ flexShrink: 0, padding: '0 20px' }}>
          {pay === 'cash' ? 'Reserve' : 'Pay now'} <Icon name="arrowR" size={16} />
        </button>
      </div>
    </div>
  );
}

function DatePill({ label, date, time }) {
  return (
    <div style={{ flex: 1, padding: '10px 14px' }}>
      <div className="meta" style={{ fontSize: 9.5 }}>{label.toUpperCase()}</div>
      <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 15, marginTop: 2 }}>{date}</div>
      <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: 'var(--text-3)', marginTop: 1 }}>{time}</div>
    </div>
  );
}

function FieldInput({ label, value, onChange }) {
  return (
    <div style={{
      background: 'var(--surface)', border: '1.5px solid var(--border)',
      borderRadius: 12, padding: '8px 14px',
    }}>
      <div className="meta" style={{ fontSize: 9.5 }}>{label.toUpperCase()}</div>
      <input value={value} onChange={(e) => onChange(e.target.value)} style={{
        width: '100%', border: 'none', background: 'transparent',
        color: 'var(--text)', fontWeight: 600, fontSize: 15, padding: '2px 0', outline: 'none',
      }} />
    </div>
  );
}

function PayOption({ id, cur, onClick, title, sub, mark, markBg }) {
  const on = cur === id;
  return (
    <button onClick={() => onClick(id)} style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: 12, borderRadius: 12,
      border: '1.5px solid ' + (on ? 'var(--coral)' : 'var(--border)'),
      background: on ? 'var(--coral-soft)' : 'var(--surface)',
      color: 'inherit', textAlign: 'left',
    }}>
      <div style={{
        width: 40, height: 40, borderRadius: 10,
        background: markBg, color: 'white',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 13,
        flexShrink: 0,
      }}>{mark}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 15 }}>{title}</div>
        <div style={{ fontSize: 12, color: 'var(--text-2)' }}>{sub}</div>
      </div>
      <div style={{
        width: 22, height: 22, borderRadius: 999,
        border: '2px solid ' + (on ? 'var(--coral)' : 'var(--border-2)'),
        background: on ? 'var(--coral)' : 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white',
      }}>
        {on && <Icon name="check" size={12} />}
      </div>
    </button>
  );
}

function PriceRow({ label, value, muted, bold }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0',
                  fontSize: bold ? 16 : 13.5, fontWeight: bold ? 700 : 500,
                  fontFamily: bold ? 'Space Grotesk' : 'Inter',
                  color: muted ? 'var(--text-2)' : 'var(--text)' }}>
      <span>{label}</span>
      <span className={bold ? '' : 'mono'} style={{ fontFamily: bold ? 'Space Grotesk' : 'JetBrains Mono', letterSpacing: bold ? '-0.02em' : 0 }}>{value}</span>
    </div>
  );
}

// ─────────────── Confirmation ───────────────
function ConfirmScreen({ booking, onHome, onTrips }) {
  const { hostel, room, beds, total, pay, name, nights, isMonthly } = booking;
  const code = React.useMemo(() => 'CHRP-' + Math.floor(Math.random() * 9000 + 1000), []);

  return (
    <div className="screen" style={{ position: 'relative' }}>
      {/* Confetti-ish accent */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 280, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
        <ConfettiBurst />
      </div>

      <div className="app-scroll" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ padding: '74px 24px 24px', textAlign: 'center' }}>
          <div style={{
            width: 70, height: 70, borderRadius: 999, background: 'var(--mint)',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', boxShadow: '0 12px 32px rgba(58,196,160,0.35)',
          }}>
            <Icon name="check" size={32} />
          </div>
          <h1 className="h-display" style={{ fontSize: 32, margin: '18px 0 6px', letterSpacing: '-0.02em' }}>
            {pay === 'cash' ? 'You\u2019re reserved.' : 'You\u2019re booked.'}
          </h1>
          <p style={{ fontSize: 14, color: 'var(--text-2)', margin: 0 }}>
            {pay === 'cash'
              ? 'Pay ₨' + total.toLocaleString() + ' to the host at check-in.'
              : 'Confirmation sent to ' + name.split(' ')[0] + '\u2019s phone.'}
          </p>
          <div style={{ marginTop: 14, fontFamily: 'JetBrains Mono', fontSize: 13, color: 'var(--text-3)' }}>
            REF · <span style={{ color: 'var(--text)', fontWeight: 600 }}>{code}</span>
          </div>
        </div>

        {/* Boarding-pass style card */}
        <div style={{ padding: '0 16px' }}>
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 22, overflow: 'hidden',
          }}>
            <div style={{ position: 'relative', height: 130 }}>
              <HostelScene scene={hostel.scene} hue={hostel.hue} style={{ position: 'absolute', inset: 0, borderRadius: 0 }} />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.7) 100%)',
              }} />
              <div style={{ position: 'absolute', bottom: 12, left: 16, right: 16, color: 'white' }}>
                <div style={{ fontSize: 11, opacity: 0.85, fontFamily: 'JetBrains Mono', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{hostel.area}</div>
                <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 19, marginTop: 2 }}>{hostel.name}</div>
              </div>
            </div>
            {/* tear line */}
            <div style={{ position: 'relative', height: 18 }}>
              <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 0, borderTop: '2px dashed var(--border-2)' }} />
              <div style={{ position: 'absolute', top: '50%', left: -10, transform: 'translateY(-50%)', width: 20, height: 20, borderRadius: 999, background: 'var(--bg)' }} />
              <div style={{ position: 'absolute', top: '50%', right: -10, transform: 'translateY(-50%)', width: 20, height: 20, borderRadius: 999, background: 'var(--bg)' }} />
            </div>
            <div style={{ padding: '4px 20px 20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                <KVCol label={isMonthly ? 'Move in' : 'Check in'} value={isMonthly ? 'Sun 1 Jun' : 'Sat 16 May'} sub="14:00" />
                <KVCol label={isMonthly ? 'Months' : 'Nights'} value={isMonthly ? '01' : String(nights).padStart(2,'0')} sub={isMonthly ? '1 month' : '3 stays'} align="center" />
                <KVCol label={isMonthly ? 'Move out' : 'Check out'} value={isMonthly ? 'Tue 1 Jul' : 'Tue 19 May'} sub="11:00" align="right" />
              </div>
              <div style={{ height: 1, background: 'var(--border)', margin: '14px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                <KVCol label="Guest" value={name} />
                <KVCol label="Beds" value={beds.map(b => 'B' + String(b).padStart(2,'0')).join(' ')} mono align="right" />
              </div>
              <div style={{ height: 1, background: 'var(--border)', margin: '14px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <KVCol label={pay === 'cash' ? 'Pay at check-in' : 'Paid'} value={'₨' + total.toLocaleString()} valueLarge />
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                  <QRBox />
                  <span className="meta" style={{ fontSize: 9 }}>Scan at door</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Next steps */}
        <div style={{ padding: '24px 16px 0' }}>
          <div className="meta" style={{ fontSize: 10, marginBottom: 8 }}>WHAT'S NEXT</div>
          <NextStep n="01" title="Message the host" body="Let Usman know your ETA." />
          <NextStep n="02" title="Download offline directions" body="The Walled City has spotty signal." />
          <NextStep n="03" title="Bring your CNIC or passport" body="Required at check-in." />
        </div>

        <div style={{ height: 120 }} />
      </div>

      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '14px 16px 24px', background: 'var(--bg)',
        borderTop: '1px solid var(--border)',
        display: 'flex', gap: 10,
      }}>
        <button onClick={onHome} className="btn btn-ghost" style={{ flex: 1 }}>Home</button>
        <button onClick={onTrips} className="btn btn-primary" style={{ flex: 1.4 }}>
          See trip <Icon name="arrowR" size={16} />
        </button>
      </div>
    </div>
  );
}

function KVCol({ label, value, sub, mono, align, valueLarge }) {
  return (
    <div style={{ textAlign: align || 'left', minWidth: 0 }}>
      <div className="meta" style={{ fontSize: 9.5 }}>{label.toUpperCase()}</div>
      <div style={{
        fontFamily: mono ? 'JetBrains Mono' : 'Space Grotesk',
        fontWeight: mono ? 500 : 600,
        fontSize: valueLarge ? 22 : 15,
        letterSpacing: valueLarge ? '-0.02em' : '-0.005em',
        marginTop: 2,
      }}>{value}</div>
      {sub && <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10.5, color: 'var(--text-3)', marginTop: 1 }}>{sub}</div>}
    </div>
  );
}

function NextStep({ n, title, body }) {
  return (
    <div style={{ display: 'flex', gap: 12, padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
      <div style={{ fontFamily: 'JetBrains Mono', fontWeight: 600, fontSize: 11, color: 'var(--coral)', paddingTop: 2 }}>{n}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 14 }}>{title}</div>
        <div style={{ fontSize: 12.5, color: 'var(--text-2)', marginTop: 2 }}>{body}</div>
      </div>
      <Icon name="chevR" size={16} color="var(--text-3)" />
    </div>
  );
}

function ConfettiBurst() {
  const bits = React.useMemo(() => Array.from({ length: 14 }, () => ({
    x: Math.random() * 100,
    y: Math.random() * 60,
    r: Math.random() * 8 + 4,
    rot: Math.random() * 360,
    c: ['var(--coral)', 'var(--lemon)', 'var(--mint)', 'var(--indigo-2)'][Math.floor(Math.random() * 4)],
    shape: Math.random() > 0.5 ? 'circle' : 'rect',
  })), []);
  return (
    <svg viewBox="0 0 100 60" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
      {bits.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.rot})`} opacity="0.7">
          {b.shape === 'rect'
            ? <rect width={b.r * 0.6} height="2" fill={b.c} />
            : <circle r={b.r * 0.18} fill={b.c} />}
        </g>
      ))}
    </svg>
  );
}

function QRBox() {
  // pseudo QR pattern
  const cells = React.useMemo(() => {
    const arr = [];
    for (let i = 0; i < 64; i++) arr.push(Math.random() > 0.55);
    return arr;
  }, []);
  return (
    <div style={{
      width: 56, height: 56, padding: 3, background: 'white',
      borderRadius: 6, display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 1,
    }}>
      {cells.map((on, i) => <div key={i} style={{ background: on ? '#0E1129' : 'transparent', borderRadius: 0.5 }} />)}
    </div>
  );
}

// ─────────────── Auxiliary screens (Trips, Profile, Filter sheet) ───────────────

function TripsScreen({ booking, onHostel }) {
  if (!booking) {
    return (
      <div className="screen">
        <ScreenHeader title="Your trips" />
        <div className="app-scroll" style={{ padding: '0 24px' }}>
          <div style={{ textAlign: 'center', padding: '48px 0' }}>
            <div style={{
              width: 72, height: 72, borderRadius: 999, margin: '0 auto 20px',
              background: 'var(--surface)', border: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-3)',
            }}>
              <Icon name="trip" size={28} />
            </div>
            <h2 className="h-2" style={{ margin: 0 }}>No trips yet</h2>
            <p style={{ fontSize: 14, color: 'var(--text-2)', margin: '8px 0 0' }}>
              Book a charpai. Your itinerary lives here.
            </p>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="screen">
      <ScreenHeader title="Your trips" />
      <div className="app-scroll" style={{ padding: '0 16px' }}>
        <div className="meta" style={{ fontSize: 10, padding: '0 4px 8px' }}>UPCOMING · 01</div>
        <button onClick={() => onHostel(booking.hostel)} style={{
          width: '100%', padding: 0, background: 'var(--surface)',
          border: '1px solid var(--border)', borderRadius: 18, overflow: 'hidden',
          textAlign: 'left', color: 'inherit',
        }}>
          <div style={{ position: 'relative', height: 150 }}>
            <HostelScene scene={booking.hostel.scene} hue={booking.hostel.hue} style={{ position: 'absolute', inset: 0, borderRadius: 0 }} />
            <div style={{
              position: 'absolute', top: 12, left: 12,
              padding: '4px 9px', borderRadius: 999, background: 'var(--mint)', color: 'white',
              fontSize: 11, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4,
            }}>
              <Icon name="check" size={12} /> Confirmed
            </div>
          </div>
          <div style={{ padding: 16 }}>
            <div className="meta" style={{ fontSize: 10 }}>{booking.hostel.area.toUpperCase()}</div>
            <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 18, margin: '4px 0 8px' }}>
              {booking.hostel.name}
            </div>
            <div style={{ display: 'flex', gap: 14, color: 'var(--text-2)', fontSize: 12 }}>
              <span><Icon name="calendar" size={12} /> 16–19 May</span>
              <span><Icon name="lock" size={12} /> {booking.beds.length} bed</span>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}

function ProfileScreen() {
  return (
    <div className="screen">
      <ScreenHeader title="Account" />
      <div className="app-scroll" style={{ padding: '0 16px' }}>
        {/* Profile card */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 4px' }}>
          <div style={{
            width: 64, height: 64, borderRadius: 999,
            background: 'var(--coral)', color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 26,
          }}>AT</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 18 }}>Ahsan Tariq</div>
            <div style={{ fontSize: 12.5, color: 'var(--text-2)' }}>Member since Apr 2025 · <span className="mono">04</span> trips</div>
          </div>
          <button className="btn btn-sm btn-ghost">Edit</button>
        </div>

        <div className="meta" style={{ fontSize: 10, margin: '12px 4px 8px' }}>WALLET</div>
        <div style={{
          background: 'linear-gradient(135deg, var(--ink) 0%, var(--indigo) 100%)',
          color: 'var(--cream)', borderRadius: 18, padding: 20, position: 'relative', overflow: 'hidden',
        }}>
          <div className="meta" style={{ color: 'rgba(255,255,255,0.6)' }}>CHARPAI CREDIT</div>
          <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 32, marginTop: 6, letterSpacing: '-0.02em' }}>
            ₨2,400
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>
            Earned from 2 referrals · Use on your next stay
          </div>
          <div style={{
            position: 'absolute', top: -20, right: -20, width: 100, height: 100,
            borderRadius: 999, background: 'var(--coral)', opacity: 0.45,
          }} />
          <div style={{
            position: 'absolute', top: 10, right: 30, width: 50, height: 50,
            borderRadius: 999, background: 'var(--lemon)', opacity: 0.3,
          }} />
        </div>

        <div className="meta" style={{ fontSize: 10, margin: '20px 4px 8px' }}>SETTINGS</div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
          {[
            { icon: 'shield', label: 'Verify CNIC', detail: 'Unlocks female-only floors' },
            { icon: 'wallet', label: 'Payment methods', detail: 'JazzCash · 2 cards' },
            { icon: 'bookmark', label: 'Saved hostels', detail: '04' },
            { icon: 'globe', label: 'Language', detail: 'English' },
          ].map((r, i, a) => (
            <div key={r.label} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px',
              borderBottom: i < a.length - 1 ? '1px solid var(--border)' : 'none',
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: 'var(--surface-2)', color: 'var(--text)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon name={r.icon} size={16} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{r.label}</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{r.detail}</div>
              </div>
              <Icon name="chevR" size={16} color="var(--text-3)" />
            </div>
          ))}
        </div>

        <button className="btn btn-ghost btn-block" style={{ marginTop: 16 }}>Sign out</button>
        <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--text-3)', marginTop: 16 }}>
          <Logo size={11} withDot={false} /> · <span className="mono">v0.1.0</span>
        </div>
      </div>
    </div>
  );
}

// Filter sheet
function FilterSheet({ open, onClose }) {
  const [price, setPrice] = React.useState(2500);
  const [verified, setVerified] = React.useState(true);
  const [female, setFemale] = React.useState(false);
  const [cash, setCash] = React.useState(true);
  if (!open) return null;
  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div style={{ padding: '0 20px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 className="h-2" style={{ margin: 0 }}>Filters</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-2)', fontWeight: 600 }}>Reset</button>
        </div>
        <div style={{ overflowY: 'auto', padding: '0 20px 20px', flex: 1 }}>
          <div className="meta" style={{ fontSize: 10, margin: '12px 0 8px' }}>PRICE PER NIGHT · MAX</div>
          <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 28, letterSpacing: '-0.02em' }}>
            ₨{price.toLocaleString()}
          </div>
          <input type="range" min="500" max="6000" step="100" value={price} onChange={(e) => setPrice(+e.target.value)} style={{
            width: '100%', marginTop: 8, accentColor: 'var(--coral)',
          }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'JetBrains Mono', fontSize: 10.5, color: 'var(--text-3)' }}>
            <span>₨500</span><span>₨6,000+</span>
          </div>

          <div className="meta" style={{ fontSize: 10, margin: '24px 0 10px' }}>SAFETY & PAYMENT</div>
          <FilterToggle label="Verified hostels only" on={verified} onChange={setVerified} icon="shield" />
          <FilterToggle label="Female-only floors" on={female} onChange={setFemale} icon="female" />
          <FilterToggle label="Cash on arrival OK" on={cash} onChange={setCash} icon="cash" />

          <div className="meta" style={{ fontSize: 10, margin: '24px 0 10px' }}>ROOM TYPE</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['Mixed dorm', 'Female dorm', 'Private room', 'Family room'].map((t, i) => (
              <FilterChip key={t} active={i === 0}>{t}</FilterChip>
            ))}
          </div>
        </div>
        <div style={{ padding: '8px 20px 0' }}>
          <button onClick={onClose} className="btn btn-primary btn-block">Show 28 hostels</button>
        </div>
      </div>
    </div>
  );
}

function FilterToggle({ label, on, onChange, icon }) {
  return (
    <button onClick={() => onChange(!on)} style={{
      width: '100%', display: 'flex', alignItems: 'center', gap: 12,
      padding: '12px 14px', borderRadius: 12,
      border: '1.5px solid ' + (on ? 'var(--ink)' : 'var(--border)'),
      background: on ? 'var(--ink)' : 'var(--surface)', color: on ? 'var(--cream)' : 'var(--text)',
      marginBottom: 8, textAlign: 'left',
    }}>
      <Icon name={icon} size={16} />
      <span style={{ flex: 1, fontWeight: 600, fontSize: 14 }}>{label}</span>
      <span style={{
        width: 36, height: 20, borderRadius: 999, padding: 2,
        background: on ? 'var(--coral)' : 'var(--border-2)', position: 'relative',
        transition: 'background 0.15s',
      }}>
        <span style={{
          display: 'block', width: 16, height: 16, borderRadius: 999, background: 'white',
          transform: on ? 'translateX(16px)' : 'translateX(0)',
          transition: 'transform 0.18s',
        }} />
      </span>
    </button>
  );
}

Object.assign(window, { CheckoutScreen, ConfirmScreen, TripsScreen, ProfileScreen, FilterSheet });
