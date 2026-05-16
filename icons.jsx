// icons.jsx — Inline SVG icon set (1.75 stroke, square caps)
// Keep this lean; all icons inherit currentColor.

const Icon = ({ name, size = 20, color, style = {}, ...rest }) => {
  const path = ICONS[name];
  if (!path) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24"
         fill={path.fill || 'none'} stroke={color || 'currentColor'}
         strokeWidth={path.sw || 1.75} strokeLinecap="round" strokeLinejoin="round"
         style={style} {...rest}>
      {path.body}
    </svg>
  );
};

const ICONS = {
  search:    { body: <><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></> },
  compass:   { body: <><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5L13 13l-4.5 2.5L11 11z" /></> },
  map:       { body: <><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" /><path d="M9 4v16" /><path d="M15 6v16" /></> },
  bookmark:  { body: <path d="M6 4h12v17l-6-4-6 4z" /> },
  user:      { body: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-7 8-7s8 3 8 7" /></> },
  star:      { body: <path d="M12 3l2.6 5.6 6 .9-4.4 4.2 1.1 6L12 17l-5.4 2.7 1.1-6L3.4 9.5l6-.9z" />, fill: 'currentColor', sw: 0 },
  starOutline:{ body: <path d="M12 3l2.6 5.6 6 .9-4.4 4.2 1.1 6L12 17l-5.4 2.7 1.1-6L3.4 9.5l6-.9z" /> },
  pin:       { body: <><path d="M12 22s-7-7-7-12a7 7 0 0114 0c0 5-7 12-7 12z" /><circle cx="12" cy="10" r="2.5" /></> },
  pinFilled: { body: <><path d="M12 22s-7-7-7-12a7 7 0 0114 0c0 5-7 12-7 12z" /><circle cx="12" cy="10" r="2.5" fill="white" stroke="none" /></>, fill: 'currentColor' },
  calendar:  { body: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></> },
  users:     { body: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3 3-5 6.5-5s6.5 2 6.5 5" /><circle cx="17" cy="9" r="3" /><path d="M21.5 18.5c0-2.5-2-4-4.5-4" /></> },
  chevR:     { body: <path d="M9 5l7 7-7 7" /> },
  chevL:     { body: <path d="M15 5l-7 7 7 7" /> },
  chevD:     { body: <path d="M5 9l7 7 7-7" /> },
  chevU:     { body: <path d="M5 15l7-7 7 7" /> },
  arrowR:    { body: <><path d="M5 12h14" /><path d="M13 5l7 7-7 7" /></> },
  arrowUL:   { body: <><path d="M19 5L5 19" /><path d="M9 5H5v4" /></> },
  close:     { body: <path d="M6 6l12 12M18 6L6 18" /> },
  plus:      { body: <path d="M12 5v14M5 12h14" /> },
  minus:     { body: <path d="M5 12h14" /> },
  filter:    { body: <><path d="M4 6h16M7 12h10M10 18h4" /></> },
  check:     { body: <path d="M5 12l4 4 10-10" /> },
  shield:    { body: <><path d="M12 3l8 3v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6z" /><path d="M9 12l2 2 4-4" /></> },
  heart:     { body: <path d="M12 21s-8-5-8-12a5 5 0 019-3 5 5 0 019 3c0 7-8 12-8 12z" /> },
  heartFill: { body: <path d="M12 21s-8-5-8-12a5 5 0 019-3 5 5 0 019 3c0 7-8 12-8 12z" />, fill: 'currentColor', sw: 0 },
  share:     { body: <><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="M8 11l8-4M8 13l8 4" /></> },
  // amenities
  wifi:      { body: <><path d="M2 9a16 16 0 0120 0" /><path d="M5.5 12.5a11 11 0 0113 0" /><path d="M9 16a6 6 0 016 0" /><circle cx="12" cy="20" r="1" fill="currentColor" stroke="none" /></> },
  sun:       { body: <><circle cx="12" cy="12" r="4" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4" /></> },
  bike:      { body: <><circle cx="6" cy="17" r="4" /><circle cx="18" cy="17" r="4" /><path d="M6 17L11 7h4l3 10M11 7l-2 0M14 7l4 0" /></> },
  wave:      { body: <><path d="M2 10c2 0 2-2 5-2s3 2 5 2 2-2 5-2 3 2 5 2" /><path d="M2 16c2 0 2-2 5-2s3 2 5 2 2-2 5-2 3 2 5 2" /></> },
  female:    { body: <><circle cx="12" cy="9" r="5" /><path d="M12 14v7M9 18h6" /></> },
  shower:    { body: <><path d="M5 13V8a4 4 0 014-4h6a4 4 0 014 4v5" /><path d="M3 13h18" /><path d="M7 17v3M11 16v3M15 17v3M19 16v3" /></> },
  lock:      { body: <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></> },
  clock:     { body: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></> },
  pot:       { body: <><path d="M4 10h16v3a7 7 0 01-14 0v-3z" /><path d="M2 10h20" /><path d="M9 7l-1-3M15 7l1-3" /></> },
  shirt:     { body: <path d="M8 4l-5 3 2 4h3v10h8V11h3l2-4-5-3-3 1-2 0z" /> },
  coffee:    { body: <><path d="M4 8h13v6a5 5 0 01-10 0v-3" /><path d="M17 10h2a2 2 0 010 4h-2" /><path d="M9 3v2M12 3v2M15 3v2" /></> },
  snow:      { body: <><path d="M12 3v18M3 12h18M5 5l14 14M19 5L5 19" strokeWidth="1.5" /></> },
  mountain:  { body: <path d="M3 20l6-10 4 6 3-4 5 8z" /> },
  desk:      { body: <><path d="M3 8h18l-1 4H4z" /><path d="M5 12v9M19 12v9" /><path d="M7 15h10" /></> },
  flame:     { body: <path d="M12 21c-4 0-7-3-7-7 0-3 2-5 4-7 0 2 1 3 2 3 1 0 1-2 0-5 4 2 8 6 8 11 0 3-3 5-7 5z" /> },
  // payments
  card:      { body: <><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18M7 15h2" /></> },
  wallet:    { body: <><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h13" /><circle cx="18" cy="13" r="1.5" fill="currentColor" stroke="none" /></> },
  cash:      { body: <><rect x="3" y="6" width="18" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /><path d="M6 9.5v.01M18 14.5v.01" /></> },
  // misc
  sliders:   { body: <><path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h14M20 18h0" /><circle cx="16" cy="6" r="2" fill="currentColor" stroke="none" /><circle cx="8" cy="12" r="2" fill="currentColor" stroke="none" /><circle cx="18" cy="18" r="2" fill="currentColor" stroke="none" /></> },
  zap:       { body: <path d="M13 2L4 14h7l-1 8 9-12h-7z" /> },
  layers:    { body: <><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 12l9 5 9-5" /><path d="M3 16l9 5 9-5" /></> },
  trip:      { body: <><path d="M5 4l-2 16 18-3-4-11z" /><path d="M9 4l4 13" /></> },
  walk:      { body: <><circle cx="13" cy="4" r="2" /><path d="M9 22l3-9 4 3 3-4M6 14l3-4 4-1" /></> },
  globe:     { body: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></> },
  book:      { body: <><path d="M4 5a2 2 0 012-2h13v18H6a2 2 0 01-2-2z" /><path d="M4 18a2 2 0 012-2h13" /></> },
  briefcase: { body: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18" /></> },
  menu:      { body: <path d="M4 7h16M4 12h16M4 17h16" /> },
  home:      { body: <><path d="M3 11l9-7 9 7v9a2 2 0 01-2 2h-4v-7h-6v7H5a2 2 0 01-2-2z" /></> },
  bell:      { body: <><path d="M6 16V11a6 6 0 1112 0v5l1 2H5z" /><path d="M10 21a2 2 0 004 0" /></> },
  message:   { body: <path d="M4 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H9l-5 4z" /> },
  help:      { body: <><circle cx="12" cy="12" r="9" /><path d="M9 9a3 3 0 016 0c0 2-3 2-3 4" /><circle cx="12" cy="17.5" r="1" fill="currentColor" stroke="none" /></> },
  logout:    { body: <><path d="M14 4h4a2 2 0 012 2v12a2 2 0 01-2 2h-4" /><path d="M10 8l-4 4 4 4M6 12h12" /></> },
  upload:    { body: <><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><path d="M12 3v13M8 7l4-4 4 4" /></> },
  building:  { body: <><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" /></> },
  trending:  { body: <><path d="M3 17l6-6 4 4 8-8" /><path d="M14 7h7v7" /></> },
};

Object.assign(window, { Icon });
