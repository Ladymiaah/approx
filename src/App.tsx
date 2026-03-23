import Features from "./component/Features";
import Footer from "./component/Footer";
import HeroSection from "./component/HeroSection";
import Navbar from "./component/Navbar";
import Questions from "./component/Questions";

const Home: React.FC = () => {
  return(
    <div className="">'
      <Navbar />
      <HeroSection />
      <Features />
      <Questions />
      <Footer />
    </div>
  )
}

export default Home;