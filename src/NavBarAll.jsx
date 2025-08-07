import './NavBarAll.css'
import { Link } from "react-router-dom"

const NavBarAll=()=>(
<div className='main-header'>
<div className='header1'>
  <img src="./images/SR Construction logo.jpg" alt="logo" className="sr-logo" />
  <p>SR Construction</p>
</div>
<div className='header2'>
<table className='navbar table'><tr>
      <Link to="/"><td><button className='home-nav'>Home</button></td></Link>
      <Link to="/about"><td><button>About</button></td></Link>
     <Link to="/buildtrack"> <td><button>Project</button></td></Link>
      <Link to="/contract"><td><button>Contract</button></td></Link>
    </tr>
  </table>
</div>
</div>
);
export default NavBarAll