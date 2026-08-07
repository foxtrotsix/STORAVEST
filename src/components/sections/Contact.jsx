export default function Contact() {
  return (
    <section className="contact" id="kontak">
      <div className="wrap contactGrid">
        <div>
          <p className="kicker">06 — Hubungi kami</p>
          <h2>
            Let&apos;s protect
            <br />
            what <span>matters.</span>
          </h2>
        </div>
        <div className="contactInfo">
          <p>
            Siap melihat lumbung Anda bekerja lebih cerdas? Ceritakan kebutuhan
            Anda kepada tim kami.
          </p>
          <a className="mail" href="mailto:hello@storavest.id">
            hello@storavest.id <span>↗</span>
          </a>
          <address>
            Jalan Teknik Kimia, Kampus ITS Sukolilo
            <br />
            Keputih, Sukolilo, Kota Surabaya
            <br />
            Jawa Timur 60111
          </address>
          <a
            className="mapLink"
            href="https://maps.google.com/?q=Jalan+Teknik+Kimia+Kampus+ITS+Sukolilo+Surabaya"
            target="_blank"
            rel="noreferrer"
          >
            Buka di Google Maps ↗
          </a>
        </div>
      </div>
    </section>
  );
}
