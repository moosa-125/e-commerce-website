
import React from "react";

function CTA() {
  return (
    <section style={{
      padding:"75px 7%",
      display:"flex",
      alignItems:"center",
      justifyContent:"space-between",
      gap:"30px",
      flexWrap:"wrap",
      backgroundColor:"#eee7d9"
    }}>

      <div style={{flex:"1",minWidth:"260px"}}>

        <p style={{color:"#b18a4a"}}>
          YOUR DREAM HOME AWAITS
        </p>

        <h1 style={{fontSize:"42px"}}>
          Find Your Perfect Space
        </h1>

        <p style={{color:"#777",lineHeight:"1.8"}}>
          Start your journey with Estate Luxe
          today and discover homes that match
          your lifestyle and dreams.
        </p>

        <a href="#properties" style={{
          display:"inline-block",
          backgroundColor:"#183c29",
          color:"white",
          padding:"14px 25px",
          borderRadius:"30px",
          textDecoration:"none"
        }}>
          Browse Properties →
        </a>

      </div>

      <img
        src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800"
        alt="Beautiful luxury home"
        style={{
          flex:"1",
          minWidth:"260px",
          width:"100%",
          height:"270px",
          objectFit:"cover",
          borderRadius:"15px"
        }}
      />

    </section>
  );
}

export default CTA;
