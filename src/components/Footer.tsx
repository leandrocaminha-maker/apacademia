import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer id="contato" className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <img src="/images/logo-branco.png" alt="AP Academia Logo" style={{ height: '50px', marginBottom: '1rem' }} />
          <p className={styles.desc}>Sua saúde e bem-estar levados a sério. O melhor ambiente de Pirituba para você treinar com atenção total.</p>
        </div>
        
        <div className={styles.contact}>
          <h3>Contato</h3>
          <p>📞 +55 11 94071-5006</p>
          <p>📧 contato@apacademia.com.br</p>
          <p>📍 Rua Ribeirão Vermelho, 459 - Pirituba</p>
        </div>
        
        <div className={styles.social}>
          <h3>Redes Sociais</h3>
          <a href="https://instagram.com/apacademia" target="_blank" rel="noopener noreferrer">Instagram @apacademia</a>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} AP Academia. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
