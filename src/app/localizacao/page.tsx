import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './Localizacao.module.css';

export default function LocalizacaoPage() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className="container">
          <div className={styles.header}>
            <h1 className={styles.title}>Onde Estamos</h1>
            <p className={styles.subtitle}>
              Venha nos fazer uma visita. Estamos localizados no coração de Pirituba, com fácil acesso e infraestrutura completa.
            </p>
          </div>

          <div className={styles.contentGrid}>
            <div className={styles.infoBox}>
              <h2>AP Academia</h2>
              <p>📍 <strong>Endereço:</strong> Rua Ribeirão Vermelho, 459</p>
              <p>Bairro: Pirituba (Vila Clarice), São Paulo - SP</p>
              <br />
              <p>📞 <strong>WhatsApp:</strong> +55 11 94071-5006</p>
              
              <a href="https://wa.me/5511940715006" target="_blank" rel="noopener noreferrer" className={styles.btnWhats}>
                Falar com a Recepção
              </a>
            </div>

            <div className={styles.mapBox}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3658.9137332766023!2d-46.7371911!3d-23.4995966!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cef9ad592d34a5%3A0xb3fcbaaf18386a34!2sR.%20Ribeir%C3%A3o%20Vermelho%2C%20459%20-%20Vila%20Clarice%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1715000000000!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="450" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa de Localização AP Academia"
              ></iframe>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
