const base = {
  display: 'inline-block',
  verticalAlign: 'middle',
  flexShrink: 0,
}

function SvgIcon({ children, size = 18, stroke = 'currentColor', fill = 'none', strokeWidth = 1.8, style = {}, viewBox = '0 0 24 24' }) {
  return (
    <svg
      viewBox={viewBox}
      width={size}
      height={size}
      aria-hidden="true"
      style={{ ...base, ...style }}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  )
}

const ICONS = {
  star: (props) => (
    <SvgIcon {...props}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2Z" />
    </SvgIcon>
  ),
  home: (props) => (
    <SvgIcon {...props}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5.5 9.5V21h13V9.5" />
      <path d="M9.5 21v-6h5v6" />
    </SvgIcon>
  ),
  schedule: (props) => (
    <SvgIcon {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M7.5 3.5v3M16.5 3.5v3M3.5 9.5h17" />
      <path d="M8 13h3M13 13h3M8 17h3M13 17h3" />
    </SvgIcon>
  ),
  materials: (props) => (
    <SvgIcon {...props}>
      <path d="M6 4.5h9l3 3V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-12.5a2 2 0 0 1 2-2Z" />
      <path d="M15 4.5V8h3" />
      <path d="M8 12h8M8 16h6" />
    </SvgIcon>
  ),
  tasks: (props) => (
    <SvgIcon {...props}>
      <path d="M9 6.5h11M9 12h11M9 17.5h11" />
      <path d="m4.5 6.5 1.5 1.5 2.5-3" />
      <path d="m4.5 12 1.5 1.5 2.5-3" />
      <path d="m4.5 17.5 1.5 1.5 2.5-3" />
    </SvgIcon>
  ),
  ai: (props) => (
    <SvgIcon {...props}>
      <rect x="6" y="7" width="12" height="10" rx="3" />
      <path d="M9 4.5v2M15 4.5v2M9 17v2.5M15 17v2.5M6 10H3.5M20.5 10H18M6 14H3.5M20.5 14H18" />
      <circle cx="10" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="14" cy="12" r="1" fill="currentColor" stroke="none" />
    </SvgIcon>
  ),
  navigation: (props) => (
    <SvgIcon {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m14.8 9.2-2.1 6.1-3.5 1.5 2.1-6.1 3.5-1.5Z" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
    </SvgIcon>
  ),
  bell: (props) => (
    <SvgIcon {...props}>
      <path d="M6 16.5h12l-1.5-2V10a4.5 4.5 0 1 0-9 0v4.5Z" />
      <path d="M10 19a2 2 0 0 0 4 0" />
    </SvgIcon>
  ),
  overview: (props) => (
    <SvgIcon {...props}>
      <rect x="4" y="12" width="3.5" height="7" rx="1" />
      <rect x="10.25" y="8" width="3.5" height="11" rx="1" />
      <rect x="16.5" y="5" width="3.5" height="14" rx="1" />
    </SvgIcon>
  ),
  analytics: (props) => (
    <SvgIcon {...props}>
      <path d="M4 18.5h16" />
      <path d="m5.5 15.5 4-4 3 2 5-6" />
      <path d="m14.5 7.5 3 .5-.5 3" />
    </SvgIcon>
  ),
  grading: (props) => (
    <SvgIcon {...props}>
      <path d="m4.5 16.5 8.75-8.75 4 4-8.75 8.75H4.5Z" />
      <path d="m12 6.75 2.25-2.25a1.75 1.75 0 0 1 2.5 0l1.75 1.75a1.75 1.75 0 0 1 0 2.5L16.25 11" />
    </SvgIcon>
  ),
  students: (props) => (
    <SvgIcon {...props}>
      <circle cx="9" cy="9" r="3" />
      <circle cx="17" cy="10" r="2.5" />
      <path d="M4.5 19a4.5 4.5 0 0 1 9 0" />
      <path d="M13.5 19a3.5 3.5 0 0 1 7 0" />
    </SvgIcon>
  ),
  lecturers: (props) => (
    <SvgIcon {...props}>
      <path d="M12 4 4 8l8 4 8-4-8-4Z" />
      <path d="M7 10.5V15c0 1.75 2.25 3 5 3s5-1.25 5-3v-4.5" />
      <path d="M20 9v5" />
    </SvgIcon>
  ),
  settings: (props) => (
    <SvgIcon {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1 1 0 0 0 .2 1.1l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1 1 0 0 0-1.1-.2 1 1 0 0 0-.6.9V20a2 2 0 1 1-4 0v-.2a1 1 0 0 0-.6-.9 1 1 0 0 0-1.1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1 1 0 0 0 .2-1.1 1 1 0 0 0-.9-.6H4a2 2 0 1 1 0-4h.2a1 1 0 0 0 .9-.6 1 1 0 0 0-.2-1.1l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1 1 0 0 0 1.1.2 1 1 0 0 0 .6-.9V4a2 2 0 1 1 4 0v.2a1 1 0 0 0 .6.9 1 1 0 0 0 1.1-.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1 1 0 0 0-.2 1.1 1 1 0 0 0 .9.6H20a2 2 0 1 1 0 4h-.2a1 1 0 0 0-.9.6Z" />
    </SvgIcon>
  ),
  search: (props) => (
    <SvgIcon {...props}>
      <circle cx="11" cy="11" r="6" />
      <path d="m20 20-4.2-4.2" />
    </SvgIcon>
  ),
  close: (props) => (
    <SvgIcon {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </SvgIcon>
  ),
  upload: (props) => (
    <SvgIcon {...props}>
      <path d="M12 16V5" />
      <path d="m7.5 9.5 4.5-4.5 4.5 4.5" />
      <path d="M5 19h14" />
    </SvgIcon>
  ),
  send: (props) => (
    <SvgIcon {...props}>
      <path d="M4 11.5 20 4l-5.5 16-2.5-6-8-2.5Z" />
    </SvgIcon>
  ),
  check: (props) => (
    <SvgIcon {...props}>
      <path d="m5 12 4 4L19 6" />
    </SvgIcon>
  ),
  calendar: (props) => (
    <SvgIcon {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M7.5 3.5v3M16.5 3.5v3M3.5 9.5h17" />
    </SvgIcon>
  ),
  lecturer: (props) => (
    <SvgIcon {...props}>
      <circle cx="12" cy="8" r="3" />
      <path d="M5 19a7 7 0 0 1 14 0" />
      <path d="M18.5 6.5 21 4" />
    </SvgIcon>
  ),
  room: (props) => (
    <SvgIcon {...props}>
      <path d="M12 20s6-5.5 6-10a6 6 0 1 0-12 0c0 4.5 6 10 6 10Z" />
      <circle cx="12" cy="10" r="2.25" />
    </SvgIcon>
  ),
  course: (props) => (
    <SvgIcon {...props}>
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H20v14H6.5A2.5 2.5 0 0 0 4 20.5Z" />
      <path d="M4 6.5V20.5" />
      <path d="M8 8.5h8M8 12h8" />
    </SvgIcon>
  ),
  faculty: (props) => (
    <SvgIcon {...props}>
      <path d="M3.5 10 12 4l8.5 6" />
      <path d="M5.5 9.5V20h13V9.5" />
      <path d="M9.5 20v-6h5v6" />
    </SvgIcon>
  ),
  email: (props) => (
    <SvgIcon {...props}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="m4.5 7 7.5 6 7.5-6" />
    </SvgIcon>
  ),
  birthday: (props) => (
    <SvgIcon {...props}>
      <path d="M12 6.5c1.4 0 2.5-1.1 2.5-2.5 0-.9-.6-2-2.5-3-1.9 1-2.5 2.1-2.5 3 0 1.4 1.1 2.5 2.5 2.5Z" />
      <path d="M5 10h14v10H5Z" />
      <path d="M5 13h14M12 10v10" />
    </SvgIcon>
  ),
  phone: (props) => (
    <SvgIcon {...props}>
      <rect x="7.5" y="3" width="9" height="18" rx="2.5" />
      <path d="M11 17.5h2" />
    </SvgIcon>
  ),
  address: (props) => (
    <SvgIcon {...props}>
      <path d="M12 20s6-5.5 6-10a6 6 0 1 0-12 0c0 4.5 6 10 6 10Z" />
      <path d="M9 10h6M9 12.5h4" />
    </SvgIcon>
  ),
  lock: (props) => (
    <SvgIcon {...props}>
      <rect x="5" y="10.5" width="14" height="10" rx="2" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </SvgIcon>
  ),
  help: (props) => (
    <SvgIcon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 4.1 2c-.9.8-1.6 1.3-1.6 2.5" />
      <circle cx="12" cy="17" r=".7" fill="currentColor" stroke="none" />
    </SvgIcon>
  ),
  arrowRight: (props) => (
    <SvgIcon {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </SvgIcon>
  ),
  plus: (props) => (
    <SvgIcon {...props}>
      <path d="M12 5v14M5 12h14" />
    </SvgIcon>
  ),
  folder: (props) => (
    <SvgIcon {...props}>
      <path d="M3.5 7.5h6l2 2h9v8.5A2 2 0 0 1 18.5 20h-13A2 2 0 0 1 3.5 18Z" />
      <path d="M3.5 7.5V6A2 2 0 0 1 5.5 4h4l2 2h7A2 2 0 0 1 20.5 8v1.5" />
    </SvgIcon>
  ),
}

export function Icon({ name, ...props }) {
  const Component = ICONS[name]
  if (!Component) return null
  return <Component {...props} />
}
