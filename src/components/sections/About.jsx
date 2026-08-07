export default function About() {
  return (
    <section className="section about aboutStory" id="tentang">
      <div className="aboutSticky">
        <div className="aboutParticles" aria-hidden="true">
          {Array.from({ length: 14 }, (_, index) => <i key={index} />)}
        </div>
        <div className="wrap aboutScene">
          <div className="sectionTop">
            <p className="kicker">01 — Tentang kami</p>
            <p className="sideCopy">
              Teknologi yang memahami kondisi nyata di lapangan.
            </p>
          </div>
          <h2 className="aboutIntroTitle">
            Menjaga hasil kerja keras <span>petani Indonesia.</span>
          </h2>
          <div className="aboutGrid">
            <div className="aboutCopy">
              <p className="largeCopy">
                StoraVest menghubungkan setiap lumbung ke satu ekosistem
                cerdas—mengubah data kondisi penyimpanan menjadi keputusan yang
                jelas dan dapat ditindaklanjuti.
              </p>
              <p className="muted">
                Kami percaya hasil panen terbaik tidak berhenti di masa panen.
                Dengan visibilitas menyeluruh dan deteksi dini, kualitas tetap
                terjaga hingga tiba di tangan berikutnya.
              </p>
            </div>
          </div>
          <div className="stats">
            <div>
              <strong>24/7</strong>
              <span>Pemantauan real-time</span>
            </div>
            <div>
              <strong>1</strong>
              <span>Dasbor semua lumbung</span>
            </div>
            <div>
              <strong>AI</strong>
              <span>Deteksi anomali dini</span>
            </div>
            <div>
              <strong>360°</strong>
              <span>Pendampingan penuh</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
