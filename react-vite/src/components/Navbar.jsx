import React from 'react';
import './Nav.css';
function Navbar (){
   return(
      <>
      <nav>
         <div>
         <img src="./img/i.png" />
         </div>
         <ul>
            <li><a href='#'>Home</a></li>
            <li><a href='#'>About</a></li>
            <li><a href='#'>Blog</a></li>
            <li><a href='#'>Contact</a></li>
         </ul>
      </nav>
      </>
   )
}
export default Navbar;