import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'


const Countries = ({allCountriesPromise}) => {
    const allCountryData = use(allCountriesPromise)// object return korbe
     const countriesAll = allCountryData.countries
 
     const[visitedCountries , setVisitedCountries] = useState([])

     const VisitedCountries = (country) =>
     {
        const exits = visitedCountries.find((find) => find.ccn3.ccn3 === country.ccn3.ccn3)
        if(!exits)
        {
                   const newVisit = [...visitedCountries, country] // array element add in rreact
       setVisitedCountries(newVisit)
        }


     }


    return (
        <>
        <h2>Visited Count: {visitedCountries.length}</h2>
       
        {
            visitedCountries.map((i) =>
            {
               return  i.name.common && <li>{i.name.common}</li> 
            })
        }

        <div className='countries'>
         {
            countriesAll.map((i) =>
            {
               return <Country key={i.ccn3.ccn3} country={i} visitedCountry={VisitedCountries}/>
            } )
         }
        
        </div>
        </>

    );
};

export default Countries;