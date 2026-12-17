import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ClipboardList, CookingPot, Heater, Leaf, PackageCheck, Plus, Slice, X } from 'lucide-react'
import { Seal } from './Artwork'
import { tagline } from './Site'

export function Story() {
  return <section id="about" className="story pad">
    <div className="wrap split">
      <div className="still-life">
        <img src="./images/ingredients.webp" alt="Dried dates in a brass bowl with mint and finely diced dates" loading="lazy" width="1448" height="1086"/>
        <Seal />
      </div>
      <div>
        <p className="eyebrow">About Khajoor Mintz</p>
        <h2>Our <em>story.</em></h2>
        <p>In Pakistan, a plate of dates is a familiar way to welcome a guest. We wondered how that same fruit might taste with a firmer bite and a cool mint finish.</p>
        <p>We’re three undergraduates at the Institute of Business Management (IoBM) in Karachi. Our idea is to cut locally grown dried dates into small pieces, coat them with mint and pack them in a single 10g serving.</p>
        <h3>Why Khajoor Mintz?</h3>
        <p>We want to offer adults who enjoy the chew of chaliya a fruit-based alternative. The proposed recipe leaves out areca nut and tobacco. A clear window would show the pieces inside, with every ingredient listed on the pouch.</p>
        <a href="#process" className="text-link">Explore our process <ArrowRight size={18}/></a>
      </div>
    </div>
  </section>
}

const products = [
  {
    title: 'Khajoor Mintz Original', photo: './images/hero.webp',
    alt: 'Original green sachet with a clear window of diced dates',
    price: '30', unit: 'Proposed retail per pouch',
    copy: '10g of mint-flavoured dried dates, cut into firm pieces about 3–4 mm across.',
    action: 'View pouch label',
  },
  {
    title: 'Retail Counter Display Box', photo: './images/box.webp',
    alt: 'A proposed counter display carton filled with individual Khajoor Mintz pouches',
    price: '500', unit: 'Proposed wholesale per box',
    copy: '20 individually sealed 10g pouches of Original for the shop counter, at PKR 25 per pouch.',
    action: 'View box details',
  },
]

function PackDetails({ index, close }: { index: number, close: () => void }) {
  const modal = useRef<HTMLDialogElement>(null)
  const item = products[index]
  useEffect(() => {
    const dialog = modal.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={modal} aria-labelledby="dialog-title" onCancel={close}
    onClick={event => { if (event.target === modal.current) close() }}>
    <div className="detail-inner">
      <button className="dismiss" type="button" aria-label="Close details" onClick={close}><X size={20}/></button>
      <img className="detail-photo" src={item.photo} alt={item.alt} />
      {index === 0
        ? <div className="label-wrap">
          <div className="brand-label">
            <img src="./palm.svg" width={40} height={43} alt=""/>
            <h2 id="dialog-title">Khajoor Mintz</h2>
            <strong>Original · Mint Flavoured Dates</strong>
            <p lang="ur-Latn">{tagline}</p>
            <hr/>
            <h3>Proposed ingredients</h3>
            Dried dates, food-grade mint and botanical flavourings, natural glaze.
            <hr/>
            <b>Net weight 10g</b>
          </div>
          <p className="note">Concept label only. The recipe, shelf life and labelling requirements still need verification.</p>
        </div>
        : <div className="box-details">
          <p className="eyebrow">Phase two</p>
          <h2 id="dialog-title">{item.title}</h2>
          <p>We plan to offer this display to shops after the initial direct sales trial.</p>
          <dl>{[['Contents','20 × 10g'],['Wholesale per box','PKR 500'],['Wholesale per pouch','PKR 25'],['Retail per pouch','PKR 30'],['Retailer gross profit*','PKR 100']].map(([k,v]) =>
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <p className="note">*Estimate if a retailer sells all 20 pouches at the proposed price.</p>
        </div>}
    </div>
  </dialog>
}

export function Products() {
  const [selected, setSelected] = useState<number | null>(null)
  return <section id="product" className="pad products">
    <div className="wrap">
      <div className="section-intro">
        <p className="eyebrow">Our product</p>
        <h2>One flavour, <em>two formats.</em></h2>
        <p>Our packaging concepts for a first taste and for the retail counter.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-7">
        {products.map((item, index) => <article className="product-card" key={item.title}>
          <div className="product-photo">
            <img src={item.photo} alt={item.alt} loading="lazy" width={index ? 1448 : 1402} height={index ? 1086 : 1122}/>
          </div>
          <div className="product-copy">
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
            <div className="product-foot">
              <div><strong>PKR {item.price}</strong><small>{item.unit}</small></div>
              <button type="button" aria-haspopup="dialog" onClick={() => setSelected(index)} className="text-link">
                {item.action}<Plus size={17}/>
              </button>
            </div>
          </div>
        </article>)}
      </div>
      <p className="future"><Leaf size={18}/> <span><b>Elaichi-Mint</b> and <b>Saunf-Rose</b> are ideas for future flavours. Neither is confirmed.</span></p>
    </div>
    {selected !== null && <PackDetails index={selected} close={() => setSelected(null)} />}
  </section>
}

const process = [
  { Icon: Leaf, title: 'Date Selection', body: 'Inspect the dried dates, set aside unsuitable fruit and wash the selected dates.' },
  { Icon: Slice, title: 'Preparation', body: 'Remove the pits and cut the fruit into even pieces about 3–4 mm across.' },
  { Icon: Heater, title: 'Controlled Drying', body: 'Dry the pieces under controlled heat and test the moisture level for a firm bite.' },
  { Icon: CookingPot, title: 'Mint Coating', body: 'Measure the food-grade mint, botanical flavourings and glaze. Coat the pieces evenly.' },
  { Icon: PackageCheck, title: 'Weighing & Packaging', body: 'Weigh each 10g serving, heat-seal the pouch and add the batch code and verified dates.' },
]

export function Process() {
  return <section id="process" className="pad process">
    <div className="wrap">
      <div className="section-intro">
        <p className="eyebrow">Our planned process</p>
        <h2>How it’s <em>made.</em></h2>
      </div>
      <ol>{process.map(({ Icon, title, body }, index) =>
        <li key={title}>
          <div className="step-icon"><Icon size={37} strokeWidth={1.25}/><span>0{index+1}</span></div>
          <div><h3>{title}</h3><p>{body}</p></div>
        </li>)}</ol>
      <div className="checks"><ClipboardList size={22}/><p>Before launch, we need to test production yield, storage conditions and shelf life, and confirm licensing, labelling and campus permissions.</p></div>
    </div>
  </section>
}
