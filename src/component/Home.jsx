import IMG from "../assets/bottom-shoes-isolated-black-background.jpg";
import About from "./About.jsx"
import Shoe from "./Shoe.jsx"
import Contact from "./Contact.jsx"
import "./Home.css";

export default function Home(){
    return(
        <div className = "all" >
            <img src= {IMG} alt="" className="img"/>
            <div className="arr1">
                <div className="p-div">
                    <p className="heading-tag">Shoe <span>cap</span></p>
                </div>
                <nav className="nav">
            <ul>
                <li><a href="#about">About</a></li>
                <li><a href="#shoe">Shoe</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
      </nav>
                <div className="txt">
                    <p>Get your shoes at an <span className="afford">affordable</span> price</p>
                    <p className="p"><i>...All brands are available</i></p>
                    <a href="http://wa.me/08065697080" className="but">Get in Touch</a>
                </div>
            </div>
            <section id="about">
        <About />
      </section>

            <section id="shoe">
        <Shoe />
      </section>
            <section id="contact">
        <Contact />
      </section>
        </div>
    );
}