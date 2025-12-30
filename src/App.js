import logo from './logo.svg';
import './App.css';
import { useState, useEffect } from 'react';
import Card from './Card.jsx';

function App() { 
  
   const [country, setCountry] = useState([]);
   const [inp, setInp] = useState("");

   useEffect(() => { 

  const fetchCountries = async() => { 
    try{
     const apicall = await fetch("https://countries-search-data-prod-812920491762.asia-south1.run.app/countries");
     const res = await apicall.json();
     console.log(res);
     setCountry(res);
    }
    catch(e){
      console.log("Error fetching data:",e);
    }
  } 
     fetchCountries();
    },[]); 

    const filteredCountries = country.filter((item) =>
    item.common?.toLowerCase().includes(inp.toLowerCase())
);


  return (
    <div className="App">
      <div className="inp">

        <input type="text"
         value={inp} 
         onChange={(e) => setInp(e.target.value)}
         placeholder='search for countries' 
         style={{width:"90%",margin:"20px",padding:"20px",border:"1px solid black"}}  />

        </div> 

        {/* Grid container */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
          gap: "20px",
          padding: "20px",
          justifyItems: "center"
        }}
      >
      
          {filteredCountries.map((item) => (
            <Card
              key={item.common}
              name={item.common}
              image={item.png}
            />
          ))}
         
        </div>
        </div>  
  );
}

export default App;
