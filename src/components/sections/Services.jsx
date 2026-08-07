const steps = [
  [
    "Discover",
    "Survei kebutuhan",
    "Kami memetakan karakter lumbung, komoditas, dan kebutuhan operasional Anda.",
  ],
  [
    "Deploy",
    "Instalasi perangkat",
    "Penempatan dan konfigurasi sensor dilakukan langsung oleh tim teknis kami.",
  ],
  [
    "Enable",
    "Aktivasi & pelatihan",
    "Dasbor diaktifkan dan tim Anda didampingi sampai siap menggunakannya.",
  ],
  [
    "Protect",
    "Pengawasan berkelanjutan",
    "Dukungan berlangganan tahunan dengan garansi total 3 bulan pertama.",
  ],
];

export default function Services() {
  return (
    <section className="section services" id="layanan" data-scroll-story>
      <div className="wrap">
        <div className="sectionTop">
          <p className="kicker">04 — Layanan kami</p>
          <p className="sideCopy">
            End-to-end, from first visit to everyday operation.
          </p>
        </div>
        <div className="serviceHead">
          <h2>
            We install.
            <br />
            You <span>stay in control.</span>
          </h2>
          <p className="largeCopy">
            Satu tim untuk seluruh perjalanan—dari survei lokasi hingga sistem
            beroperasi penuh.
          </p>
        </div>
        <div className="timeline">
          {steps.map(([tag, title, copy], i) => (
            <article key={tag}>
              <div className="stepNo">0{i + 1}</div>
              <div>
                <small>{tag}</small>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="warranty">
          <div>
            <span className="shield">✓</span>
            <div>
              <small>Our commitment</small>
              <strong>3 bulan garansi total</strong>
            </div>
          </div>
          <p>
            Perangkat, sistem, dan dukungan penuh tercakup di tiga bulan
            pertama.
          </p>
        </div>
      </div>
    </section>
  );
}
