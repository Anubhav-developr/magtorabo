import { useEffect, useState } from "react";
import { useI18n } from "../i18n/I18nProvider.jsx";

const getIndiaDateDigits = () => new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata", day: "2-digit", month: "2-digit", year: "numeric"
}).format(new Date()).replaceAll("/", "").split("");

export default function ShikayatChequeCard({ onOpenComplaint }) {
  const { lang } = useI18n();
  const hi = lang === "hi";
  const [digits, setDigits] = useState(getIndiaDateDigits);
  useEffect(() => {
    const timer = window.setInterval(() => setDigits(getIndiaDateDigits()), 60 * 1000);
    return () => window.clearInterval(timer);
  }, []);
  return <section className="cq-wrapper" aria-label={hi ? "शिकायत पुस्तिका" : "Complaint Book"}>
    <div className="cq-leaf">
      <svg className="cq-watermark-svg" viewBox="0 0 900 320" aria-hidden="true"><g fill="none" stroke="currentColor" opacity=".12"><circle cx="450" cy="160" r="125"/><circle cx="450" cy="160" r="96"/><ellipse cx="450" cy="160" rx="195" ry="75" transform="rotate(25 450 160)"/><ellipse cx="450" cy="160" rx="195" ry="75" transform="rotate(-25 450 160)"/></g></svg>
      <div className="cq-top-row"><div className="cq-brand"><div className="cq-ip-emblem"><b>भारतीय डाक</b><span>✦</span><small>India Post</small></div><div><span className="cq-sub-hindi">डाक घर बचत बैंक • MAGTORA BO (242221)</span><h2 className="cq-bank-title">POST OFFICE SAVINGS BANK</h2></div></div><div className="cq-date-area"><div className="cq-date-boxes">{digits.map((d, i) => <span className="cq-d-box" key={i}>{d}</span>)}</div><div className="cq-date-labels"><span>D</span><span>D</span><span>M</span><span>M</span><span>Y</span><span>Y</span><span>Y</span><span>Y</span></div></div></div>
      <div className="cq-body-band"><div className="cq-line-row"><b className="cq-field-label">Pay</b><strong>आपकी आवाज़ महत्वपूर्ण है</strong><span>या धारक को or Bearer</span></div><div className="cq-line-row cq-rupees-row"><b className="cq-field-label">रुपये Rupees</b><h3>📝 {hi ? "शिकायत पुस्तिका" : "Complaint Book"}</h3><div className="cq-rupee-box">₹ <b>निःशुल्क सेवा</b></div></div><div className="cq-line-row cq-desc-row"><span>{hi ? "समस्या, वित्तीय शिकायत या डाक संबंधी जानकारी दर्ज करें।" : "Report a financial or mail-related concern."}</span><b>अदा करें ।</b></div><div className="cq-action-strip"><span className="cq-ac-tag">A/c No.</span><button type="button" className="cq-submit-bar" onClick={onOpenComplaint}>✍️ <span>{hi ? "शिकायत दर्ज करें" : "Register a complaint"}</span><b>→</b></button></div><div className="cq-meta-row"><b>242221　0001　MAGTORA</b><span>PS/34C • शाखा डाकघर मगटोरा</span></div></div><div className="cq-micr-band">⑆ 242221 ⑆　000154000　⑈ 001234 ⑈　10</div>
    </div>
  </section>;
}
