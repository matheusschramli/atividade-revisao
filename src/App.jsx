import { useState } from "react"

export function App() {
  const [numero1, setNumero1] = useState(0)
  const [numero2, setNumero2] = useState(0)
  const [resultado, setResultado] = useState(0)

  function somar() {
    setResultado(numero1 + numero2)
  }

  return (
    <div>
      <h2>Atividade de Revisão</h2>
    
      <div>
        <input onChange={(e) => setNumero1(e.target.valueAsNumber)} type="number" placeholder="Número 1" />
        <input onChange={(e) => setNumero2(e.target.valueAsNumber)} type="number" placeholder="Número 2" />
        <button onClick={somar}>Somar</button>

        <p>Resultado: {resultado}</p>
      </div>
    </div>
    )
}