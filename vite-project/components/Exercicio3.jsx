import { useState, useEffect } from 'react';
import styles from './Exercicio3.module.css';

export function Exercicio3() {
  const [segundos, setSegundos] = useState(0);

  // Faça aqui o useEffect que roda apenas quando o contador chegar a 10s
  useEffect(() => {
    if (segundos === 10) {
      alert('Tempo limite atingido!')
      const timeoutId = setTimeout(() => {
        setSegundos(0)
      }, 0)

      return () => clearTimeout(timeoutId)
    }
  }, [segundos])

  return (
    <div className={styles.container}>
      <h2>Cronômetro Manual</h2>
      <div className={styles.display}>
        <span>{segundos}s</span>
      </div>
      <button
        className={styles.btnAvançar}
        onClick={() => setSegundos(prev => prev + 1)}
      >
        Avançar 1s
      </button>
    </div>
  ) 
};