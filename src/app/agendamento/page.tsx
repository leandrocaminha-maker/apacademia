"use client";

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './Agendamento.module.css';

export default function AgendamentoPage() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className="container">
          <div className={styles.header}>
            <h1 className={styles.title}>Agende sua Aula Experimental</h1>
            <p className={styles.subtitle}>
              Conectado ao vivo com nosso sistema. Escolha a sua modalidade e garanta sua vaga para conhecer a AP Academia gratuitamente.
            </p>
          </div>

          <div className={styles.scheduleContainer} style={{ padding: 0, overflow: 'hidden' }}>
            <iframe 
              src="https://evo-totem.w12app.com.br/APACADEMIA/1/page/landing-page/agenda/1/false" 
              width="100%" 
              height="800px" 
              style={{ border: 'none', backgroundColor: '#fff' }}
              title="Agendamento Evo AP Academia"
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
