import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import Dither from "@/components/Dither";
import { Suspense } from "react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      {/* Dithered Animated Background */}
      <div style={{ width: '100%', height: '100vh', position: 'fixed', top: 0, left: 0, zIndex: -1 }}>
        <Suspense fallback={<div style={{ width: '100%', height: '100%', background: '#000' }} />}>
          <Dither
            waveColor={[0.8, 0.8, 0.8]}
            disableAnimation={false}
            enableMouseInteraction={true}
            mouseRadius={0.5}
            colorNum={8}
            waveAmplitude={0.4}
            waveFrequency={2.5}
            waveSpeed={0.03}
            pixelSize={1.5}
          />
        </Suspense>
      </div>
      <div className="min-h-screen flex items-center justify-center px-4 relative z-10">
        <div className="text-center space-y-8 max-w-4xl mx-auto">
          <div className="flex justify-center mb-8">
            <div className="backdrop-blur-md bg-black/60 border border-white/10 rounded-full px-8 py-4 flex items-center gap-4 shadow-lg">
              <span className="text-2xl font-bold text-white">⚛️ React Bits</span>
              <nav className="flex gap-8 ml-8">
                <a href="#" className="text-white/80 hover:text-white font-medium text-lg">Home</a>
                <a href="#" className="text-white/80 hover:text-white font-medium text-lg">Docs</a>
              </nav>
            </div>
          </div>
          <div className="mb-6">
            <span className="inline-block px-6 py-2 rounded-full bg-black/60 border border-white/10 text-white/80 font-medium text-lg shadow">✨ New Background</span>
          </div>
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg leading-tight">
              Retro dithered waves to<br />
              enhance your UI
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
            <Button
              onClick={() => navigate("/predictions")}
              className="px-8 py-4 text-lg font-medium bg-white text-black 
                       hover:bg-gray-100 transition-all duration-300 rounded-full 
                       hover:scale-105 drop-shadow-lg"
            >
              Get Started
            </Button>
            <Button
              onClick={() => navigate("/markets")}
              variant="outline"
              className="px-8 py-4 text-lg font-medium bg-black/60 border-white/10 
                       hover:bg-black/80 transition-all duration-300 rounded-full hover:scale-105
                       backdrop-blur-md drop-shadow-lg text-white"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Index;