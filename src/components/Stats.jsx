
import React from "react";

function Stats() {

  const numbers = [
    {number:"250+",title:"Properties"},
    {number:"1200+",title:"Happy Clients"},
    {number:"15+",title:"Years Experience"}
  ];

  return (
    <section style={{
      backgroundColor:"#183c29",
      color:"white",
      display:"flex",
      justifyContent:"space-around",
      gap:"25px",
      padding:"45px 7%",
      flexWrap:"wrap",
      textAlign:"center"
    }}>

      {numbers.map((item,index)=>(
        <div key={index}>
          <h1 style={{
            fontSize:"40px",
            color:"#d6b36a"
          }}>
            {item.number}
          </h1>

          <p style={{fontSize:"17px"}}>
            {item.title}
          </p>
        </div>
      ))}

    </section>
  );
}

export default Stats;
