import profile from "../assets/zaki.png";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Halo, Saya Zaki 👋</h1>
        <p>
          Saya seorang Web Developer dan Saat ini sedang belajar ReactJS dan
          Laravel.
        </p>
        <button className="hero-btn">Lihat Project</button>
      </div>

      <div className="hero-image">
        <img src={profile} alt="Profile" />
      </div>
    </section>
  );
}

export default Hero;
