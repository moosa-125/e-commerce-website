
import React from "react";

function About() {
  return (
    <section id="about" style={{
      display:"flex",
      alignItems:"center",
      gap:"40px",
      padding:"65px 7%",
      backgroundColor:"#eee7d9",
      flexWrap:"wrap"
    }}>

      <img
        src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800"
        alt="Luxury interior"
        style={{
          flex:"1",
          minWidth:"280px",
          width:"100%",
          height:"350px",
          objectFit:"cover",
          borderRadius:"15px"
        }}
      />

      <div style={{flex:"1",minWidth:"280px"}}>

        <p style={{color:"#b18a4a"}}>
          ABOUT ESTATE LUXE
        </p>

        <h1 style={{fontSize:"40px"}}>
          A Better Way to Find Your Home
        </h1>

        <p style={{
          color:"#777",
          fontSize:"17px",
          lineHeight:"1.9"
        }}>
          At Estate Luxe, we believe that finding
          the perfect home is more than just a
          transaction. It is the beginning of a
          beautiful new journey.
        </p>

        <button style={{
          backgroundColor:"#183c29",
          color:"white",
          padding:"14px 25px",
          border:"none",
          borderRadius:"30px",
          cursor:"pointer"
        }}>
          Discover Our Story →
        </button>

      </div>
    </section>
  );
}

export default About;
