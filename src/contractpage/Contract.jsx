import { Link } from 'react-router-dom'
import NavBarAll from '../NavBarAll'

import './Contract.css'
export default function Contract(){
    
    return(
        <>
        <section>
            <NavBarAll/>
        </section>
        <section >
            <div className='con-center'>
        <div className='con-left-img'></div>
        <div className='con-back-img'>
            <b><p>Thank you for Get a Contract With 
            SR Construction</p></b>
            <p className='line'><b>Crafting Durable Roads, Strengthening Lifelines for Communities.</b></p>
            <div className="form-container">
              <form className='req' >
              <table className='req-t'>
                <tr>
                <td><label>Customer Name:</label></td>
                <td><input type="text" name="name"  required /></td>
                </tr>
                <tr>
                <td><label>Location:</label></td>
                <td><input type="text" name="location"   required /></td>
        </tr>
        <tr>
                <td><label>Phone Number:</label></td>
                <td><input type="number" name="phone"   required /></td>
        </tr>
        <tr>
                <td><label>Requirements:</label></td>
                <td><textarea name="text"  required /></td>
        </tr>
        <tr>
                <td><label>Project Type:</label></td>
                <td><select name="projectType" required>
                  <option value="">Select Project Type</option>
                  <option value="Road Construction">Road Construction</option>
                  <option value="Building Construction">Building Construction</option>
                  <option value="Bridge Construction">Bridge Construction</option>
                </select></td>
        </tr>
        <tr>
              <td><label>Budget (in INR):</label></td> 
                <td><input type="number" name="budget" required /></td>
        </tr>
                <Link to="/login"><button className='bb' type="submit">Login to Continue</button></Link>
        </table>
      </form>
    </div>
        </div>
        </div>
        </section>
        </>
    )
}