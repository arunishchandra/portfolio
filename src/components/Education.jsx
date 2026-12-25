import { education, achievements } from '../data/portfolio.js';

export default function Education() {
  return (
    <section className="wrap">
      <h2>Education and certificates</h2>
      {education.map((e) => (
        <div className="row" key={e.title}>
          <h3>{e.years}</h3>
          <p><strong>{e.title}</strong><br />{e.place}</p>
        </div>
      ))}
      <ul>{achievements.map((a) => <li key={a}>{a}</li>)}</ul>
    </section>
  );
}
