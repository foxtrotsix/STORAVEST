"use client";

import { useRef, useState } from "react";

export default function Hero() {
  const video = useRef(null);
  const [playing, setPlaying] = useState(true);
  const toggleVideo = () => {
    playing ? video.current.pause() : video.current.play();
    setPlaying(!playing);
  };
  return (
    <section className="hero" id="top" data-scroll-story>
      {/* <video ref={video} autoPlay muted loop playsInline aria-hidden="true">
        <source src="/hero.mp4" type="video/mp4" />
      </video>*/}
      <img src="/bg.jpeg" alt="" aria-hidden="true" className="heroBg" />
      <div className="heroShade" />
      <div className="heroGrid" aria-hidden="true" />
      <div className="wrap heroInner">
        <div className="heroCopy">
          <p className="eyebrow">
            <span /> Intelligent post-harvest ecosystem
          </p>
          <h1>
            Protect every grain.
            <br />
            <em>Preserve every gain.</em>
          </h1>
          <p className="intro">
            Sistem AI dan IoT terintegrasi untuk memantau seluruh lumbung,
            mendeteksi risiko lebih dini, dan memberi rekomendasi tepat saat
            dibutuhkan.
          </p>
          <div className="actions">
            <a className="button primary" href="#kontak">
              Jadwalkan konsultasi <span>↗</span>
            </a>
            <a className="textLink" href="#produk">
              Jelajahi teknologi <span>↓</span>
            </a>
          </div>
        </div>
        <div className="liveCard">
          <div>
            <span className="liveDot" /> Live monitoring
          </div>
          <strong>24/7</strong>
          <small>Always on. Always aware.</small>
        </div>
      </div>
      <button
        className="videoToggle"
        onClick={toggleVideo}
        aria-label={playing ? "Jeda video" : "Putar video"}
      >
        {playing ? "Ⅱ" : "▶"}
      </button>
      <div className="heroFoot wrap">
        <span>Surabaya, Indonesia</span>
        <span>Scroll to discover</span>
      </div>
    </section>
  );
}
