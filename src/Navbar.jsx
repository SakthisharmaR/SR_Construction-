import './Navbar.css'
import { Link } from "react-router-dom"
const Navbar = () => (

<>
<section className="top-bar">

      <section className='welcome'>
        <div className='welcome-to-sr'>
          <h2 className='sr-para'>Welcome to SR Construction,</h2>
          <p className='sr-paras'>A trusted name in road construction since 1998. Based in Tamil Nadu, India, we specialize in civil road contracts, delivering excellence in infrastructure development for over two decades.<br/>
        <button className='sr-btn'><Link to="/contract">Make Contract</Link></button></p>
        </div>
      </section>
      <section className="make-contract">
        <div className='inline-img'></div>
        <Link to="/status"><button className="contract">Status Checker</button></Link>
        <div className='center-nav'>
          <div className='left-img'></div>
          
          <div className='inline-para'>
            <div className='inline-para-text'>
            <b>We Are a Team of Dedicated Civil Engineers and Road Builders,</b> 
            <p className='about-nav'>Since 1998, SR Construction has been committed to excellence in road construction. Based in Tamil Nadu, India, we specialize in civil road contracts, focusing primarily on government union office projects.
              With decades of experience, we take pride in delivering high-quality infrastructure that stands the test of time. Our passion for precision and efficiency drives every project we undertake, ensuring that we contribute to the progress and development of the communities we serve.
              Let us build the roads to a brighter future together.</p>
              <Link to="/about">  <button className="btn">Read More</button></Link>
              </div>
          </div>
          
        </div>
        
      </section>

</section>
</>
  );
  export default Navbar;