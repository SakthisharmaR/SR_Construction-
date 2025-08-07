import Bottom from "./Bottom.jsx";
import Navbar from "./Navbar";
import NavBarAll from "./NavBarAll.jsx";
import Service from "./Service.jsx";
const Home = () => (
    <div className="home">
      <section>
        <NavBarAll />
      </section>
      <section>
        <Navbar />
      </section>
      <section>
        <Service/>
      </section>
      <section>
        <Bottom/>
      </section>
    </div>
  );
  
  export default Home;
  