import { Link } from "react-router-dom";
import NavBarAll from "../NavBarAll";
import './Buildtrack.css'
export default function Buildtrack(){
    return(
        <>
        <section>
            <NavBarAll/>
        </section>
        <section >
        <div className='build-center'>
        <div className='build-left-img'></div>
        <div className='build-back-img'>
            <b><p>Thank you for Get a Contract With 
            SR Construction</p></b>
            <p className='line'><b>Building Roads, Building Connections, Building the Future.</b></p>
            <div className="buildtrack-frm-container">
                <form action="buildtrack-frm">
                    <table className="buildtrack-tab">
                        <tr>
              <td> <label>Expected Price (INR):</label></td> 
    <td>    <input type="number" name="expectedPrice" required /></td>
        </tr>
            <tr>
        <td><label>Length of Road (in KM):</label></td>
        <td> <input type="number" name="roadLength" required /></td>
            </tr>
        <tr>
            <td>
        <label>Urban or Rural:</label></td>
        <td><select name="areaType" required>
          <option value="">Select</option>
          <option value="Urban">Urban</option>
          <option value="Rural">Rural</option>
        </select></td>
        </tr>
        <tr>
        <td><label>Road Type:</label></td>
        <td>
        <select name="roadType" required>
          <option value="">Select</option>
          <option value="Concrete">Concrete</option>
          <option value="Asphalt">Asphalt</option>
          <option value="Gravel">Gravel</option>
          <option value="Dirt">Dirt</option>
        </select></td>
        </tr>
        <tr>
        <td><Link to="/login"><button type="button" className="submit-btn">Login To Continue</button></Link></td>
       <td> <Link to="/costest"><button type="button" className="estimator-btn">Cost Estimator</button></Link></td></tr>
        </table>
                </form>
                </div>
                </div>
            </div>
            </section>
        </>
    )
}