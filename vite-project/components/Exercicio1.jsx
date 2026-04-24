import { useState, useEffect, useRef } from 'react';
import styles from './Exercicio1.module.css';

export function Exercicio1() {
  const [contador, setContador] = useState(0);
  const montado = useRef(false);

  // Faça aqui o useEffect que roda apenas quando o componente "nasce"
  useEffect(() => {
    if (!montado.current) {
      alert('Sistema de contagem iniciado')
      montado.current = true
    }
  }, [])

  // Faça aqui o useEffect que roda toda vez que o 'contador' muda
  useEffect(() => {
    document.title = `Contagem: ${contador}`
  }, [contador])

  return (
    <div className={styles.container}>
      <h2>Contador de Cliques</h2>
      <p className={styles.valor}>{contador}</p>
      <button onClick={() => setContador(contador + 1)}>Incrementar</button>
    </div>
  );
}