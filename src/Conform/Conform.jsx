import { Link } from 'react-router-dom'
import NavBarAll from '../NavBarAll'

import './Conform.css'
export default function Conform(){
    
    return(
        <>
        <section>
            <NavBarAll/>
        </section>
        <section>
            <div className='conf-center'>
        <div className='conf-left-img'></div>
     <div className='conf-back-img'>
         <b><p>Thank you for Getting a Contract With 
         SR Construction</p></b><br /><br /><br />
        
         
            <h3 className='conformation'>Your Project has been conformed</h3>

            <Link to="/status"><button type="sts-butt" className="sts-btn">Check Status</button></Link>
            <Link to="/admin"><button type="ad-btn" className='sts-btn'>Admin</button></Link>
         </div>
         </div>
        </section>
        </>
        )
    }