import React,{useState} from 'react'

const Counter = () => {
    const [count, setcount] = useState(0);
    const handleIncrement=()=>{
        setcount(count+1);
    }
    const handleDecrement=()=>{
        setcount(count-1);
    }
    const reset =()=> {
        setcount(0);
    }
  return (
    <div>
      <h1>Counter</h1>
      <h2>count : {count}</h2>
      <button onClick={handleIncrement}>Inc</button>
      <button onClick={handleDecrement}>Dec</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}


export default Counter
