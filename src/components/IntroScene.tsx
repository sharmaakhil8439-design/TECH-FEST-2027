const WHEEL = "/assets/Konark'27.png";

export function IntroScene() {
  return (
    <>
      <main className="intro" aria-label="TECH FEST cinematic introduction">
        <div className="background" />
        <div className="wheel-scene">
          <img src={WHEEL} alt="Konark Sun Temple wheel" className="wheel" />
          <div className="light-sweep" />
          <div className="core" />
          <div className="spectrum">
            {["red", "orange", "yellow", "green", "blue", "indigo", "violet"].map((tone) => (
              <span className={`energy ${tone}`} key={tone} />
            ))}
          </div>
        </div>
        <div className="transition-flash" />
        <div className="vignette" />
      </main>
      <section className="konark-reveal" aria-label="TECH FEST reveal">
        <div className="sunrise" />
        <div className="temple"><div className="temple-top" /><div className="temple-body" /></div>
        <div className="konark-title">
          <h1>TECH FEST</h1>
          <p>WHERE HERITAGE MEETS INNOVATION</p>
        </div>
      </section>
    </>
  );
}
