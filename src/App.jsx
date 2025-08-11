import { useState } from "react"

export function App() {
  const [numero1, setNumero1] = useState(0)
  const [numero2, setNumero2] = useState(0)
  const [resultado, setResultado] = useState(0)
  const [jaSomei, setJaSomei] = useState(false)

  function somar(e) {
    e.preventDefault()
    setResultado(numero1 + numero2)

    if (jaSomei === false) {
      setJaSomei(true)
    }
  }

  return(
    <main>
      <h1>calculadora de soma</h1>

      <form action="">
        <input type="number" placeholder="Número 1" onChange={(e) => setNumero1(e.target.valueAsNumber)}/>
        <input type="number" placeholder="Número 2" onChange={(e) => setNumero2(e.target.valueAsNumber)}/>

        <button onClick={somar}>Somar</button>
      </form>

      {jaSomei && <p>Resultado: {resultado}</p>}
    </main>
  )
}