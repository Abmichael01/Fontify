import GridBackground from "./components/GridBackground";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";


export default function App() {
  return (
    <div className="bg-[#000] min-h-screen">
      <GridBackground />
      <Header />
      <HeroSection />
    </div>
  )
}
