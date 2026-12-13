import { ArrowDown, Github } from "lucide-react";
import profileImg from "../assets/profile.jpg"; // apni image ka actual path yaha use karein

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4"
    >
      <div className="container max-w-4xl mx-auto text-center z-10">
        <div className="space-y-6">
          {/* Profile Image */}
          <div className="flex justify-center mb-6">
            <img
              src={profileImg}
              alt="Awsiyan Waghe - Full Stack Developer"
              className="w-32 h-32 md:w-40 md:h-40 p-1 rounded-full object-cover shadow-lg border-4 border-primary opacity-0 animate-fade-in"
            />
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className="opacity-0 animate-fade-in">Hi, I'm</span>
            <span className="text-primary opacity-0 animate-fade-in-delay-1">
              {" "}
              Awsiyan
            </span>
            <span className="text-gradient ml-2 opacity-0 animate-fade-in-delay-2">
              {" "}
              Waghe
            </span>
          </h1>

          {/* Role */}
          <p className="text-base md:text-lg font-medium text-primary opacity-0 animate-fade-in-delay-2">
            Full Stack Developer
          </p>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in-delay-3">
            Full-stack developer specializing in Next.js and the MERN stack,
            building REST APIs, secure authentication and AI-powered web apps.
          </p>

          {/* Buttons */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4 opacity-0 animate-fade-in-delay-4">
            <a href="#projects" className="cosmic-button">
              View My Work
            </a>

            <a
              href="https://github.com/awsiyanwaghe"
              target="_blank"
              rel="noopener noreferrer"
              className="cosmic-button cosmic-button-outline inline-flex items-center gap-2"
            >
              <Github className="h-5 w-5" />
              GitHub
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-sm text-muted-foreground mb-2">Scroll</span>
        <ArrowDown className="h-5 w-5 text-primary" />
      </div>
    </section>
  );
};