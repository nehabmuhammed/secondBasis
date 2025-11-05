
import { useState } from 'react'
import './App.css'
import Footer from './Footer'
import Header from './Header'
import Home from './Home'
import LeftBar from './LeftBar'
import RightBar from './RightBar'


function App() {
 const [value,setValue] = useState("Hello World")

  return (
    <>
      <Header/>
      <div className="row">
        <div className='col-2 bg-primary' style={{minHeight:'100vh'}}><LeftBar/></div>
        <div className='col-8'><Home/></div>
        <div className='col-2 bg-primary' style={{minHeight:'100vh'}}><RightBar value={value}/></div>
      </div>
      <Footer/>
    </>
  )
}

export default App
