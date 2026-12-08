import React from 'react'

function Navbare() {
  return (
    
    <nav style={{
        display:"flex",
        justifyContent:"space-between",
        padding:"20px",
        alignItems:"center",
        border:"5px",
        borderRadius:"5px",
        
    }} >
        <h2 >Student Dashboard</h2>
        <input 
         style={{
            color:"black",
            background:"yellow",
            width:"250px",
            
            borderRadius:"40px",
            margin:"40px"
    
        }} 
        
        type="text" placeholder='Serach'/>
        <div>
                <span>👤</span>
                <h3>Aman</h3>

        </div>


    </nav>
  )
}

export default Navbare
