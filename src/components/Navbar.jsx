
import React from "react";

function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 7%",
      backgroundColor: "#faf7f0",
      flexWrap: "wrap",
      gap: "15px"
    }}>

      <h2 style={{color:"#183c29"}}>
        🏡 ESTATE LUXE
      </h2>

      <div style={{
        display:"flex",
        gap:"25px",
        flexWrap:"wrap"
      }}>
        {["Home","Properties","About","Services","Contact"].map((item,index)=>(
          <a key={index}
            href={"#"+item.toLowerCase()}
            style={{
              textDecoration:"none",
              color:"#183c29",
              fontSize:"15px"
            }}>
            {item}
          </a>
        ))}
      </div>

      <a href="#properties" style={{
        backgroundColor:"#183c29",
        color:"white",
        padding:"12px 22px",
        borderRadius:"30px",
        textDecoration:"none"
      }}>
        Explore Homes →
      </a>

    </nav>
  );
}

export default Navbar;
