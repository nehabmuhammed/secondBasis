import React, { useEffect, useState } from 'react'

const Home = () => {

  const[value,setValue] = useState(0)
  const[inputVale,setInputValue] = useState("")

    const onBtn = (name) => {
        setValue(value +1)
       
    }
    const reduce = () =>{
      setValue(value -1)
    }
    useEffect(() => {
        setValue(value +1)

    },[inputVale])


  return (
    <>
    <h1 id='user'>{value}</h1>
    <button className='btn btn-outline-danger' onClick={() => onBtn("Nehab")}>Add me</button>
    <button onClick={reduce} className='btn btn-warning'>Reduce ME</button>
    <input type="text" onChange={(e) => setInputValue(e.target.value) } />
    </>
  )
}

export default Home