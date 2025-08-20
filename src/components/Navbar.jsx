import React from 'react'

const Navbar = () => {
  return (
        
   <div>
            <nav class="flex justify-between p-4 ">
            <img  class="h-10" src="src/assets/horizons logo.png" alt="logo" ></img>
            <div class="flex">
                <img class="h-5 w-5" src="src/assets/nigeria.png" alt="image of ghana" ></img>
                <img class="h-5 w-5" src="src/assets/ghana.png" alt="image of nigeria"></img>
                <img class="h-5 w-5" src="src/assets/kenya.png" alt="image of kenya"></img> 
            </div>
            <a href="#">ABOUT US </a>
        </nav>
        
   </div>
        
    
  )
}

export default Navbar