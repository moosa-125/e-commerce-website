
import React from "react";

function Hero() {
  return (
    <section id="home" style={{
      display:"flex",
      alignItems:"center",
      justifyContent:"space-between",
      padding:"65px 7%",
      gap:"35px",
      flexWrap:"wrap"
    }}>

      <div style={{flex:"1",minWidth:"280px"}}>

        <p style={{
          color:"#b18a4a",
          letterSpacing:"4px"
        }}>
          DREAM • INVEST • LIVE BETTER
        </p>

        <h1 style={{
          fontSize:"58px",
          lineHeight:"1.1",
          margin:"20px 0"
        }}>
          Find a Place
          You’ll Love to
          Call Home
        </h1>

        <p style={{
          fontSize:"17px",
          color:"#777",
          lineHeight:"1.8"
        }}>
          Discover luxurious and modern properties
          in the best locations, with the best service.
        </p>

        <a href="#properties" style={{
          display:"inline-block",
          backgroundColor:"#183c29",
          color:"white",
          padding:"15px 28px",
          borderRadius:"30px",
          textDecoration:"none",
          marginTop:"15px"
        }}>
          Explore Properties →
        </a>

      </div>

      <img
        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000"
        alt="Luxury modern house"
        style={{
          flex:"1",
          width:"100%",
          minWidth:"280px",
          height:"380px",
          objectFit:"cover",
          borderRadius:"20px"
        }}
      />

    </section>
  );
}

export default Hero;
