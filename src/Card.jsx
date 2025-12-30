  import React from "react"; 


export default function Card({image,name})
{
    return(
        <div className="countryCard"
        style={{width:"140px",
        border:"1px solid grey",
        margin:"100px",
        padding: "10px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        borderRadius: "8px"}}
      >  

      <img src={image} style={{  width: "100%", height: "120px",
       objectFit: "cover",
       borderRadius: "4px"}}
       />
       <h2 style={{display: "flex", gap: "12px",textAlign:"center", color:"black"
       }}>{name}</h2>
            </div> 
    );
};