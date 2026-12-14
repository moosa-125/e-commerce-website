
import React from "react";

function Properties() {

  const houses = [
    {
      name:"Modern Luxury Villa",
      location:"Karachi, Pakistan",
      price:"$750,000",
      beds:"5 Beds",
      baths:"4 Baths",
      image:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600"
    },
    {
      name:"Premium Apartment",
      location:"Lahore, Pakistan",
      price:"$320,000",
      beds:"3 Beds",
      baths:"2 Baths",
      image:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600"
    },
    {
      name:"Family House",
      location:"Islamabad, Pakistan",
      price:"$500,000",
      beds:"4 Beds",
      baths:"3 Baths",
      image:"https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600"
    }
  ];

  return (
    <section id="properties" style={{
      padding:"65px 7%",
      textAlign:"center"
    }}>

      <p style={{
        color:"#b18a4a",
        letterSpacing:"4px"
      }}>
        OUR COLLECTION
      </p>

      <h1 style={{fontSize:"40px"}}>
        Featured Properties
      </h1>

      <p style={{color:"#888"}}>
        Explore our handpicked properties
      </p>

      <div style={{
        display:"flex",
        justifyContent:"center",
        gap:"25px",
        flexWrap:"wrap",
        marginTop:"35px"
      }}>

        {houses.map((house,index)=>(
          <div key={index} style={{
            backgroundColor:"white",
            width:"300px",
            borderRadius:"15px",
            overflow:"hidden",
            textAlign:"left",
            boxShadow:"0 5px 20px #00000012"
          }}>

            <img
              src={house.image}
              alt={house.name}
              style={{
                width:"100%",
                height:"210px",
                objectFit:"cover"
              }}
            />

            <div style={{padding:"20px"}}>

              <p style={{color:"#b18a4a"}}>
                FOR SALE
              </p>

              <h2 style={{fontSize:"21px"}}>
                {house.name}
              </h2>

              <p style={{color:"#888"}}>
                📍 {house.location}
              </p>

              <p>
                🛏 {house.beds} &nbsp;
                🛁 {house.baths}
              </p>

              <h2 style={{color:"#b18a4a"}}>
                {house.price}
              </h2>

              <button style={{
                backgroundColor:"#183c29",
                color:"white",
                padding:"12px",
                width:"100%",
                border:"none",
                borderRadius:"8px",
                cursor:"pointer"
              }}>
                View Property →
              </button>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Properties;
