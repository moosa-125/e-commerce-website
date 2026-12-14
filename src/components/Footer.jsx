
import React from "react";

function Footer() {
  return (
    <footer id="contact" style={{
      backgroundColor:"#122d20",
      color:"white",
      padding:"45px 7% 20px"
    }}>

      <div style={{
        display:"flex",
        justifyContent:"space-between",
        gap:"30px",
        flexWrap:"wrap"
      }}>

        <div>
          <h2>🏡 ESTATE LUXE</h2>
          <p style={{color:"#d6b36a"}}>
            Live Luxuriously
          </p>
        </div>

        <div>
          <h3>Contact Us</h3>
          <p>☎ +92 300 123 4567</p>
          <p>✉ info@estateluxe.com</p>
          <p>📍 Karachi, Pakistan</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <p><a href="#home" style={{color:"white"}}>Home</a></p>
          <p><a href="#properties" style={{color:"white"}}>Properties</a></p>
          <p><a href="#about" style={{color:"white"}}>About</a></p>
          <p><a href="#services" style={{color:"white"}}>Services</a></p>
        </div>

        <div>
          <h3>Follow Us</h3>
          <p>Instagram • Facebook</p>
          <p>YouTube • LinkedIn</p>
        </div>

      </div>

      <hr style={{
        border:"0",
        borderTop:"1px solid #637668",
        marginTop:"30px"
      }}/>

      <p style={{
        textAlign:"center",
        color:"#ccc",
        fontSize:"14px"
      }}>
        © 2026 Estate Luxe. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;
