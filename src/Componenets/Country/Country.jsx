import React, { useState } from 'react';
import './Country.css'

const Country = ({country , visitedCountry }) => {

    const [ visited , setVisited ] = useState(false)

    const handleClick = (country) =>
    {
          setVisited(!visited)
          visitedCountry(country)
    }


    return (
              
            <div className={`country ${visited ? 'country-visited' : '' }`}>
            
            <img src={country.flags.flags.png} alt={country.flags.flags.alt}></img>
            <strong>{country.name.common}</strong>
            <h3>Population : {country.population.population}</h3>
            <button  className={`button ${visited ? 'visited' : ''}`}
            onClick={() => handleClick(country)}>
               { visited ? "visited" : "Not Visited"} 
            </button>
        </div>

    );
};

export default Country;