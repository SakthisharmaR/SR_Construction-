import { Link } from 'react-router-dom'
import NavBarAll from '../NavBarAll'

import './Login.css'
export default function Login(){
    
    return(
        <>
        <section>
            <NavBarAll/>
        </section>
        <section >
        <div className='login-center'>
        <div className='login-left-img'></div>
        <div className='login-back-img'>
            <b><p>WelCome to SR Construction</p></b>
            <p className='line'><b>Crafting Durable Roads, Strengthening Lifelines for Communities.</b></p>
    <div className="login-container">
      <form className="login-form" >
       <h2 className="login-title">Sign In</h2>

        <label className="login-label">User Name:</label>
        <input type="text" name="username" className="login-input"  />

        <label className="login-label">Password:</label>
        <input type="password" name="password" className="login-input"  />

        <Link to='/buildtrack'> <button type="submit" className="login-btn">Sign In</button></Link>
        <p className='dnt'>Don't have an account?</p>
        <Link to="/signup"><button type='submit' className='dnt-btn'>Sign Up</button></Link>
      </form>
    </div>
            </div>
            </div>
            </section>
        </>
    )
}