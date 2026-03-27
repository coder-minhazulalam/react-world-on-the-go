
import { Suspense } from 'react';
import './App.css'
import Countries from './Componenets/Countries/Countries';

//All Countries API
const countries = async() =>
{
   const res =await fetch("https://openapi.programming-hero.com/api/all")
   return res.json() 
}


function App() {

  const allCountriesCall = countries()
  return (
    <>
       <Suspense fallback={<h1>Loading all Countries...</h1>}>
          <Countries allCountriesPromise = {allCountriesCall}/>
       </Suspense>

    </>
  )
}

export default App
