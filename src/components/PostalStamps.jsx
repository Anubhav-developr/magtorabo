import { useI18n } from "../i18n/I18nProvider.jsx";

export default function PostalStamps({ portraits = false }) {
  const { lang } = useI18n();
  if (portraits) return <div className="postal-stamps portrait-stamps" aria-label={lang === "hi" ? "महात्मा गांधी और श्रीनिवास रामानुजन डाक टिकट" : "Mahatma Gandhi and Srinivasa Ramanujan postal stamps"}>
    <div className="portrait-stamp stamp-gandhi"><div className="portrait-stamp-head">भारत INDIA <b>25</b></div><img src="/assets/stamps/gandhi-reference.png" alt="Mahatma Gandhi postal stamp illustration" /><strong>महात्मा गांधी</strong><small>सत्य • सेवा • संदेश</small></div>
    <div className="portrait-stamp stamp-ramanujan"><div className="portrait-stamp-head">भारत INDIA <b>400</b></div><img src="/assets/stamps/ramanujan-reference.png" alt="Srinivasa Ramanujan postal stamp illustration" /><strong>श्रीनिवास रामानुजन</strong><small>गणित • प्रतिभा • भारत</small></div>
  </div>;
  return <div className="postal-stamps real-stamps" aria-label={lang === "hi" ? "भारत के डाक टिकट" : "Indian postal stamps"}>
    <div className="stamp stamp-image"><img src="/assets/stamps/india-post-airmail.png" alt="India Post 150 years airmail stamp" /></div>
    <div className="stamp stamp-image"><img src="/assets/stamps/india-post-exhibition.png" alt="India Post philatelic exhibition stamps" /></div>
  </div>;
}
