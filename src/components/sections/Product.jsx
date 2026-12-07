const features = [
  [
    "01",
    "Sense",
    "Sensor IoT membaca kondisi lingkungan dan komoditas secara berkelanjutan.",
  ],
  [
    "02",
    "Understand",
    "AI mengenali pola tidak wajar, risiko jamur, dan penurunan kualitas lebih dini.",
  ],
  [
    "03",
    "Act",
    "Notifikasi prioritas dan rekomendasi praktis membantu tim bertindak dengan percaya diri.",
  ],
];

export default function Product() {
  return (
    <section className="section product productStory" id="produk">
      <div className="productSticky">
        <div className="wrap productScene">
          <div className="sectionTop light">
          <p className="kicker">03 — Produk kami</p>
          <p className="sideCopy">
            One platform. Every storage. Total clarity.
          </p>
          </div>
          <h2 className="productIntroTitle">
          From field data
          <br />
          to <span>foresight.</span>
          </h2>
          <div className="productHead">
          <p>
            StoraSense bekerja tanpa henti di balik layar—menghubungkan
            perangkat, analitik, dan manusia dalam satu alur keputusan.
          </p>
          </div>
          <div className="productVisual">
          <div className="radar">
            <div className="ring r1" />
            <div className="ring r2" />
            <div className="ring r3" />
            <div className="core">
              <img
                src="/logo-storavest-color.png"
                alt=""
                className="coreLogo"
                width={36}
                height={36}
              />
              <strong>StoraSense</strong>
              <span>All systems normal</span>
            </div>
            <span className="signal s1">Humidity · 63%</span>
            <span className="signal s2">Temp · 27.4°C</span>
            <span className="signal s3">Risk · Low</span>
          </div>
          </div>
          <div className="featureGrid">
          {features.map(([n, title, copy], index) => (
            <article
              key={n}
              style={{
                "--feature-opacity": `var(--product-feature-${index + 1}, 0)`,
              }}
            >
              <span>{n}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
