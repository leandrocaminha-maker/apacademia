"use client";

import { useState, useEffect } from 'react';
import styles from './Hero.module.css';
import Link from 'next/link';

const slides = [
  {
    title: "Atenção total aos seus ",
    highlight: "Resultados",
    subtitle: "O melhor ambiente de Pirituba para você e sua família. Natação, musculação e as melhores aulas coletivas em um só lugar.",
    bgImage: "/images/drive_1.jpg"
  },
  {
    title: "O melhor da Natação e ",
    highlight: "Hidroginástica",
    subtitle: "Estrutura aquática completa com metodologia exclusiva para todas as idades.",
    bgImage: "/images/nadadora-ap-competicao.jpg"
  },
  {
    title: "Musculação e Treino ",
    highlight: "Premium",
    subtitle: "Equipamentos de ponta e acompanhamento profissional para você atingir seu melhor físico.",
    bgImage: "/images/musculacao-carousel.png"
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={styles.hero}>
      {slides.map((slide, index) => (
        <div 
          key={index}
          className={`${styles.slide} ${index === currentSlide ? styles.active : ''}`}
          style={{ backgroundImage: `linear-gradient(to right, rgba(15, 16, 18, 0.95), rgba(15, 16, 18, 0.4)), url(${slide.bgImage})` }}
        >
          <div className={styles.overlay}></div>
          <div className={`container ${styles.content}`}>
            <h1 className={styles.title}>
              {slide.title} <span className={styles.highlight}>{slide.highlight}</span>
            </h1>
            <p className={styles.subtitle}>
              {slide.subtitle}
            </p>
            <div className={styles.actions}>
              <a href="#modalidades" className={styles.primaryBtn}>Conheça as Modalidades</a>
              <Link href="/agendamento" className={styles.secondaryBtn}>Aula Experimental</Link>
            </div>
          </div>
        </div>
      ))}
      
      <div className={styles.indicators}>
        {slides.map((_, index) => (
          <button 
            key={index} 
            className={`${styles.dot} ${index === currentSlide ? styles.dotActive : ''}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Ir para o slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
