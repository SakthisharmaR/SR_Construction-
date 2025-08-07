import { Link } from 'react-router-dom'
import NavBarAll from '../NavBarAll'

import './Admin.css'
export default function Admin(){
    
    return(
        <>
        <section>
            <NavBarAll/>
        </section>
        <section>
            <div className='ad-center'>
        <div className='ad-left-img'></div>
     <div className='ad-back-img'>
         <b><p>WellCome back Admin</p></b>
         
         <div className='ad'>
             <form action="ad-ad-frm">
            <table className="tbl-ad">
                <tr className='tbl-ad'>Admin</tr>
                        <tr>
              <td> <label>Founder</label></td> 
    <td>    <input type="text" name="P-name" required /></td>
        </tr>
            <tr>
        <td><label>Total Projects</label></td>
        <td> <input type="number" name="c-name" required /></td>
            </tr>
        <tr>
            <td>
        <label>Current Project</label></td>
        <td><input type="text" /></td>
        </tr>
        <tr>
        <td><label>Task in Progress</label></td>
        <td>
        <input type="number" name="number"/>
        </td>
        </tr>
        
        </table>
                
            </form>
            </div>
         </div>
         </div>
         </section>
        </>
    )
}