import Link from "next/link";

const pillars = [
  { title: "ATLAS BUSINESS", text: "Business profiles, digital storefronts, products, customers and orders." },
  { title: "ATLAS AI", text: "A future AI employee layer for customer conversations and approved workflows." },
  { title: "ATLAS IDENTITY", text: "A careful, auditable approach to business identity and verification." },
  { title: "ATLAS CONNECT", text: "A planned integration layer for payments, messaging and logistics providers." }
];

export default function HomePage() {
  return <div className="shell">
    <header className="topbar"><Link className="brand" href="/">ATLAS</Link><span className="badge">FOUNDATION BUILD · NIGERIA PILOT</span></header>
    <main><p className="eyebrow">Universal AI Business Infrastructure</p><h1>One connected foundation for business.</h1>
      <p className="lead">ATLAS is being built as a modular platform that helps businesses establish their digital presence, manage commerce and progressively automate operations. The first controlled pilot is being designed for Nigeria, with international expansion in the architecture.</p>
      <section className="cards" aria-label="ATLAS product pillars">{pillars.map(p => <article className="card" key={p.title}><h2>{p.title}</h2><p>{p.text}</p></article>)}</section>
    </main><footer>ATLAS · Early foundation build · Not yet open for business registration or transactions.</footer>
  </div>;
}
