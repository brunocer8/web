import { useState } from 'react'
import './App.css'
import Button from './components/Button/Button'
import {evaluate} from "mathjs"

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) =>{
    setInput((prevInput) => prevInput + value);
  }

  const handleClear = () =>{
    setInput("");
    setResult("");
  }

  const handleEqual = () =>{
    try{
      setInput("");
      setResult(evaluate(input).toString());
    }catch(error){
      setResult("Erro");
    };
  }

  return (
    <div className='calculator'>
      <div className='display'>
        <div className='entrada'>{input}</div>
        <div className='resultado'>{result}</div>
      </div>
      <div className="botao">
        <Button className="clear" onClick={handleClear}>
          C
        </Button>
        <Button onClick={() => handleClick("(")}>
          (
        </Button>
        <Button onClick={() => handleClick(")")}>
          )
        </Button>
        <Button className="operator" onClick={() => handleClick("/")}>
          /
        </Button>


        <Button onClick={() => handleClick("7")}>
          7
        </Button>
        <Button onClick={() => handleClick("8")}>
          8
        </Button>
        <Button onClick={() => handleClick("9")}>
          9
        </Button>
        <Button className="operator" onClick={() => handleClick("*")}>
          x
        </Button>


        <Button onClick={() => handleClick("4")}>
          4
        </Button>
        <Button onClick={() => handleClick("5")}>
          5
        </Button>
        <Button onClick={() => handleClick("6")}>
          6
        </Button>
        <Button className="operator" onClick={() => handleClick("-")}>
          -
        </Button>


        <Button onClick={() => handleClick("1")}>
          1
        </Button>
        <Button onClick={() => handleClick("2")}>
          2
        </Button>
        <Button onClick={() => handleClick("3")}>
          3
        </Button>
        <Button className="operator" onClick={() => handleClick("+")}>
          +
        </Button>

        
        <Button onClick={() => handleClick("0")}>
          0
        </Button>
        <Button onClick={() => handleClick(".")}>
          .
        </Button>
        <Button className="equal" onClick={handleEqual}>
          =
        </Button>
      </div>
    </div>
  )
}

export default App
