// app.jsx — Charpai main router + tweaks + sidebar + host flow

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "light",
  "density": "cozy",
  "hero": "image"
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [route, setRoute] = React.useState({ name: 'home' });
  const [tab, setTab] = React.useState('home');
  const [filterOpen, setFilterOpen] = React.useState(false);
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [booking, setBooking] = React.useState(null);
  const [priceMode, setPriceMode] = React.useState('night');  // 'night' | 'monthly'
  const [audience, setAudience] = React.useState(['students', 'working', 'travelers']);

  // Apply theme + density to app root
  React.useEffect(() => {
    const r = document.documentElement;
    r.setAttribute('data-theme', t.theme);
    r.setAttribute('data-density', t.density);
  }, [t.theme, t.density]);

  const go = (name, extra = {}) => {
    setRoute({ name, ...extra });
    setSidebarOpen(false);
  };
  const openSidebar = () => setSidebarOpen(true);

  // Routing
  let screen;
  if (route.name === 'host-flow') {
    screen = <HostFlowScreen
      onBack={() => go('home')}
      onComplete={() => go('host-dashboard')}
    />;
  } else if (route.name === 'host-dashboard') {
    screen = <HostDashboard
      onBack={() => go('home')}
      onAddAnother={() => go('host-flow')}
    />;
  } else if (tab === 'profile' && route.name === 'home') {
    screen = <ProfileScreen />;
  } else if (tab === 'trips' && route.name === 'home') {
    screen = <TripsScreen booking={booking} onHostel={(h) => { setTab('home'); go('detail', { hostel: h }); }} />;
  } else if (tab === 'map' && route.name === 'home') {
    screen = <MapScreen onBack={() => setTab('home')} onHostel={(h) => go('detail', { hostel: h })} />;
  } else if (route.name === 'home') {
    screen = <HomeScreen
      heroStyle={t.hero}
      priceMode={priceMode}
      setPriceMode={setPriceMode}
      audience={audience}
      onSearch={() => go('results', { city: null })}
      onCity={(c) => go('results', { city: c })}
      onHostel={(h) => go('detail', { hostel: h })}
      onMap={() => setTab('map')}
      onMenu={openSidebar}
      onHost={() => go('host-flow')}
    />;
  } else if (route.name === 'results') {
    screen = <ResultsScreen
      city={route.city}
      priceMode={priceMode}
      setPriceMode={setPriceMode}
      audience={audience}
      onBack={() => go('home')}
      onHostel={(h) => go('detail', { hostel: h })}
      onMap={() => { setTab('map'); go('home'); }}
      onFilter={() => setFilterOpen(true)}
    />;
  } else if (route.name === 'detail') {
    screen = <DetailScreen
      hostel={route.hostel}
      priceMode={priceMode}
      setPriceMode={setPriceMode}
      onBack={() => go('results', { city: route.hostel.city })}
      onBook={(h, r) => go('bed', { hostel: h, room: r })}
    />;
  } else if (route.name === 'bed') {
    screen = <BedSelectScreen
      hostel={route.hostel} room={route.room}
      priceMode={priceMode}
      onBack={() => go('detail', { hostel: route.hostel })}
      onContinue={(h, r, beds) => go('checkout', { hostel: h, room: r, beds })}
    />;
  } else if (route.name === 'checkout') {
    screen = <CheckoutScreen
      hostel={route.hostel} room={route.room} beds={route.beds}
      priceMode={priceMode}
      onBack={() => go('bed', { hostel: route.hostel, room: route.room })}
      onConfirm={(b) => { setBooking(b); go('confirm', { booking: b }); }}
    />;
  } else if (route.name === 'confirm') {
    screen = <ConfirmScreen
      booking={route.booking}
      onHome={() => { setTab('home'); go('home'); }}
      onTrips={() => { setTab('trips'); go('home'); }}
    />;
  }

  // Bottom tab shown on primary screens only
  const isHostFlow = route.name === 'host-flow' || route.name === 'host-dashboard';
  const showTabs = !isHostFlow && (route.name === 'home' || tab === 'profile' || tab === 'trips');

  return (
    <IOSDevice width={402} height={874} dark={t.theme === 'dark'}>
      <div className="app">
        {/* keying on route name+tab gives a slide-in-right animation per screen change */}
        <div className="screen-enter" key={`${route.name}-${tab}`} style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          {screen}
        </div>
        {showTabs && <BottomNav active={tab} onChange={(id) => {
          setTab(id);
          if (id === 'home' || id === 'map') go('home');
        }} />}
      </div>

      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNav={(id) => {
          setSidebarOpen(false);
          if (id === 'map') setTab('map');
          else if (id === 'trips') setTab('trips');
          else if (id === 'profile') setTab('profile');
          else setTab('home');
          go('home');
        }}
        onHost={() => { setSidebarOpen(false); go('host-flow'); }}
        priceMode={priceMode} setPriceMode={setPriceMode}
        audience={audience} setAudience={setAudience}
      />
      <FilterSheet open={filterOpen} onClose={() => setFilterOpen(false)} />

      <TweaksPanel>
        <TweakSection label="Theme">
          <TweakRadio label="Mode" value={t.theme} options={['light', 'dark']}
                      onChange={(v) => setTweak('theme', v)} />
        </TweakSection>
        <TweakSection label="Layout">
          <TweakRadio label="Density" value={t.density} options={['cozy', 'compact']}
                      onChange={(v) => setTweak('density', v)} />
        </TweakSection>
        <TweakSection label="Home hero">
          <TweakRadio label="Style" value={t.hero} options={['image', 'search', 'map']}
                      onChange={(v) => setTweak('hero', v)} />
        </TweakSection>
      </TweaksPanel>
    </IOSDevice>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
