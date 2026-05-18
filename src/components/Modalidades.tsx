import styles from './Modalidades.module.css';
import Link from 'next/link';



import { Activity, Bike, Music, Dumbbell, Move, Flame, Target, Wind, Orbit, CircleDashed } from 'lucide-react';

const fitness = [
  { name: 'Mat Pilates', desc: 'Metodologia Pilates com exercícios de solo utilizando acessórios (bola suíça, tone ball, faixa elástica, arco, etc).', Icon: Activity },
  { name: 'Pilates Fit Studio', desc: 'Aula com o uso de todos os aparelhos da metodologia (reformer, cadillac, chair e barrel).', Icon: Orbit },
  { name: 'Cycling', desc: 'Aulas intensas de ciclismo indoor com muita música e energia.', Icon: Bike },
  { name: 'Zumba', desc: 'Mistura de ritmos latinos em uma aula super animada para queimar calorias.', Icon: Music },
  { name: 'Treino Funcional', desc: 'Movimentos naturais do corpo para melhorar força, equilíbrio e agilidade.', Icon: Dumbbell },
  { name: 'Alongamento e Core', desc: 'Foco na flexibilidade e no fortalecimento da região central do corpo.', Icon: Move },
  { name: 'GAP', desc: 'Glúteos, Abdômen e Pernas. Aula focada em tonificação muscular.', Icon: Flame },
  { name: 'Power Local', desc: 'Ginástica localizada para definição muscular usando pesos livres e acessórios.', Icon: CircleDashed },
  { name: 'Boxe Fitness', desc: 'Técnicas de boxe combinadas com condicionamento cardiovascular intenso.', Icon: Target },
  { name: 'Hatha Yoga', desc: 'Prática de posturas e controle da respiração para equilíbrio mental e físico.', Icon: Wind },
];

export default function Modalidades() {
  return (
    <section id="modalidades" className={styles.section}>
      <div className={`container`}>
        <div className={styles.header}>
          <h2 className={styles.title}>Nossas <span className={styles.highlight}>Modalidades</span></h2>
          <p className={styles.subtitle}>Escolha a atividade perfeita para os seus objetivos. Temos opções para toda a família.</p>
        </div>

        {/* Destaque Mundo Aquático */}
        <div className={`${styles.featuredCard} ${styles.featuredCardAquatic}`}>
          <div className={styles.featuredContent}>
            <h3 style={{ color: 'var(--color-accent)' }}>Mundo Aquático</h3>
            <p>A união perfeita da Natação Infantil, Natação Adulto e Hidroginástica. Metodologia exclusiva que garante resultados para todas as idades, do iniciante ao avançado, em piscinas sempre bem tratadas e climatizadas.</p>
            <ul className={styles.featureList}>
              <li>✓ Natação para bebês e infantil</li>
              <li>✓ Metodologia para todos os níveis</li>
              <li>✓ Hidroginástica dinâmica</li>
            </ul>
          </div>
          <div className={styles.featuredImage} style={{ backgroundImage: "url('/images/nadadora-ap-competicao.jpg')" }}></div>
        </div>

        {/* Galeria Mundo Aquático (Carrossel Horizontal) */}
        <div className={styles.horizontalScroll}>
          {[1, 2, 5, 7, 8, 10].map((num) => (
            <div key={num} className={styles.scrollItem}>
              <img src={`/images/aqua_${num}.jpg`} alt={`Natação AP Academia ${num}`} />
            </div>
          ))}
        </div>

        <div className={styles.ctaWrapper}>
          <Link href="/agendamento?tipo=aquatica" className={`${styles.ctaButton} ${styles.ctaButtonAquatic}`}>
            Agende sua aula experimental aquática
          </Link>
        </div>

        {/* Destaque Musculação */}
        <div className={styles.featuredCard}>
          <div className={styles.featuredImage} style={{ backgroundImage: "url('/images/crucifixo-musculacao-vert.png')" }}></div>
          <div className={styles.featuredContent}>
            <h3>Musculação para Todos</h3>
            <p>Mais do que um espaço, a musculação na AP Academia é uma experiência completa. Contamos com uma sala completa e acompanhamento técnico rigoroso para garantir que você atinja seus resultados com segurança e máxima eficiência.</p>
            <ul className={styles.featureList}>
              <li>✓ Professores sempre presentes</li>
              <li>✓ Fichas de treino personalizadas</li>
              <li>✓ Avaliação física contínua</li>
            </ul>
          </div>
        </div>

        {/* Galeria Musculação */}
        <div className={styles.galleryGrid}>
          <div className={styles.galleryItem}>
            <img src="/images/musc_gal_1.jpeg" alt="Estrutura de Musculação" className={styles.galleryImage} />
          </div>
          <div className={styles.galleryItem}>
            <img src="/images/musc_gal_2.jpg" alt="Aparelhos de Musculação" className={styles.galleryImage} />
          </div>
          <div className={styles.galleryItem}>
            <img src="/images/musc_gal_3.jpeg" alt="Treino na AP Academia" className={styles.galleryImage} />
          </div>
          <div className={styles.galleryItem}>
            <img src="/images/musc_gal_4.jpeg" alt="Ambiente da Musculação" className={styles.galleryImage} />
          </div>
        </div>

        <div className={styles.ctaWrapper}>
          <Link href="/agendamento?tipo=musculacao" className={styles.ctaButton}>
            Faça um treino gratuito conosco
          </Link>
        </div>

        <h3 className={styles.categoryTitle}>Aulas Coletivas e Funcionais</h3>
        <div className={styles.grid}>
          {fitness.map((item, idx) => {
            const Icon = item.Icon;
            return (
              <div key={idx} className={styles.card}>
                <div className={styles.iconWrapper}>
                  <Icon size={64} strokeWidth={1.5} />
                </div>
                <div className={styles.cardContent}>
                  <h4>{item.name}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.ctaWrapper}>
          <Link href="/agendamento?tipo=coletivas" className={styles.ctaButton}>
            Veja os horários e marque uma aula gratuita
          </Link>
        </div>
      </div>
    </section>
  );
}
