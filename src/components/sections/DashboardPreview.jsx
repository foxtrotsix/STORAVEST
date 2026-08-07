export default function DashboardPreview() {
  return (
    <section className="dashboardSection" id="dashboard">
      <div className="wrap">
        <div className="dashboardCopy">
          <p className="kicker">Command center</p>
          <h2>
            Semua lumbung.
            <br />
            <span>Satu pandangan.</span>
          </h2>
          <p>
            Lihat kondisi, prioritas, dan tren tanpa berpindah sistem. Informasi
            penting tampil lebih dulu agar tim tahu apa yang harus dilakukan.
          </p>
        </div>
        <div className="dashboard" aria-label="Pratinjau dasbor StoraVest">
          <aside>
            <b>
              <i />
              SV
            </b>
            <span className="active">⌂</span>
            <span>⌁</span>
            <span>!</span>
            <span>⌄</span>
          </aside>
          <div className="dashMain">
            <div className="dashTop">
              <div>
                <small>OVERVIEW</small>
                <strong>Good morning, Budi</strong>
              </div>
              <span>Last sync · just now</span>
            </div>
            <div className="dashStats">
              <article>
                <small>Total lumbung</small>
                <strong><span data-counter="08">08</span></strong>
                <em>Semua aktif</em>
              </article>
              <article>
                <small>Kondisi optimal</small>
                <strong><span data-counter="87">87</span>%</strong>
                <em>↑ 4.2%</em>
              </article>
              <article className="alertStat">
                <small>Perlu perhatian</small>
                <strong><span data-counter="02">02</span></strong>
                <em>Check now</em>
              </article>
            </div>
            <div className="dashGrid">
              <article className="chart">
                <div>
                  <b>Environment trend</b>
                  <small>24 jam terakhir</small>
                </div>
                <div className="chartBars">
                  {[42, 48, 44, 61, 58, 72, 65, 82, 76, 88, 81, 92].map(
                    (h, i) => (
                      <i key={i} style={{ "--bar-height": `${h}%` }} />
                    ),
                  )}
                </div>
                <div className="chartLabels">
                  <span>00:00</span>
                  <span>12:00</span>
                  <span>Now</span>
                </div>
              </article>
              <article className="storage">
                <b>Status lumbung</b>
                <div>
                  <i className="ok" />
                  <span>
                    <strong>Lumbung A-01</strong>
                    <small>Optimal · 27.4°C</small>
                  </span>
                  <em>63%</em>
                </div>
                <div>
                  <i className="warn" />
                  <span>
                    <strong>Lumbung B-04</strong>
                    <small>Kelembapan tinggi</small>
                  </span>
                  <em>78%</em>
                </div>
                <div>
                  <i className="ok" />
                  <span>
                    <strong>Lumbung C-02</strong>
                    <small>Optimal · 26.9°C</small>
                  </span>
                  <em>61%</em>
                </div>
              </article>
            </div>
          </div>
        </div>
        <p className="previewNote">
          Visualisasi contoh. Data aktual akan menyesuaikan sensor dan
          konfigurasi lumbung.
        </p>
      </div>
    </section>
  );
}
