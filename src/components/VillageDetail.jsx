import { G } from "../data/villages.js";

export default function VillageDetail({ village: v }) {
  if (!v) {
    return (
      <section className="card detail" id="detail" aria-live="polite">
        <div className="detail-empty">
          <div className="detail-empty-top">
            <span className="detail-kicker">INDIA POST · MAGTORA</span>
            <span className="detail-pin">242221</span>
          </div>
          <div className="detail-route-art" aria-hidden="true">
            <span className="route-node route-home">⌂</span>
            <i className="route-line" />
            <span className="route-envelope">✉</span>
            <i className="route-line route-line-last" />
            <span className="route-node route-post">✓</span>
          </div>
          <h3>मगटोरा डाक सेवा</h3>
          <p>नक्शे या सूची से कोई गाँव चुनें—उसका रास्ता, दिशा और दूरी यहाँ दिखेगी।</p>
          <div className="detail-facts">
            <div><b>11</b><small>गाँव जुड़े हैं</small></div>
            <div><b>10–2</b><small>सेवा समय</small></div>
            <div><b>3</b><small>मुख्य दिशाएँ</small></div>
          </div>
          <div className="detail-hint">← गाँव चुनने के लिए map marker या दाईं सूची पर क्लिक करें</div>
        </div>
      </section>
    );
  }
  const gr = G[v.g];
  return (
    <section className="card detail" id="detail" aria-live="polite">
      <div className="dh">
        <div>
          <h3>{v.n}</h3>
          <span className="badge" style={{ background: gr[1] }}>{gr[0]} दिशा</span>
        </div>
        <div className="dist">
          <b>{v.d === null ? "–" : v.d}</b>
          <small>{v.d === null ? "दूरी अपुष्ट" : "km मगटोरा से" + (v.a ? " (अनुमानित)" : "")}</small>
        </div>
      </div>
      <span className="chip">🛣️ {v.s}</span>
      <ol className="steps">
        {v.st.map((s, i) => <li key={i}>{s}</li>)}
      </ol>
      {v.a ? <div className="warn">* नोटबुक के जुड़े हुए खंडों से निकाली गई दूरी।</div> : null}
    </section>
  );
}
