import { Link } from 'react-router-dom'
import NavBarAll from '../NavBarAll'

import './Status.css'
export default function Status(){
    
    return(
        <>
        <section>
            <NavBarAll/>
        </section>
        <section>
            <div className='stas-center'>
        <div className='stas-left-img'></div>
     <div className='stas-back-img'>
         <b><p>Thank you for Getting a Contract With 
         SR Construction</p></b>
         <div className='sts'>
             <form action="sts-est-frm">
            <table className="tbl-sts">
                <tr className='tbl-sc'>Status Checker</tr>
                        <tr>
              <td> <label>Contract ID</label></td> 
    <td>    <input type="Number" name="P-id" required /></td>
        </tr>
            <tr>
        <td><label>Clint Name:</label></td>
        <td> <input type="text" name="c-name" required /></td>
            </tr>
            <tr><button type="button" className="butt-sts">Enter</button></tr>
            </table>
                </form>
         </div>
         </div>
         </div>
         </section>
        </>
    )
}