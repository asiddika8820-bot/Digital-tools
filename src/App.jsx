import NavBar from './components/NavBar'
import Banner from './components/Banner'
import Models from './components/Models'
import Cart from './components/Cart'
import ModelCard from './components/ModelCard'
import Footer from './components/Footer'
import Body from './components/Body'
import { Suspense, useState } from "react";
import { ToastContainer } from 'react-toastify'

const getModels=async()=>{

  const res = await fetch("./assets/models.json")
  return res.json();
}

const modelPromise=getModels();
function App() {


   const [activeTab,setActiveTab]=useState("modals")
    const[carts,setCarts]=useState([])
    console.log(activeTab )
     console.log(carts)
  return (
    <>
      <NavBar />
      <Banner />
<div className="text-center my-10 px-4">
        <h1 className="text-4xl lg:text-5xl font-bold">
          Premium Digital Tools
        </h1>
        <p className="mt-5">
          Choose from our curated collection of premium digital products designed
          <br />
          to boost your productivity and creativity.
        </p>
      </div>

      <div className="tabs tabs-box justify-center bg-transparent pt-5">


 <div className="tabs tabs-box flex gap-5 justify-center  bg-transparent">
  <input type="radio" 
  name="my_tabs_1" 
  className="tab rounded-full w-40  text-white  bg-purple-800 font-bold hover:bg-[#4F39F6]
hover:text-white" 
  aria-label="Products" 
  onClick={()=>setActiveTab("modals")} defaultChecked />

  <input type="radio"
   name="my_tabs_1" 
   className="tab  w-40     font-bold tab rounded-full   text-white  bg-purple-800  hover:bg-[#4F39F6]
hover:text-white"  
  aria-label={`Cart (${carts.length})`}
   
   onClick={()=>setActiveTab("cart")}/>
  
</div>
  
</div>
<Suspense>

{activeTab==="modals" && <Models modelPromise={modelPromise} carts={carts} setCarts={setCarts}></Models>}
{activeTab==="cart" &&<Cart  carts={carts} setCarts={setCarts}></Cart>}
</Suspense>

      <Body />
      <ToastContainer/>
      <Footer />
    </>
  )
}

export default App