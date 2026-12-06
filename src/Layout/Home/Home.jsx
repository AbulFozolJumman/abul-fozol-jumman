import AboutMe from "./AboutMe/AboutMe";
import ContactMe from "./ContactMe/ContactMe";
import Projects from "./Projects/Projects";

import { Reveal } from "@awesome-reveal/react";
import Navbar from "../Navbar/Navbar";
import Hill1 from "../../assets/hill1.png";
import Hill2 from "../../assets/hill2.png";
import Hill3 from "../../assets/hill3.png";
import Hill4 from "../../assets/hill4.png";
import Hill5 from "../../assets/hill5.png";
import Tree from "../../assets/tree.png";
import Leaf from "../../assets/leaf.png";
import Plant from "../../assets/plant.png";
import { useRef, useEffect } from "react";

const Home = () => {
  const textRef = useRef(null);
  const leafRef = useRef(null);
  const hill4Ref = useRef(null);
  const hill5Ref = useRef(null);

  useEffect(() => {
    const text = textRef.current;
    const leaf = leafRef.current;
    const hill4 = hill4Ref.current;
    const hill5 = hill5Ref.current;

    function handleScroll() {
      const value = window.scrollY;

      text.style.marginTop = value * 1.5 + "px";
      leaf.style.top = value * -1.5 + "px";
      leaf.style.left = value * 1.5 + "px";
      hill5.style.right = value * -1.5 + "px";
      hill4.style.left = value * -1.5 + "px";
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Navbar />
      <div className="flex items-center relative justify-center h-screen bg-white">
        <img className="absolute bottom-0 w-full" src={Hill1} alt="Hill1" />
        <img
          className="absolute bottom-0 left-0 w-full"
          src={Hill2}
          alt="Hill2"
          id="hill2"
        />
        <img
          className="absolute bottom-0 right-0 w-full"
          src={Hill3}
          alt="Hill3"
          id="hill3"
        />
        <img
          className="absolute bottom-0 left-0 w-full"
          src={Hill4}
          alt="Hill4"
          ref={hill4Ref}
        />
        <img
          className="absolute bottom-0 right-0 w-full"
          src={Hill5}
          alt="Hill5"
          ref={hill5Ref}
        />
        <img
          className="absolute bottom-0 w-full"
          src={Tree}
          alt="Tree"
          id="tree"
        />
        <img
          className="absolute top-0 right-0 w-full"
          src={Leaf}
          alt="Leaf"
          ref={leafRef}
        />
        <div className="absolute" ref={textRef}>
          <Reveal duration={1300} from={{ x: "-100%" }}>
            <h1 className="text-[8vw] md:text-[6vw] md:text-[#fff] text-[#003329] font-bold text-center">
              ABUL FOZOL JUMMAN
            </h1>
          </Reveal>
          <Reveal duration={1300} from={{ x: "100%" }}>
            <p className="md:text-[4vw] text-[6vw] md:text-[#fff] text-[#003329] font-bold text-center">
              Full Stack Web Developer
            </p>
          </Reveal>
        </div>
        <img className="absolute bottom-0 w-full" src={Plant} alt="Plant" />
      </div>
      <div className="relative bg-[#003329]">
        <AboutMe></AboutMe>
        <Projects></Projects>
        <ContactMe></ContactMe>
      </div>
    </>
  );
};

export default Home;
