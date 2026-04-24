import BaguiAppComingSoon from "./BaguiAppComingSoon";
import BaguiBot from "./BaguiBot";
import BaguiExperience from "./BaguiExperience";
import BaguiwearHomeMarketing from "./BaguiwearHomeMarketing";
import BaguiwearMarketing from "./BaguiwearMarketing";
import BaguiwearShop from "./BaguiwearShop";
import CookieBanner from "./CookieBanner";
import HeroBanner from "./HeroBanner";



export default function HomePage() {
  return (
    <div className="min-h-screen w-full bg-gray-100 flex flex-col">
      {/* Aquí se van montando los componentes de la página */}
      <HeroBanner />
      <BaguiBot />
      <CookieBanner />
      <BaguiwearShop />
      <BaguiAppComingSoon />
      <BaguiwearMarketing />
      <BaguiExperience />
    </div>
  );
}
