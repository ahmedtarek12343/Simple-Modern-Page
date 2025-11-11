import Particles from "@/components/Particles";
import { NavbarDemo } from "@/components/NavbarDemo";
import { Outlet } from "react-router";
const MainLayout = () => {
  return (
    <div className="relative">
      <div className="absolute inset-0 h-screen">
        <Particles
          particleColors={["#ffffff", "#ffffff"]}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover={true}
          alphaParticles={false}
          disableRotation={false}
        />
      </div>
      <NavbarDemo />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
