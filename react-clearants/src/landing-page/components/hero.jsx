import React from "react";


const Hero = () => {
  return (
    <section className="w-full flex justify-center items-center bg-[#0B111C] text-white px-6 md:px-10 lg:px-16 py-20 relative overflow-hidden">
      {/* Gradient background overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B111C] to-[#1C0F17] opacity-90"></div>

      <div className="relative z-10 w-full max-w-7xl flex flex-col md:flex-row items-center justify-between">
        {/* Left Content */}
        <div className="md:w-1/2 space-y-6 text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-semibold leading-snug">
            Revolutionizing{" "}
            <span className="text-[#E63946]">DevSecOps</span>
            <br />
            with <span className="text-[#F1FAEE]">Simplicity</span> and{" "}
            <span className="text-[#F1FAEE]">Agility</span>
          </h1>

          <p className="text-[#A8B2C1] text-base md:text-lg leading-relaxed">
            Clearants is a comprehensive platform that combines security testing
            and DevSecOps tools into one dashboard. Its modular features help
            companies across various industries safeguard their business from
            the development stage.
          </p>

          <button className="bg-[#E63946] text-white font-medium px-6 py-3 rounded-lg shadow-[0_0_15px_#E63946] hover:shadow-[0_0_25px_#E63946] transition">
            Live Demo
          </button>

          {/* Stats */}
          <div className="flex justify-center md:justify-start items-center gap-8 pt-6">
            <div>
              <p className="text-3xl font-semibold text-white">100+</p>
              <p className="text-sm text-[#E63946] mt-1">Users</p>
            </div>
            <div>
              <p className="text-3xl font-semibold text-white">4y</p>
              <p className="text-sm text-[#E63946] mt-1">Experience</p>
            </div>
            <div>
              <p className="text-3xl font-semibold text-white">1000+</p>
              <p className="text-sm text-[#E63946] mt-1">Projects</p>
            </div>
          </div>
        </div>

        {/* Right Image
        <div className="md:w-1/2 flex justify-center md:justify-end mt-10 md:mt-0">
          <img
            src={logoHero}
            alt="Hero Logo"
            className="w-64 md:w-80 lg:w-96 drop-shadow-[0_0_40px_rgba(230,57,70,0.5)]"
          />
        </div> */}
      </div>
    </section>
  );
};

export default Hero;
