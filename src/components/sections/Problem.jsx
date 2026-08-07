const problems = [
  [
    "01",
    "Terlambat mengetahui",
    "Jamur dan perubahan kualitas sering baru terlihat setelah kerusakan meluas.",
  ],
  [
    "02",
    "Data tersebar",
    "Banyak lumbung berarti banyak pengecekan manual dan tidak ada satu sumber informasi.",
  ],
  [
    "03",
    "Keputusan reaktif",
    "Tanpa data historis, tindakan bergantung pada perkiraan dan pengalaman semata.",
  ],
];

export default function Problem() {
  return (
    <section className="section problem problemStory" id="masalah">
      <div className="problemSticky">
        <svg
          className="problemWave"
          viewBox="0 0 1440 300"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path pathLength="1" d="M0 270C170 50 320 345 510 155S820 25 1005 165S1270 335 1440 270" />
          <path pathLength="1" d="M0 285C190 95 350 360 545 190S850 65 1040 195S1285 350 1440 285" />
          <path pathLength="1" d="M0 300C205 135 380 380 580 225S890 105 1075 225S1300 370 1440 300" />
        </svg>
        <div className="wrap problemScene">
          <div className="sectionTop">
            <p className="kicker">02 — Tantangan hari ini</p>
            <p className="sideCopy">
              Kerugian besar sering dimulai dari perubahan kecil yang tidak
              terlihat.
            </p>
          </div>
          <h2 className="problemIntroTitle">
            What you can&apos;t see
            <br />
            <span>can cost you.</span>
          </h2>
          <div className="problemHead">
            <p className="largeCopy">
              Penyimpanan hasil tani masih banyak bergantung pada inspeksi
              manual—sementara suhu, kelembapan, dan risiko kontaminasi terus
              berubah.
            </p>
          </div>
          <div className="problemGrid">
            {problems.map(([n, title, copy], index) => (
              <article
                key={n}
                style={{
                  "--card-opacity": `var(--problem-card-${index + 1}, 0)`,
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
