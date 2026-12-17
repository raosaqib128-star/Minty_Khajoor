// Small botanical drawings inspired by the date palm on the pouch.
const dates = <g>
  <path d="M29 21C24 12 12 14 8 27S7 51 16 53q6 2 11-3M25 18l-3 5-7-1m6-6q1-7 9-10M14 30q-5 12 0 17"/>
  <path d="M47 26q3-6 9-7m-13 6c-8-2-22 12-20 23 2 12 15 11 24 1 9-11 8-22-4-24Zm-4 1 3 7 9-1M28 46q1-8 8-12M37 53q9-6 11-13"/>
  <path d="M35 19C31 9 46 3 56 5q-4 17-21 14Zm-5 5q9-10 18-14"/>
</g>

const leaves = <g>
  <path d="M28 47C16 51 5 40 6 18c17 2 25 12 22 29Zm3-1C22 24 39 11 56 7c2 25-4 41-25 39Z"/>
  <path d="M25 57q9-23 24-40M30 48 12 25m8 11-7-1m10 4-1-10m12 8 1-11m-1 12 13-5m-6-6 9-4m-9 3 1-8"/>
</g>

const pouch = <g>
  <path d="M14 7h36l-2 8v32l2 10H14l2-10V15Zm2 7h32M16 50h32"/>
  <path d="M24 39q-3-14 15-17 2 19-15 17Zm-2 3 12-14M21 10h22M21 54h22"/>
</g>

const plant = <g>
  <path d="M32 5Q22 14 9 14q-1 32 23 43 24-11 23-43-13 0-23-9Z"/>
  <path d="M23 38Q19 24 42 20c0 16-6 20-19 18Zm-2 5 15-16m-8 7 7-1"/>
</g>

export function Features() {
  return <div className="feature-band">
    <ul className="wrap grid grid-cols-2 md:grid-cols-4">
      {[
        { icon: dates, title: 'Dried Dates', detail: 'A fruit-based bite' },
        { icon: leaves, title: 'Cooling Mint', detail: 'A refreshing finish' },
        { icon: pouch, title: '10g Pouch', detail: 'A single serving' },
        { icon: plant, title: 'Simple Recipe', detail: 'No areca nut or tobacco' },
      ].map(({icon, title, detail}) =>
        <li key={title} className="flex items-center justify-center">
          <svg aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor"
            strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
          <div><strong>{title}</strong><span>{detail}</span></div>
        </li>
      )}
    </ul>
  </div>
}

export function Seal() {
  return <svg className="seal" viewBox="0 0 128 128" aria-hidden="true">
    <circle cx="64" cy="64" r="63" fill="#113e32"/>
    <circle cx="64" cy="64" r="58" stroke="currentColor" fill="none"/>
    <path fill="none" id="circle" d="M64 64m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"/>
    <text fill="currentColor" fontSize="10.5" letterSpacing="2.5" fontWeight="600">
      <textPath href="#circle" startOffset="25%" textAnchor="middle">KHAJOOR MINTZ</textPath>
      <textPath href="#circle" startOffset="75%" textAnchor="middle">KARACHI</textPath>
    </text>
    <g transform="translate(35 35) scale(.9)" strokeWidth="1.7" stroke="currentColor" fill="none">{leaves}</g>
    <circle cx="18" cy="64" r="2" fill="currentColor"/><circle cx="110" cy="64" r="2" fill="currentColor"/>
  </svg>
}
