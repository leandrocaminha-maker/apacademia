import styles from './Apresentacao.module.css';

export default function Apresentacao() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.imageWrapper}>
          <img 
            src="/images/fachada.jpg" 
            alt="Fachada da AP Academia em Pirituba" 
            className={styles.image} 
          />
        </div>
        <div className={styles.content}>
          <h2 className={styles.title}>Bem-vindo à <span className={styles.highlight}>AP Academia</span></h2>
          <p className={styles.text}>
            Localizada no coração de Pirituba, somos muito mais do que um simples espaço de treinos: somos uma grande família. 
            Nossa missão diária é promover saúde, bem-estar e qualidade de vida através de um acompanhamento próximo e verdadeiramente humanizado.
          </p>
          <p className={styles.text}>
            Com uma infraestrutura completa e moderna, oferecemos desde modalidades aquáticas em piscinas tratadas 
            e climatizadas, até uma área de musculação premium e diversas aulas coletivas para todas as idades. Aqui, seu resultado é levado a sério.
          </p>
        </div>
      </div>
    </section>
  );
}
