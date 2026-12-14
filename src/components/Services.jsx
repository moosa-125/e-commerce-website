
import React from "react";

function Services() {

  const services = [
    {
      icon:"🏡",
      title:"Buy a Home",
      desc:"Find your dream home with ease from our premium listings."
    },
    {
      icon:"🤝",
      title:"Sell a Property",
      desc:"Get the best value for your property with expert guidance."
    },
    {
      icon:"🔑",
      title:"Rent a Home",
      desc:"Discover flexible rental options for your lifestyle."
    }
  ];

  return (
    <section id="services" style={{
      padding:"65px 7%",
      textAlign:"center"
    }}>

      <p style={{color:"#b18a4a"}}>
        WHAT WE OFFER
      </p>

      <h1 style={{fontSize:"40px"}}>
        Our Services
      </h1>

      <div style={{
        display:"flex",
        justifyContent:"center",
        gap:"25px",
        flexWrap:"wrap",
        marginTop:"35px"
      }}>

        {services.map((service,index)=>(
          <div key={index} style={{
            flex:"1",
            minWidth:"220px",
            padding:"30px",
            backgroundColor:"#eee7d9",
            borderRadius:"15px"
          }}>

            <h1 style={{fontSize:"45px"}}>
              {service.icon}
            </h1>

            <h2>{service.title}</h2>

            <p style={{
              color:"#777",
              lineHeight:"1.7"
            }}>
              {service.desc}
            </p>

          </div>
        ))}

      </div>
    </section>
  );
}

export default Services;
