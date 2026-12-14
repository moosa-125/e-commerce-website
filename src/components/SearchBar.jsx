
import React from "react";

function SearchBar() {
  return (
    <div style={{
      display:"flex",
      justifyContent:"center",
      padding:"20px 7%",
      gap:"15px",
      flexWrap:"wrap",
      backgroundColor:"#eee7d9"
    }}>

      <input
        type="text"
        placeholder="Enter Location"
        style={{
          padding:"15px",
          border:"1px solid #ddd",
          borderRadius:"10px",
          flex:"1",
          minWidth:"150px"
        }}
      />

      <select style={{
        padding:"15px",
        border:"1px solid #ddd",
        borderRadius:"10px",
        flex:"1",
        minWidth:"150px"
      }}>
        <option>Property Type</option>
        <option>House</option>
        <option>Apartment</option>
        <option>Villa</option>
      </select>

      <select style={{
        padding:"15px",
        border:"1px solid #ddd",
        borderRadius:"10px",
        flex:"1",
        minWidth:"150px"
      }}>
        <option>Price Range</option>
        <option>Under $200,000</option>
        <option>$200,000 - $500,000</option>
        <option>Above $500,000</option>
      </select>

      <button style={{
        backgroundColor:"#183c29",
        color:"white",
        padding:"15px 30px",
        border:"none",
        borderRadius:"10px",
        cursor:"pointer"
      }}>
        🔍 Search
      </button>

    </div>
  );
}

export default SearchBar;
