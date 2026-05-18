import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <img src="/images/logo-branco.png" alt="AP Academia Logo" className={styles.logoImg} />
        </Link>
        <div className={styles.links}>
          <Link href="#modalidades" className={styles.link}>Modalidades</Link>
          <Link href="/localizacao" className={styles.link}>Localização</Link>
          <a href="https://wa.me/5511940715006" target="_blank" rel="noopener noreferrer" className={styles.link}>Contato</a>
          <Link href="/agendamento" className={styles.link} style={{ color: 'var(--color-primary)' }}>Aula Experimental</Link>
          <a href="https://aqua.apacademia.com.br" target="_blank" rel="noopener noreferrer" className={styles.ctaButton}>
            Aquaplaforma
          </a>
        </div>
      </div>
    </nav>
  );
}
