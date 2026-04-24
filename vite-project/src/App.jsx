import { useEffect, useState } from 'react'
import './App.module.css'

function App() {
	const [likes, setLikes] = useState(0)
	const [input, setInput] = useState("Nada")

function darOLike(){
	setLikes(prevLikes => prevLikes + 1)
}

useEffect(() => {
  if(input.lenght > 20)
    alert("Você excedeu a quantidade máxima de caracteres")
}, [input])

useEffect(() => {
  if(likes > 9)
    alert("Olá, seja bem-vindo(a) ao Site")
}, [likes])

return (
  <div>
		<p>Quantidade de Likes: {likes}</p>
		<button onClick={darOLike}>Like</button>
		
		<p>0 que você digitou no Input {input}</p>
		<input onChange={event => setInput(event. target. value) }/>
		</div>
	)
}

export default App