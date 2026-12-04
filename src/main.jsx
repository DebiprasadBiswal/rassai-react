import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const company = 'https://www.linkedin.com/company/145479943/';
const services = [
  ['01', 'Dedicated development teams', 'Extend your engineering capacity with remote developers and flexible staff augmentation aligned to your business needs.'],
  ['02', 'Custom software development', 'Build web applications, enterprise workflows and business platforms tailored to your requirements.'],
  ['03', 'Modernization & integration', 'Modernize legacy applications, integrate APIs and improve existing database-driven systems.'],
  ['04', 'SaaS & product engineering', 'Turn your product vision into scalable, maintainable software, from discovery through delivery.'],
  ['05', 'IT consultancy', 'Make informed technology decisions with practical architecture, planning and delivery support.'],
  ['06', 'Application support', 'Maintain and improve your applications through ongoing technical collaboration.'],
];
const models = [
  ['B2B software delivery', 'Bring in a reliable technology partner for custom software, product engineering, application modernization and long-term delivery.'],
  ['W-2 IT staffing', 'Add skilled technical talent with an engagement model aligned to your workforce, project timeline and hiring needs.'],
  ['C2C consulting partnerships', 'Collaborate on specialist engineering, implementation and support work with clear scope, communication and delivery ownership.'],
];
const people = [
  { name: 'Nisha Pathak', initial: 'NP', photo: '/nisha.JPG', link: 'https://www.linkedin.com/in/nisha-pathak-6255a2450/' },
  { name: 'Ganesh Pradhan', initial: 'GP', photo: '/Ganesh.JPG', link: 'https://www.linkedin.com/in/ganesh-pradhan-8a490b451/' },
];
const clients = [
  { name: 'E-Chatashali', industry: 'Education technology', logo: '/client-echatashali.png', site: 'https://echatashali.com/' },
  { name: 'Pinnacle Achievers Academy', industry: 'Education', logo: '/client-pinnacle.png', site: 'https://pinnacleachieversacademy.com/' },
  { name: 'Shree Sai Gurukul', industry: 'Education', logo: '/client-shreesai.jpg', site: 'https://shreesaigurukul.com/' },
];

function Founder({ person }) {
  const [failed, setFailed] = useState(false);
  return <article className="founder">
    <div className="portrait">{failed ? <span>{person.initial}</span> : <img src={person.photo} alt={person.name} loading="lazy" onError={() => setFailed(true)} />}</div>
    <div><h3>{person.name}</h3><p>Co-founder</p><a href={person.link} target="_blank" rel="noreferrer">LinkedIn profile ↗</a></div>
  </article>;
}

function ClientCard({ client, duplicate }) {
  return <a className="client-card" href={client.site} target="_blank" rel="noreferrer" aria-label={'Visit ' + client.name} aria-hidden={duplicate || undefined} tabIndex={duplicate ? -1 : undefined}>
    <span className="client-mark"><img src={client.logo} alt={duplicate ? '' : client.name + ' logo'} loading="lazy" /></span>
    <span className="client-copy"><strong>{client.name}</strong><small>{client.industry}</small></span>
  </a>;
}

function App() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = Array.from(data.entries()).map(([key, value]) => key + ': ' + value).join('\n');
    window.location.href = 'mailto:support@rassaisoftware.com?subject=' + encodeURIComponent('Business enquiry — ' + data.get('Company')) + '&body=' + encodeURIComponent(body);
    setSent(true);
  }

  return <>
    <header><div className="nav wrap">
      <a href="#home" aria-label="Rassai home"><img className="logo" src="/logo.png" alt="Rassai Software and Consultancy" /></a>
      <button className="menu" aria-label="Toggle navigation" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button>
      <nav className={menu ? 'open' : ''}>
        {[['Services', 'services'], ['Engagements', 'engagements'], ['Clients', 'clients'], ['About', 'about'], ['Leadership', 'team']].map(([title, id]) => <a key={id} href={'#' + id} onClick={() => setMenu(false)}>{title}</a>)}
        <a className="btn small" href="#contact" onClick={() => setMenu(false)}>Let's talk ↗</a>
      </nav>
    </div></header>

    <main id="home">
      <section className="hero"><div className="wrap hero-grid">
        <div>
          <div className="eyebrow"><i /> INDIA-BASED · GLOBAL DELIVERY</div>
          <h1>Build better.<br />Scale smarter.<br /><em>Partner with Rassai.</em></h1>
          <p>Software engineering and IT consultancy for ambitious businesses. Build your next product, extend your development team, and move forward with a technology partner invested in your success.</p>
          <div className="actions"><a className="btn" href="#contact">Discuss your project ↗</a><a className="btn outline" href="#clients">Explore our work ↓</a></div>
          <div className="hero-note">B2B partnerships · W-2 staffing · C2C consulting · Product development</div>
        </div>
        <div className="hero-art" aria-label="Technology delivery capabilities">
          <div className="orbit o1" /><div className="orbit o2" /><div className="core"><span>R<span className="orange">.</span></span><small>YOUR TECHNOLOGY PARTNER</small></div>
          <div className="float f1"><b>01 / ENGINEER</b><span>Build with purpose</span><div className="mini-bars"><i /><i /><i /></div></div>
          <div className="float f2"><b>02 / CONNECT</b><span>Teams without borders</span><div className="dots">● — ● — ●</div></div>
          <div className="float f3"><b>03 / DELIVER</b><span>From idea to impact</span></div>
        </div>
      </div></section>

      <section className="strip"><div className="wrap strip-inner"><span>BUILT FOR BUSINESS</span><b>Technology companies</b><b>Startups & SaaS</b><b>Enterprises</b><b>Education</b></div></section>

      <section id="services" className="section wrap">
        <div className="section-head"><div><div className="kicker">01 / WHAT WE DO</div><h2>Expertise that moves<br />your business forward.</h2></div><p>Flexible engagement models for businesses seeking a reliable technology partner, whether you need a single developer or a complete product solution.</p></div>
        <div className="cards">{services.map(([number, title, description]) => <article className="service" key={number}><span className="num">{number} /</span><h3>{title}</h3><p>{description}</p><a href="#contact" aria-label={'Enquire about ' + title}>Discuss service ↗</a></article>)}</div>
      </section>

      <section id="engagements" className="engagements section"><div className="wrap">
        <div className="section-head"><div><div className="kicker">02 / HOW WE PARTNER</div><h2>Engagements that fit<br />how IT teams build.</h2></div><p>Rassai supports companies looking for practical B2B software services, W-2 technical staffing and C2C consulting partnerships. We align the people, scope and communication model to your goals.</p></div>
        <div className="model-grid">{models.map(([title, description], index) => <article className="model-card" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p><a href="#contact">Talk about this model ↗</a></article>)}</div>
      </div></section>

      <section id="work" className="work section"><div className="wrap work-grid">
        <div><div className="kicker">03 / FEATURED CLIENT PROJECT</div><h2>Technology for the<br />next generation of education.</h2><p>We are working with <strong>E-Chatashali</strong> to develop a school management application designed to simplify school operations and bring everyday academic and administrative workflows into a digital platform.</p><span className="tag">In development</span><div className="actions"><a className="btn" href="https://echatashali.com/" target="_blank" rel="noreferrer">Visit E-Chatashali ↗</a></div></div>
        <div className="mock"><div className="mock-top"><span>● ● ●</span><b>E-Chatashali</b><span>School platform</span></div><div className="mock-body"><aside>e<span>Chatashali</span><hr /> Overview<br /> Students<br /> Academics<br /> Administration</aside><div className="mock-main"><small>SCHOOL MANAGEMENT</small><h3>One connected school.</h3><div className="mock-cards"><div>Student records</div><div>School operations</div></div><div className="mock-chart"><i /><i /><i /><i /><i /><i /><i /></div><small>Illustrative product concept</small></div></div></div>
      </div></section>

      <section id="clients" className="clients section wrap">
        <div className="section-head"><div><div className="kicker">04 / TRUSTED COLLABORATIONS</div><h2>Built alongside<br />growing organisations.</h2></div><p>We are proud to support organisations turning their ideas into useful digital experiences. Select a client logo to visit their website.</p></div>
        <div className="client-viewport" aria-label="Client websites"><div className="client-track">
          {[0, 1, 2, 3].map(group => <div className="client-set" key={group}>{clients.map(client => <ClientCard client={client} duplicate={group > 0} key={group + '-' + client.name} />)}</div>)}
        </div></div>
        <p className="client-note">The carousel pauses when you hover over or tab into it.</p>
      </section>

      <section id="about" className="section wrap">
        <div className="section-head"><div><div className="kicker">05 / WHY RASSAI</div><h2>More than outsourcing.<br />A long-term partnership.</h2></div><p>Based in Odisha, India, we aim to connect businesses around the world with practical software engineering and collaborative consultancy.</p></div>
        <div className="pillars">{[['01', 'Understand', 'We start with your goals, requirements and delivery expectations.'], ['02', 'Align', 'We define the engagement, scope and communication approach together.'], ['03', 'Build', 'We work iteratively with clear progress and feedback.'], ['04', 'Evolve', 'We help you plan the next stage of your technology journey.']].map(([number, title, description]) => <div key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></div>)}</div>
        <div className="tech"><b>Technology focus</b><span>React</span><span>.NET</span><span>Web APIs</span><span>SQL</span><span>Cloud applications</span></div>
      </section>

      <section id="team" className="team section"><div className="wrap"><div className="kicker">06 / OUR LEADERSHIP</div><h2>Meet our co-founders.</h2><p>Building a company focused on technology, collaboration and meaningful business relationships.</p><div className="founders">{people.map(person => <Founder key={person.name} person={person} />)}</div></div></section>

      <section id="contact" className="contact section"><div className="wrap contact-grid">
        <div><div className="kicker">07 / START A CONVERSATION</div><h2>Let's build<br />something together.</h2><p>Looking for a B2B software partner, W-2 technical staffing, C2C consulting support, dedicated engineers or a custom software solution? Tell us what your business needs.</p><div className="details"><a href="mailto:support@rassaisoftware.com">support@rassaisoftware.com</a><a href="tel:+919658155399">+91 96581 55399</a><p>Main office: 007, Lingapada, Soro, Balasore, Odisha, India</p><a href="https://wa.me/919658155399" target="_blank" rel="noreferrer">Chat on WhatsApp ↗</a><a href={company} target="_blank" rel="noreferrer">Company LinkedIn ↗</a></div></div>
        <form onSubmit={submit}><h3>Tell us about your business</h3><div className="form-row"><label>Your name<input name="Name" required placeholder="Full name" /></label><label>Company<input name="Company" required placeholder="Company name" /></label></div><label>Business email<input name="Email" type="email" required placeholder="you@company.com" /></label><label>I'm interested in<select name="Service" required><option value="">Select a service</option>{services.map(service => <option key={service[0]}>{service[1]}</option>)}<option>B2B software delivery</option><option>W-2 IT staffing</option><option>C2C consulting partnership</option><option>Other partnership</option></select></label><label>Project requirements<textarea name="Requirements" rows="4" required placeholder="Tell us about your goals, timeline or team needs…" /></label><button className="btn" type="submit">Prepare business enquiry ↗</button><small>Opens your email application with your enquiry. No data is stored on this website.</small>{sent && <p role="status">Your email draft has been requested. Please send it from your email application.</p>}</form>
      </div></section>
    </main>

    <footer><div className="wrap foot"><img src="/logo.png" alt="Rassai" /><span>© {new Date().getFullYear()} Rassai Software and Consultancy.</span><a href={company} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="#home">Back to top ↑</a></div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
