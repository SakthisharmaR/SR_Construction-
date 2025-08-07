import './Bottom.css'
import { Link } from "react-router-dom";
const Bottom=()=>(
  <>
   <section className="bottom-box">
    <section className="bottom-sr-about">
    <div className="sr-bottom">
      <div className="sr-container">
    <img src="./images/SR Construction logo.jpg" alt="logo" className="sr-logo" /><h2> SR Construction</h2>
    </div>
      <blockquote className="">At SR Construction, we take pride in our commitment to quality, safety, and timely completion of projects. We have worked extensively on government projects, focusing on union office road construction, contributing to the region’s connectivity and growth.
        With a legacy of trust and expertise, SR Construction continues to pave the way for progress, ensuring every project meets the highest standards of engineering and efficiency.</blockquote>
        </div>
  <section className="quick-links">
    <h2>Quick Links</h2>
    <Link to="/"><h5>Home</h5></Link>
    <Link to="/about"><h5>About</h5></Link>
    <Link to="/buildtrack"><h5>Project</h5></Link>
    <Link to="/contract"><h5>Contract</h5></Link>
    <div className="quick-links">

    </div>
    </section>
    <section>
      <h2>Contact</h2>
      <div className="contact-bottom">
        <p>2/225 Sivan Kovil street Rayappanur , Kallakurichi Dt, TamilNadu</p>
        <p> +91 6380585973</p>
      </div>
    </section>
  
  </section>
  
    </section>
    </>
);
export default Bottom;