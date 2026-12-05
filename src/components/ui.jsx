import { useReveal } from '../hooks.js';

export function Icon({ name, brand = false }) {
  return <i className={`${brand ? 'fa-brands' : 'fa-solid'} ${name}`} aria-hidden="true" />;
}

export function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useReveal();
  return <Tag ref={ref} className={`reveal ${className}`.trim()} {...rest}>{children}</Tag>;
}

export function Tags({ items }) {
  return <ul className="tags">{items.map(t => <li key={t}>{t}</li>)}</ul>;
}

/* Section with a sticky label column on the left and content on the right. */
export function Section({ id, index, label, title, sub, wide = false, alt = false, children }) {
  return (
    <section className={`section${alt ? ' alt' : ''}`} id={id}>
      <div className={`container ${wide ? 'section-stack' : 'section-split'}`}>
        <Reveal as="header" className="section-head">
          <p className="kicker"><span>{index}</span>{label}</p>
          <h2>{title}</h2>
          {sub && <p className="sub">{sub}</p>}
        </Reveal>
        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}
