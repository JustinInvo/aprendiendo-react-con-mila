import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [ count, setCount ] = useState(0)
  const [ mensaje, setMensaje ] = useState('')
  const [ isLoading, setIsLoading ] = useState<boolean | null>(null)
  const [ responseApi, setResponseApi ] = useState(null)
  
  const cambiandoValorLoading = (value: boolean) => {
    setIsLoading(value)
  }

  const consumiendoPokeApi = async() => {
    try {
      const response = await fetch('https://pokeapi.co/api/v2/pokemon/ditto')
      const data = await response.json()
      setResponseApi(data)
    } catch {
      console.log('fallo algo en la api')
    }
    
  }

  useEffect(() => {
    consumiendoPokeApi()
  }, [])

  return (
    <>
      <h1>Aprendiendo React.js</h1>
      <h3>Querido diario</h3>
      <div className=''>
        <p>{mensaje || 'Por qué?'}</p>
      </div>
      <input type="text"
        onChange={(e) => setMensaje(e.target.value)}
      />
      <br />
      {isLoading ? (
        <>
          <p>Esta cargando...</p>
        </>
      ) : (
        <>
          <p>Ya termino de cargar</p>
        </>
      )}
      <button 
        onClick={() => cambiandoValorLoading(!isLoading)}
      >
        {isLoading ? (
          <>Detener loading</>
        ) : (
          <>Iniciar loading</>
        )}
      </button>

      <h2>--- Bienvenido a los pokes ---</h2>
      {responseApi && responseApi.game_indices.map((item, key) => (
        <div key={key}>
          <span>{item.game_index}</span>
          <p>{item.version.name}</p>
          <a href={item.version.url}>{item.version.url}</a>
        </div>
      ))}
    </>
  )
}

export default App
