import { Link } from 'react-router-dom'
import NavBarAll from '../NavBarAll'

import './CostEst.css'
export default function CostEst(){
    
    return(
        <>
        <section>
            <NavBarAll/>
        </section>
         <section >
         <div className='cost-center'>
     <div className='cost-left-img'></div>
     <div className='cost-back-img'>
         <b><p>Thank you for Getting a Contract With 
         SR Construction</p></b>
         
         
         <div className='est'>
             <form action="cst-est-frm">
            <table className="tbl-est">
                <tr className='tbl-nm'>Cost Estimator</tr>
                        <tr>
              <td> <label>Project Name:</label></td> 
    <td>    <input type="text" name="P-name" required /></td>
        </tr>
            <tr>
        <td><label>Clint Name:</label></td>
        <td> <input type="text" name="c-name" required /></td>
            </tr>
        <tr>
            <td>
        <label>Project Type</label></td>
        <td><select name="p-typr" required>
          <option value="">Select</option>
          <option value="Road">Road</option>
          <option value="Building">Building</option>
          <option value="Concrete">Concrete</option>
          <option value="Asphalt">Asphalt</option>
          <option value="Gravel">Gravel</option>
          <option value="Dirt">Dirt</option>
        </select></td>
        </tr>
        <tr>
        <td><label>Estimation Date</label></td>
        <td>
        <input type="date" name="est-date" min="2024-01-01" max="2025-12-31"/>
        </td>
        </tr>
        <tr>
        <td><Link to="/"><button type="butt" className="check-btn">Check Amount</button></Link></td>
       <td> <Link to="/conform"><button type="butt" className="conform-btn">Conform Project</button></Link></td></tr>
        </table>
                
            </form>
         </div>
         </div>
         </div>
         </section></>
    )
}