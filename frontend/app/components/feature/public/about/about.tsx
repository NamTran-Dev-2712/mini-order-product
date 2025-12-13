import AboutHero from "./about-hero";
import AboutValues from "./about-values";
import AboutStats from "./about-stats";
import AboutTeam from "./about-team";

const About = () => {
  return (
    <div className="min-h-screen">
      <AboutHero />
      <AboutStats />
      <AboutValues />
      <AboutTeam />
    </div>
  );
};

export default About;
