"use client";

import { useEffect, useState } from "react";

const items = [
  [
    "Apa saja yang dapat dipantau StoraVest?",
    "Sistem dapat memantau parameter lingkungan seperti suhu dan kelembapan serta indikator lain sesuai jenis komoditas dan konfigurasi sensor.",
  ],
  [
    "Apakah bisa memantau beberapa lumbung sekaligus?",
    "Bisa. Seluruh lokasi tampil dalam satu dasbor sehingga kondisi dan peringatan setiap lumbung dapat dibandingkan dengan cepat.",
  ],
  [
    "Bagaimana proses pemasangannya?",
    "Tim kami melakukan survei, menentukan titik sensor, memasang perangkat, mengaktifkan sistem, dan mendampingi tim Anda sampai siap menggunakan dasbor.",
  ],
  [
    "Bagaimana sistem langganannya?",
    "StoraVest menggunakan subscription tahunan yang mencakup akses sistem, pemantauan, pemeliharaan, dan dukungan sesuai paket yang dipilih.",
  ],
  [
    "Apa yang termasuk garansi tiga bulan?",
    "Tiga bulan pertama mencakup garansi total untuk perangkat, sistem, dan dukungan instalasi sesuai ketentuan layanan.",
  ],
  [
    "Apa yang terjadi saat anomali terdeteksi?",
    "Sistem mengirimkan peringatan, menunjukkan lokasi dan parameter terkait, lalu memberikan rekomendasi tindakan awal kepada pengguna.",
  ],
];

export default function FAQ() {
  const [open, setOpen] = useState(-1);
  useEffect(() => {
    const syncWithScroll = (event) => setOpen(event.detail);
    addEventListener("faq-scroll", syncWithScroll);
    return () => removeEventListener("faq-scroll", syncWithScroll);
  }, []);
  return (
    <section className="section faq faqStory" id="faq">
      <div className="wrap faqGrid">
        <div>
          <p className="kicker">05 — FAQ</p>
          <h2>
            Questions,
            <br />
            <span>answered.</span>
          </h2>
          <p className="muted">
            Masih punya pertanyaan? Hubungi tim kami untuk membahas kebutuhan
            lumbung Anda.
          </p>
        </div>
        <div className="accordion">
          {items.map(([question, answer], i) => (
            <article className={open === i ? "open" : ""} key={question}>
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
              >
                <span>{question}</span>
                <i>{open === i ? "−" : "+"}</i>
              </button>
              <div>
                <p>{answer}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
