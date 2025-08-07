import {Link} from "react-router-dom"

export default function Service(){
    return(
        <>
        <section className="services">
        <h2>Our Services</h2>
        
    <div className="service-container">
      {/* First Row - Text */}
      <div className="service-text-row">
        <div className="service">Heavy Foundation</div>
        <div className="service">Blueprint</div>
        <div className="service">Safety Assurance</div>
        <div className="service">Trusted Works</div>
      </div>

      {/* Second Row - Images */}
      <div className="service-images-row">
        <div className="service">
          <img src="./images/foundation.jpeg" alt="Heavy Foundation" />
        </div>
        <div className="service">
          <img src="./images/blueprint.jpeg" alt="Blueprint" />
        </div>
        <div className="service">
          <img src="./images/safty.jpeg" alt="Safety Assurance" />
        </div>
        <div className="service">
          <img src="./images/trusted.jpg" alt="Trusted Work" />
        </div>
      </div>
    </div>
     </section>

      <section className="portfolio">
        <h2>Portfolio</h2>
        
        <div className="portfolio-items">
          <img src="./images/portfolio1.jpg" alt="Portfolio" className="portfolio-img" />
          <img src="./images/img1.jpg" alt="Portfolio" className="portfolio-img" />
          <img src="./images/image2.png" alt="Portfolio" className="portfolio-img" />
        </div>
      </section>
      <section className="testimonials">
        <h2>Testimonials</h2>
        <div className="testimonial-items">
          <blockquote className="testimonial">"SR Construction has been our go-to choice for road construction projects. Their professionalism, dedication to quality, and timely completion of work are unmatched. They have truly set a benchmark for excellence in the industry."<br/><img src="./images/rajesh.jpg" alt="review" className="ma-contract" />
          <p>Rajesh Kumar, Project Manager, Tamil Nadu Government</p></blockquote>
          <blockquote className="testimonial">"We’ve partnered with SR Construction on multiple projects over the years. Their team consistently delivers high-quality roads that meet government standards. Their attention to detail and focus on safety is commendable."<br/><img src="./images/raguvaran.jpg" alt="review" className="ma-contract" />
          <p> Raguvaran, Civil Engineer, Union Office Projects</p>
       </blockquote>
        </div>
        </section>
        <section className="make-contract-bottom">
        <div>
        
          <Link to="/contract"><button className="make-contract-bottom">Make Contract</button></Link>
        </div>
      </section>
        </>
    )
}