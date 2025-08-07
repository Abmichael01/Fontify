// import Demo from "./components/Demo";
import GridBackground from "./components/GridBackground";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";

export default function App() {
  return (
    <div className="pb-20">
      <div className="bg-[#1359d1] min-h-[100vh] relative pb-20">
        <GridBackground />
        <Header />
        <HeroSection />
      </div>
      {/* <Demo /> */}
    </div>
  );
}
