import Revelar from '@/components/Revelar/Revelar';

export default function Home() {
  return (
    <main id="main">
      <section id="top" style={{minHeight: '100vh'}}>
          <div className="o-container">
            <Revelar>
              <h1>
                  Top (Banner)
              </h1>
            </Revelar>
          </div>
       
      </section>
      <section id="sobre-mi" style={{minHeight: '100vh'}}>
          <div className="o-container">
            <Revelar>
              <h2>
                Sobre mi
              </h2>
            </Revelar>
          </div>
      </section>

      <section id="experiencia" style={{minHeight: '100vh'}}>
        <div className="o-container">
          <Revelar escalonar>
            <h2>Experiencia</h2>
            <p>Párrafo uno…</p>
            <p>Párrafo dos…</p>
            <p>Párrafo tres…</p>
          </Revelar>
        </div>
      </section>

      <section id="stack" style={{minHeight: '100vh'}}>
        <div className="o-container">
          <Revelar>
            <h2>
              Stack
            </h2>
          </Revelar>
        </div>
      </section>

      <section id="proyectos" style={{minHeight: '100vh'}}>
        <div className="o-container">
          <Revelar>
            <h2>
              Proyectos
            </h2>
          </Revelar>
        </div>
      </section>

      {/* <div style={{
        position: 'fixed', left: 0, right: 0,
        top: '40%', height: '5%',
        background: 'rgba(255, 0, 0, .25)',
        pointerEvents: 'none', zIndex: 999,
      }} /> */}
    </main>
  );
}
