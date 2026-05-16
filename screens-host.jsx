// screens-host.jsx — Hostel owner side of the app

function HostFlowScreen({ onBack, onComplete }) {
  const [step, setStep] = React.useState(0);
  const [form, setForm] = React.useState({
    name: '',
    city: 'lhr',
    area: '',
    type: 'mixed',
    beds: 12,
    nightly: 1500,
    monthly: 26000,
    amenities: new Set(['wifi', 'study', 'hot-shower', 'lockers']),
  });
  const setField = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const steps = ['Basics', 'Pricing', 'Amenities', 'Photos', 'Review'];
  const isLast = step === steps.length - 1;

  return (
    <div className="screen">
      <ScreenHeader title="List your hostel" onBack={step === 0 ? onBack : () => setStep(s => s - 1)} right={
        <button onClick={onBack} style={{
          background: 'none', border: 'none', color: 'var(--text-2)', fontSize: 13, fontWeight: 600,
        }}>Save & exit</button>
      } />

      {/* Step indicator */}
      <div style={{ padding: '0 20px 8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {steps.map((s, i) => (
            <React.Fragment key={s}>
              <div className="step-dot" data-on={i === step ? '1' : '0'} data-done={i < step ? '1' : '0'}>
                {i < step ? <Icon name="check" size={11} /> : String(i + 1).padStart(2, '0')}
              </div>
              {i < steps.length - 1 && (
                <div style={{
                  flex: 1, height: 2, borderRadius: 999,
                  background: i < step ? 'var(--mint)' : 'var(--border-2)',
                  transition: 'background 0.3s',
                }} />
              )}
            </React.Fragment>
          ))}
        </div>
        <div style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--text-2)' }}>
          <span><b style={{ color: 'var(--text)' }}>{steps[step]}</b></span>
          <span className="mono">Step {String(step + 1).padStart(2,'0')} / {String(steps.length).padStart(2,'0')}</span>
        </div>
      </div>

      <div className="app-scroll screen-enter" key={step}>
        {step === 0 && <HostBasicsStep form={form} setField={setField} />}
        {step === 1 && <HostPricingStep form={form} setField={setField} />}
        {step === 2 && <HostAmenitiesStep form={form} setField={setField} />}
        {step === 3 && <HostPhotosStep form={form} />}
        {step === 4 && <HostReviewStep form={form} />}
        <div style={{ height: 100 }} />
      </div>

      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '14px 16px 24px',
        background: 'var(--bg)', borderTop: '1px solid var(--border)',
        display: 'flex', gap: 10,
      }}>
        {step > 0 && (
          <button onClick={() => setStep(s => s - 1)} className="btn btn-ghost" style={{ flex: 1 }}>Back</button>
        )}
        <button onClick={() => isLast ? onComplete() : setStep(s => s + 1)}
                className="btn btn-primary" style={{ flex: 1.6 }}>
          {isLast ? <>Submit for review <Icon name="check" size={16} /></> : <>Continue <Icon name="arrowR" size={16} /></>}
        </button>
      </div>
    </div>
  );
}

// ── Step 1: Basics ──
function HostBasicsStep({ form, setField }) {
  return (
    <div style={{ padding: '16px 20px 0' }}>
      <h2 className="h-display" style={{ fontSize: 26, margin: '4px 0 6px', letterSpacing: '-0.02em' }}>
        Tell us about<br/>your place.
      </h2>
      <p style={{ fontSize: 13.5, color: 'var(--text-2)', margin: '0 0 20px' }}>
        We use this to match you with the right travelers, students, and professionals.
      </p>

      <FieldInput label="Hostel name" value={form.name} onChange={(v) => setField('name', v)} placeholder="e.g. Anarkali Stay" />

      <div className="meta" style={{ fontSize: 10, margin: '16px 4px 8px' }}>CITY</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {CITIES.map(c => (
          <button key={c.id} onClick={() => setField('city', c.id)} style={{
            padding: '10px 12px', borderRadius: 12,
            border: '1.5px solid ' + (form.city === c.id ? 'var(--coral)' : 'var(--border)'),
            background: form.city === c.id ? 'var(--coral-soft)' : 'var(--surface)',
            color: 'inherit', textAlign: 'left',
          }}>
            <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 14 }}>{c.name}</div>
            <div style={{ fontSize: 10.5, color: 'var(--text-3)' }}>{c.country}</div>
          </button>
        ))}
      </div>

      <div style={{ marginTop: 12 }}>
        <FieldInput label="Neighborhood / address" value={form.area}
                    onChange={(v) => setField('area', v)}
                    placeholder="e.g. F-7, Islamabad" />
      </div>

      <div className="meta" style={{ fontSize: 10, margin: '20px 4px 8px' }}>WHO CAN STAY</div>
      <div style={{ display: 'flex', gap: 8 }}>
        {[
          { id: 'mixed', label: 'Mixed' },
          { id: 'female', label: 'Female-only' },
          { id: 'male', label: 'Male-only' },
        ].map(o => (
          <button key={o.id} onClick={() => setField('type', o.id)} style={{
            flex: 1, padding: '12px 8px', borderRadius: 12,
            border: '1.5px solid ' + (form.type === o.id ? 'var(--coral)' : 'var(--border)'),
            background: form.type === o.id ? 'var(--coral-soft)' : 'var(--surface)',
            color: form.type === o.id ? 'var(--coral)' : 'var(--text)',
            fontWeight: 600, fontSize: 13,
          }}>{o.label}</button>
        ))}
      </div>

      <div className="meta" style={{ fontSize: 10, margin: '20px 4px 8px' }}>TOTAL BEDS</div>
      <Stepper value={form.beds} onChange={(v) => setField('beds', v)} min={1} max={120} />
    </div>
  );
}

// ── Step 2: Pricing ──
function HostPricingStep({ form, setField }) {
  const monthlyDiscount = Math.round((1 - (form.monthly / (form.nightly * 30))) * 100);
  return (
    <div style={{ padding: '16px 20px 0' }}>
      <h2 className="h-display" style={{ fontSize: 26, margin: '4px 0 6px', letterSpacing: '-0.02em' }}>
        Set your rates.
      </h2>
      <p style={{ fontSize: 13.5, color: 'var(--text-2)', margin: '0 0 20px' }}>
        Most owners offer a monthly rate ~30% off nightly. You can change anytime.
      </p>

      <RateBlock label="PER NIGHT" value={form.nightly} onChange={(v) => setField('nightly', v)}
                 sub="Charged when guests book by date" />
      <div style={{ height: 12 }} />
      <RateBlock label="PER MONTH" value={form.monthly} onChange={(v) => setField('monthly', v)}
                 sub={`That's a ${monthlyDiscount}% monthly discount`} highlight />

      <div className="meta" style={{ fontSize: 10, margin: '24px 4px 8px' }}>HOW YOU GET PAID</div>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, background: '#ED1A22', color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 12,
          }}>JC</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 14 }}>JazzCash · 0332-4810933</div>
            <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>Payouts within 24h of check-in</div>
          </div>
          <button className="btn btn-sm btn-ghost">Change</button>
        </div>
      </div>

      {/* Earnings projection */}
      <div style={{ margin: '24px 0 0', padding: 16, borderRadius: 14, background: 'linear-gradient(135deg, var(--ink) 0%, var(--indigo) 100%)', color: 'var(--cream)' }}>
        <div className="meta" style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)' }}>PROJECTED MONTHLY EARNINGS</div>
        <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 32, letterSpacing: '-0.02em', marginTop: 6 }}>
          ₨{Math.round(form.beds * form.monthly * 0.72).toLocaleString()}
        </div>
        <div style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>
          Assumes 72% occupancy · before Charpai 8% fee
        </div>
      </div>
    </div>
  );
}

function RateBlock({ label, value, onChange, sub, highlight }) {
  return (
    <div style={{
      padding: 16, borderRadius: 14,
      background: highlight ? 'var(--coral-soft)' : 'var(--surface)',
      border: '1.5px solid ' + (highlight ? 'var(--coral)' : 'var(--border)'),
    }}>
      <div className="meta" style={{ fontSize: 10, color: highlight ? 'var(--coral)' : 'var(--text-2)' }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 4 }}>
        <span style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 30, letterSpacing: '-0.02em' }}>₨</span>
        <input value={value} onChange={(e) => onChange(+(e.target.value.replace(/[^\d]/g, '')) || 0)} style={{
          flex: 1, minWidth: 0,
          fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 30, letterSpacing: '-0.02em',
          border: 'none', background: 'transparent', color: 'var(--text)', outline: 'none', padding: 0,
        }} />
      </div>
      <div style={{ fontSize: 12, color: highlight ? 'var(--coral)' : 'var(--text-3)', marginTop: 2 }}>{sub}</div>
    </div>
  );
}

function Stepper({ value, onChange, min = 0, max = 99 }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      background: 'var(--surface)', border: '1.5px solid var(--border)',
      borderRadius: 14, padding: '6px 8px',
    }}>
      <button onClick={() => onChange(Math.max(min, value - 1))} style={{
        width: 38, height: 38, borderRadius: 10, border: 'none',
        background: 'var(--surface-2)', color: 'var(--text)',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      }}><Icon name="minus" size={16} /></button>
      <div style={{ flex: 1, textAlign: 'center', fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 26, letterSpacing: '-0.02em' }}>
        {value}
      </div>
      <button onClick={() => onChange(Math.min(max, value + 1))} style={{
        width: 38, height: 38, borderRadius: 10, border: 'none',
        background: 'var(--coral)', color: 'white',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      }}><Icon name="plus" size={16} /></button>
    </div>
  );
}

// ── Step 3: Amenities ──
function HostAmenitiesStep({ form, setField }) {
  const groups = [
    { label: 'BASICS', items: [
      ['wifi', 'wifi', 'Wi-Fi'],
      ['hot-shower', 'shower', 'Hot showers'],
      ['lockers', 'lock', 'Lockers'],
      ['ac', 'snow', 'AC'],
      ['heater', 'flame', 'Heaters'],
      ['reception', 'clock', '24/7 reception'],
    ]},
    { label: 'FOR LONG STAYS', items: [
      ['study', 'book', 'Study room'],
      ['cowork', 'desk', 'Co-working desks'],
      ['mess', 'pot', 'Mess (meals included)'],
      ['laundry', 'shirt', 'Laundry'],
      ['kitchen', 'pot', 'Shared kitchen'],
    ]},
    { label: 'EXTRAS', items: [
      ['rooftop', 'sun', 'Rooftop'],
      ['breakfast', 'coffee', 'Breakfast'],
      ['female-floor', 'female', 'Female-only floor'],
      ['gym', 'zap', 'Gym pass'],
    ]},
  ];
  const toggle = (id) => {
    const s = new Set(form.amenities);
    if (s.has(id)) s.delete(id); else s.add(id);
    setField('amenities', s);
  };

  return (
    <div style={{ padding: '16px 20px 0' }}>
      <h2 className="h-display" style={{ fontSize: 26, margin: '4px 0 6px', letterSpacing: '-0.02em' }}>
        What\u2019s included?
      </h2>
      <p style={{ fontSize: 13.5, color: 'var(--text-2)', margin: '0 0 20px' }}>
        Pick everything you offer. Long-stay extras like a mess or study room help you stand out to students.
      </p>

      {groups.map(g => (
        <div key={g.label}>
          <div className="meta" style={{ fontSize: 10, margin: '6px 4px 8px' }}>{g.label}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            {g.items.map(([id, icon, label]) => {
              const on = form.amenities.has(id);
              return (
                <button key={id} onClick={() => toggle(id)} style={{
                  display: 'inline-flex', alignItems: 'center', gap: 7,
                  height: 38, padding: '0 14px', borderRadius: 999,
                  border: '1.5px solid ' + (on ? 'var(--ink)' : 'var(--border-2)'),
                  background: on ? 'var(--ink)' : 'var(--surface)',
                  color: on ? 'var(--cream)' : 'var(--text)',
                  fontWeight: 600, fontSize: 13,
                }}>
                  <Icon name={icon} size={14} />
                  {label}
                  {on && <Icon name="check" size={12} />}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Step 4: Photos ──
function HostPhotosStep({ form }) {
  return (
    <div style={{ padding: '16px 20px 0' }}>
      <h2 className="h-display" style={{ fontSize: 26, margin: '4px 0 6px', letterSpacing: '-0.02em' }}>
        Show off the space.
      </h2>
      <p style={{ fontSize: 13.5, color: 'var(--text-2)', margin: '0 0 20px' }}>
        Hostels with at least 6 photos get 3× the bookings.
      </p>

      {/* Big upload slot */}
      <button style={{
        width: '100%', height: 200, borderRadius: 16,
        border: '2px dashed var(--border-2)',
        background: 'var(--surface)', color: 'var(--text-2)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10,
      }}>
        <div style={{
          width: 48, height: 48, borderRadius: 999, background: 'var(--coral-soft)', color: 'var(--coral)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="upload" size={22} />
        </div>
        <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 15, color: 'var(--text)' }}>
          Upload cover photo
        </div>
        <div style={{ fontSize: 11.5 }}>JPG or PNG · up to 12 MB</div>
      </button>

      <div className="meta" style={{ fontSize: 10, margin: '20px 4px 8px' }}>MORE PHOTOS · 02 / 06</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {/* mock filled slots using our scene generator */}
        <PhotoSlot filled scene="margalla" hue={form.city === 'isb' ? 145 : 18} />
        <PhotoSlot filled scene="minarets" hue={form.city === 'lhr' ? 18 : 145} />
        <PhotoSlot />
        <PhotoSlot />
        <PhotoSlot />
        <PhotoSlot />
      </div>

      <div style={{
        marginTop: 20, padding: 14, borderRadius: 12,
        background: 'rgba(58,196,160,0.12)', color: 'var(--mint-deep)',
        display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 12, lineHeight: 1.5,
      }}>
        <Icon name="shield" size={16} style={{ marginTop: 1, flexShrink: 0 }} />
        <span>
          A Charpai inspector will visit within 5 days to verify your photos and amenities — that\u2019s how guests trust us.
        </span>
      </div>
    </div>
  );
}

function PhotoSlot({ filled, scene, hue }) {
  if (filled) {
    return (
      <div style={{ aspectRatio: 1, borderRadius: 10, overflow: 'hidden', position: 'relative' }}>
        <HostelScene scene={scene} hue={hue} style={{ position: 'absolute', inset: 0, borderRadius: 0 }} />
        <button style={{
          position: 'absolute', top: 4, right: 4,
          width: 22, height: 22, borderRadius: 999,
          background: 'rgba(14,17,41,0.78)', color: 'white', border: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><Icon name="close" size={12} /></button>
      </div>
    );
  }
  return (
    <button style={{
      aspectRatio: 1, borderRadius: 10,
      border: '1.5px dashed var(--border-2)', background: 'var(--surface)',
      color: 'var(--text-3)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <Icon name="plus" size={20} />
    </button>
  );
}

// ── Step 5: Review ──
function HostReviewStep({ form }) {
  const cityObj = CITIES.find(c => c.id === form.city);
  return (
    <div style={{ padding: '16px 20px 0' }}>
      <h2 className="h-display" style={{ fontSize: 26, margin: '4px 0 6px', letterSpacing: '-0.02em' }}>
        Looks good?
      </h2>
      <p style={{ fontSize: 13.5, color: 'var(--text-2)', margin: '0 0 20px' }}>
        Submit for review. Charpai inspector will reach out within 24 hours.
      </p>

      {/* Preview card */}
      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 18, overflow: 'hidden',
      }}>
        <div style={{ position: 'relative', height: 160 }}>
          <HostelScene scene={cityObj.scene} hue={cityObj.hue} style={{ position: 'absolute', inset: 0, borderRadius: 0 }} />
          <div style={{ position: 'absolute', bottom: 10, left: 10, display: 'flex', gap: 6 }}>
            {form.type === 'female' && <Badge kind="female" />}
            <span className="pill pill-cash"><Icon name="cash" size={12} />Cash OK</span>
          </div>
        </div>
        <div style={{ padding: 14 }}>
          <div className="meta" style={{ fontSize: 10 }}>{(form.area || cityObj.name).toUpperCase()}</div>
          <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 17, margin: '4px 0 4px' }}>
            {form.name || 'Your hostel'}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 6 }}>
            <span style={{ fontSize: 12, color: 'var(--text-2)' }}>{form.beds} beds · {form.amenities.size} amenities</span>
            <span style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 18 }}>
              ₨{form.nightly.toLocaleString()}<span style={{ fontSize: 11, color: 'var(--text-3)' }}>/night</span>
            </span>
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2, textAlign: 'right' }}>
            or ₨{form.monthly.toLocaleString()}/month
          </div>
        </div>
      </div>

      {/* Summary list */}
      <div style={{ margin: '20px 0 0', padding: 16, borderRadius: 14, background: 'var(--surface)', border: '1px solid var(--border)' }}>
        <SummaryRow label="Location" value={`${form.area || '—'}, ${cityObj.name}`} />
        <SummaryRow label="Type" value={{mixed:'Mixed',female:'Female-only',male:'Male-only'}[form.type]} />
        <SummaryRow label="Total beds" value={form.beds} />
        <SummaryRow label="Nightly" value={`₨${form.nightly.toLocaleString()}`} />
        <SummaryRow label="Monthly" value={`₨${form.monthly.toLocaleString()}`} last />
      </div>

      <p style={{ fontSize: 11.5, color: 'var(--text-3)', margin: '16px 0 0', lineHeight: 1.5 }}>
        By submitting, you agree to Charpai\u2019s host terms and on-site inspection. You can edit pricing anytime; structural changes require re-verification.
      </p>
    </div>
  );
}

function SummaryRow({ label, value, last }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
      padding: '10px 0', borderBottom: last ? 'none' : '1px solid var(--border)',
      fontSize: 13.5,
    }}>
      <span style={{ color: 'var(--text-2)' }}>{label}</span>
      <span style={{ fontWeight: 600, fontFamily: 'Inter' }}>{value}</span>
    </div>
  );
}

// ─────────────── Host dashboard (after submission/landing) ───────────────
function HostDashboard({ onBack, onAddAnother }) {
  return (
    <div className="screen">
      <ScreenHeader title="Owner dashboard" onBack={onBack} right={
        <button style={{
          width: 38, height: 38, borderRadius: 999, border: '1px solid var(--border)',
          background: 'var(--surface)', color: 'var(--text)',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}><Icon name="bell" size={18} /></button>
      } />

      <div className="app-scroll" style={{ padding: '0 16px' }}>
        {/* Pending review banner */}
        <div style={{
          padding: 16, borderRadius: 16, background: 'rgba(255,210,63,0.18)',
          display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16,
        }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10, background: 'var(--lemon)', color: 'var(--ink)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon name="clock" size={18} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 14 }}>Pending inspection</div>
            <div style={{ fontSize: 11.5, color: 'var(--text-2)' }}>Inspector reaches out in <span className="mono">24h</span></div>
          </div>
        </div>

        {/* Earnings */}
        <div style={{
          padding: 20, borderRadius: 18, color: 'var(--cream)',
          background: 'linear-gradient(135deg, var(--ink) 0%, var(--indigo) 100%)',
          position: 'relative', overflow: 'hidden',
        }}>
          <div className="meta" style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)' }}>THIS MONTH · MAY</div>
          <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 38, letterSpacing: '-0.02em', marginTop: 6 }}>
            ₨168,400
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', marginTop: 4 }}>
            <span style={{ color: 'var(--mint)' }}>↑ 12.4%</span> vs April · payout on the 5th
          </div>
          <div style={{
            position: 'absolute', top: -20, right: -20, width: 80, height: 80,
            borderRadius: 999, background: 'var(--coral)', opacity: 0.4,
          }} />
        </div>

        {/* Stats grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 12 }}>
          <StatCard label="Occupancy" value="86%" trend="↑ 4%" />
          <StatCard label="Avg rating" value="4.8" trend="312 reviews" />
          <StatCard label="Active beds" value="14 / 16" trend="2 turning over" />
          <StatCard label="Monthly tenants" value="08" trend="50% of beds" />
        </div>

        {/* Listings */}
        <div className="meta" style={{ fontSize: 10, margin: '24px 4px 10px' }}>YOUR LISTINGS · 01</div>
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 16, padding: 12, display: 'flex', gap: 12, alignItems: 'center',
        }}>
          <div style={{ width: 64, height: 64, flexShrink: 0 }}>
            <HostelScene scene="minarets" hue={18} style={{ position: 'relative', height: 64, borderRadius: 10 }} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span className="pill pill-verified"><Icon name="shield" size={11} />Live</span>
            </div>
            <div style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 14.5, marginTop: 4 }}>
              Anarkali Stay
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>16 beds · 4.8 · Lahore</div>
          </div>
          <Icon name="chevR" size={16} color="var(--text-3)" />
        </div>

        <button onClick={onAddAnother} className="btn btn-ghost btn-block" style={{ marginTop: 12 }}>
          <Icon name="plus" size={16} /> List another hostel
        </button>

        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}

function StatCard({ label, value, trend }) {
  return (
    <div style={{
      padding: 14, borderRadius: 14,
      background: 'var(--surface)', border: '1px solid var(--border)',
    }}>
      <div className="meta" style={{ fontSize: 10 }}>{label.toUpperCase()}</div>
      <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em', marginTop: 4 }}>
        {value}
      </div>
      <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>{trend}</div>
    </div>
  );
}

Object.assign(window, { HostFlowScreen, HostDashboard });
