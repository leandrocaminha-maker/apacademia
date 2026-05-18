import styles from './InstagramVideos.module.css';

export default function InstagramVideos() {
  return (
    <section className={styles.section}>
      <div className={`container`}>
        <div className={styles.header}>
          <h2 className={styles.title}>Viva a <span className={styles.highlight}>Experiência</span></h2>
          <p className={styles.subtitle}>Acompanhe um pouco da nossa energia no Instagram.</p>
        </div>
        <div className={styles.grid}>
          <div className={styles.videoWrapper}>
            <iframe 
              src="https://www.instagram.com/p/DLBE9ITiNhe/embed/?theme=dark" 
              className={styles.iframe}
              frameBorder="0" 
              scrolling="no" 
              allowTransparency={true}
              allow="encrypted-media"
            ></iframe>
          </div>
          <div className={styles.videoWrapper}>
            <iframe 
              src="https://www.instagram.com/p/DW9XoO0DbFT/embed/?theme=dark" 
              className={styles.iframe}
              frameBorder="0" 
              scrolling="no" 
              allowTransparency={true}
              allow="encrypted-media"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
