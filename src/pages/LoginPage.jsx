export default function LoginPage() {
  return (
    <main className="loginPage">
      <section className="loginBrand">
        <a className="brand" href="/">
          <i />
          StoraVest
        </a>
        <div>
          <p className="eyebrow">
            <span /> Intelligent storage ecosystem
          </p>
          <h1>
            Know sooner.
            <br />
            <em>Act smarter.</em>
          </h1>
          <p>Pemantauan seluruh lumbung dalam satu ruang kendali.</p>
        </div>
        <small>© 2026 StoraVest · Surabaya, Indonesia</small>
      </section>
      <section className="loginForm">
        <div>
          <a className="back" href="/">
            ← Kembali ke beranda
          </a>
          <p className="kicker">Secure client portal</p>
          <h2>Selamat datang kembali.</h2>
          <p>Masuk untuk memantau kondisi dan mengelola lumbung Anda.</p>
          <form>
            <label>
              Email
              <input
                type="email"
                name="email"
                placeholder="nama@perusahaan.com"
                autoComplete="email"
                required
              />
            </label>
            <label>
              Kata sandi
              <input
                type="password"
                name="password"
                placeholder="Masukkan kata sandi"
                autoComplete="current-password"
                required
              />
            </label>
            <div className="formRow">
              <label>
                <input type="checkbox" name="remember" /> Ingat saya
              </label>
              <a href="mailto:hello@storavest.id?subject=Bantuan akses akun">
                Lupa kata sandi?
              </a>
            </div>
            <button type="button">
              Masuk <span>↗</span>
            </button>
          </form>
          <small className="integrationNote">
            Portal siap dihubungkan ke API autentikasi.
          </small>
        </div>
      </section>
    </main>
  );
}
