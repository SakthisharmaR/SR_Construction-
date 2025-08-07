import { Link } from "react-router-dom";
import NavBarAll from "../NavBarAll";
import './Signup.css'
export default function Signup(){
    return(<>
    <section>
        <NavBarAll/>
    </section>
    <section >
        <div className='signup-center'>
        <div className='signup-left-img'></div>
        <div className='signup-back-img'>
            <b><p>WelCome to
            SR Construction</p></b>
            <p className='line'><b>Building Roads, Building Connections, Building the Future.</b></p>
            <div className="signup-container">
      <form className="signup-form" >
        <h2 className="signup-title">Create an Account</h2>

        <label className="signup-label">Full Name:</label>
        <input type="text" name="fullName" className="signup-input"  />

        <label className="signup-label">Email:</label>
        <input type="email" name="email" className="signup-input" />

        <label className="signup-label">Password:</label>
        <input type="password" name="password" className="signup-input"  />

        <label className="signup-label">Confirm Password:</label>
        <input type="password" name="confirmPassword" className="signup-input"  />

        <label className="signup-label">Phone</label>
        <input type="number" name="phone" className="signup-input"  />

      <Link to ="/buildtrack">  <button type="submit" className="signup-btn">Sign Up</button></Link>
      </form>
    </div>
            </div>
            </div>
            </section>
    </>)
}