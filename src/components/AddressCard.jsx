import { useI18n } from "../i18n/I18nProvider.jsx";
import { MAPS_DIR_URL, MAPS_SEARCH_URL } from "../data/links.js";

export default function AddressCard() {
  const { t } = useI18n();
  return (
    <div className="address">
      <h3>📍 {t("title")}</h3>
      <p><b>{t("pin")}:</b> 242221</p>
      <p><b>{t("address")}:</b> {t("addressText")}</p>
      <div className="actions">
        <a href={MAPS_SEARCH_URL} target="_blank" rel="noopener noreferrer">{t("maps")}</a>
        <a href={MAPS_DIR_URL} target="_blank" rel="noopener noreferrer">{t("directions")}</a>
      </div>
      <div className="office-identity" aria-label="Office identity details">
        <div className="office-identity-head"><span>INDIA POST · OFFICE IDENTITY</span><b>OFFICIAL DETAILS</b></div>
        <div className="office-identity-grid">
          <div><small>Office ID</small><strong>31107007</strong></div>
          <div><small>Sub Division</small><strong>SDI South</strong></div>
          <div><small>DDO Office ID</small><strong>31360036</strong></div>
          <div><small>DDO Code</small><strong>30658093</strong></div>
          <div><small>SOL ID</small><strong>C1672</strong></div>
        </div>
      </div>
    </div>
  );
}
