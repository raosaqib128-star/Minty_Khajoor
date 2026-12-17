import { useState } from 'react'
import { BriefcaseBusiness, Factory, GraduationCap, ListChecks, Recycle, Store, type LucideIcon } from 'lucide-react'

type Topic = { label: string, title: string, copy: string, Icon: LucideIcon }

const markets: Topic[] = [
  { label: 'Primary', title: 'Regular chaliya buyers', Icon: Store,
    copy: 'Adults aged 18–35 who regularly buy flavoured supari or chaliya and enjoy a firm chew.' },
  { label: 'Secondary', title: 'Ingredient-conscious buyers', Icon: ListChecks,
    copy: 'Adults who prefer to avoid areca nut or tobacco and want to see exactly what’s in the pouch.' },
  { label: 'Tertiary', title: 'Fruit snack buyers', Icon: GraduationCap,
    copy: 'Adult students and families looking for an affordable fruit snack in a small, sealed serving.' },
]
const goals: Topic[] = [
  { label: 'SDG 8', title: 'Decent Work and Economic Growth', Icon: BriefcaseBusiness,
    copy: 'Process local dates in Karachi while the three founders learn how to run a small business.' },
  { label: 'SDG 9', title: 'Industry, Innovation and Infrastructure', Icon: Factory,
    copy: 'Use small trial batches to compare how cutting, drying and coating change the bite of each piece.' },
  { label: 'SDG 12', title: 'Responsible Consumption and Production', Icon: Recycle,
    copy: 'List the ingredients, size batches to match demand and track unsold stock and packaging waste.' },
]

function Topics({ topics }: { topics: Topic[] }) {
  return <div className="grid md:grid-cols-3 gap-5">{topics.map(({Icon, label, title, copy}) =>
    <article className="topic" key={label}>
      <div className="flex items-center justify-between">
        <span className="kicker">{label}</span>
        <Icon size={30} strokeWidth={1.35} aria-hidden="true" />
      </div>
      <h3>{title}</h3><p>{copy}</p>
    </article>)}
  </div>
}

export function Market() {
  return <section id="market" className="pad">
    <div className="wrap">
      <div className="section-intro">
        <p className="eyebrow">Our market</p>
        <h2>Who might <em>try it?</em></h2>
        <p>We plan to test demand at IoBM, subject to approval. These three proposed customer groups still need validation.</p>
      </div>
      <Topics topics={markets} />
    </div>
  </section>
}

const prices = [
  ['15,000', 'Initial capital'], ['30', 'Retail per pouch'], ['25', 'Wholesale per pouch'],
  ['10g', 'Individual serving'], ['19', 'Estimated cost per pouch']
]
const targets = [
  ['8,100', 'Pouches sold'], ['≥45%', 'Surveyed buyers purchasing again at least twice a week'],
  ['≥20', 'Retail outlets'], ['~90 kg', 'Locally sourced dates'], ['100%', 'Batches passing weight, moisture and label checks']
]

function Stats({ items, currency = false }: { items: string[][], currency?: boolean }) {
  return <dl className="stats">
    {items.map(([value, name]) => <div key={name}>
      <dt>{name}</dt><dd>{currency && !value.endsWith('g') && <small>PKR </small>}{value}</dd>
    </div>)}
  </dl>
}

const projections = [
  { name: 'Pouches sold', quarterly: [900, 1500, 2400, 3300] },
  { name: 'Revenue', quarterly: [27000, 41250, 66000, 90750] },
  { name: 'Gross profit', quarterly: [9900, 12750, 20400, 28050] },
  { name: 'Profit before tax', quarterly: [3681.25, 4131.25, 12481.25, 18831.25] },
  { name: 'Closing cash', quarterly: [12100, 15450, 26850, 44300] },
]
const number = new Intl.NumberFormat('en-US')

function Projection() {
  const [metric, setMetric] = useState(1)
  const selected = projections[metric]
  return <div className="projection">
    <div>
      <h3>Year 1 Financial Projection</h3>
      <p>Choose a figure to see the quarterly forecast.</p>
      <div role="group" aria-label="Financial metric">
        {projections.map(({ name, quarterly }, index) => {
          // Cash is a balance at the end of the period. The other measures are flows.
          const value = name === 'Closing cash' ? quarterly[3] : quarterly.reduce((sum, n) => sum + n, 0)
          return <button key={name} type="button" onClick={() => setMetric(index)} aria-pressed={metric === index}>
            <span>{name}</span><strong>{index > 0 && 'PKR '}{number.format(value)}</strong>
          </button>
        })}
      </div>
    </div>
    <figure aria-live="polite" aria-atomic="true">
      <figcaption>{selected.name} by quarter {metric !== 0 && '(PKR)'}</figcaption>
      <div className="chart">
        {selected.quarterly.map((amount, i) =>
          <div className="column" key={i}>
            <span>Q{i+1}</span>
            <div className="bar" style={{ height: (amount / Math.max(...selected.quarterly) * 85) + '%' }}>
              <strong>{number.format(amount)}</strong>
            </div>
          </div>)}
      </div>
    </figure>
  </div>
}

export function Business() {
  return <section id="business" className="pad business">
    <div className="wrap">
      <div className="section-intro">
        <p className="eyebrow">The business plan</p>
        <h2>Our business <em>at a glance.</em></h2>
        <p>All prices and figures are proposals, estimates or projections from our business plan. We have no actual sales results to report.</p>
      </div>
      <Stats items={prices} currency/>
      <Projection />
      <p className="assumptions">The forecast assumes direct sales in Q1, then an equal split between retail and wholesale sales from Q2 onwards.</p>
    </div>
  </section>
}

export function Impact() {
  return <section id="impact" className="pad impact">
    <div className="wrap">
      <div className="section-intro">
        <p className="eyebrow">Our social impact</p>
        <h2>Plans for <em>local impact.</em></h2>
        <p>Three UN Sustainable Development Goals guide our plans for the pilot.</p>
      </div>
      <Topics topics={goals}/>
      <h3 className="text-center">Year 1 targets</h3>
      <Stats items={targets}/>
      <p className="text-center note">These are proposed goals. We plan to track them through sales records, voluntary surveys and batch checks.</p>
    </div>
  </section>
}

const members = [
  ['SB', 'Samia Baig', 'Product Development & Operations'],
  ['SRN', 'Syed Rizwan Nadeem', 'Finance, Sales & Supply Chain'],
  ['MAK', 'Muhammad Ayan Khan', 'Marketing, Packaging & Compliance'],
]

export function Team() {
  return <section className="pad team" id="team">
    <div className="wrap">
      <div className="section-intro">
        <p className="eyebrow">The founders</p>
        <h2>Meet <em>our team.</em></h2>
        <p>Three IoBM undergraduates in Karachi, each leading one part of the project.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-5">
        {members.map(([initials, name, role]) =>
          <article key={initials} className="profile">
            <div className="monogram" aria-hidden="true">{initials}</div>
            <h3>{name}</h3><p>{role}</p>
          </article>)}
      </div>
    </div>
  </section>
}
