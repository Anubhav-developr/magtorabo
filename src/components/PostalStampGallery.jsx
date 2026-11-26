import PostalStamps from "./PostalStamps.jsx";

export default function PostalStampGallery() {
  return <aside className="postal-stamp-gallery" aria-label="Postal stamp collection">
    <div className="stamp-gallery-label">INDIA POST · PHILATELY</div>
    <h3>डाक टिकट संग्रह</h3>
    <p>हर टिकट, डाक की एक कहानी</p>
    <PostalStamps portraits />
  </aside>;
}
