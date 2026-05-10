import React, { useEffect, useState } from 'react'

const UseStateHooks = () => {
    const [count, setCount] = useState(0);
    const [text, setText] = useState(" ");

    const handleIncrase = () => {
        setCount(count + 1);
    }
    const handleDecrease = () => {
        setCount( count  - 1);
    }
useEffect(() => {
    console.log("Component Rendered");
}, []);
    const handleChange = () => {
        console.log(text);
    }
  return (
    <div>
        <h1>Count using states</h1>
        <h1>Count Number:{count}</h1>
        <button onClick={handleIncrase}>Add</button>
        <button onClick={handleDecrease}>Remove</button>
        <input type="text" value={text} onChange={(e) => setText(e.target.value)} />
        <button type='submit' onClick={handleChange}>submit</button>
    </div>
  )
}

export default UseStateHooks