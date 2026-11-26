import { useI18n } from "../i18n/I18nProvider.jsx";

export default function Footer() {
  const { lang } = useI18n();
  const hi = lang === "hi";
  return <footer className="site-footer">
    <div className="footer-route" aria-hidden="true"><span>●</span><i/><span>✉</span><i/><span>●</span></div>
    <div className="footer-main"><div><b className="footer-brand">✦ मगटोरा डाकघर</b><p>{hi ? "डाक, गाँव और लोगों को जोड़ने वाला छोटा digital guide." : "A small digital guide connecting mail, villages and people."}</p></div><div className="footer-badge">INDIA POST<br/><small>SHAHJAHANPUR</small></div></div>
    <div className="footer-note">{hi ? "यह schematic field map scale के अनुसार नहीं है और GPS survey नहीं है। * वाली दूरी अनुमानित है; आधिकारिक उपयोग से पहले दूरी और spelling जाँचें।" : "This schematic field map is not to scale or a GPS survey. Distances marked * are approximate; verify distances and spelling before official use."}</div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Magtora B.O.</span><span>{hi ? "सुरक्षित डाक • सही मंज़िल" : "Safe mail • Right destination"}</span></div>
  </footer>;
}
