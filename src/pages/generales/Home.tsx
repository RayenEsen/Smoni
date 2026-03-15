import Footer from "@components/generales/Footer";
import Header from "@components/generales/Header";
import HomeFaqSection from "@components/generales/HomeFaqSection";
import HomeGroupeSection from "@components/generales/HomeGroupeSection";
import HomeHeroSection from "@components/generales/HomeHeroSection";
import HomeStarSection from "@components/generales/HomeStarSection";
import HomeStepSection from "@components/generales/HomeStepSection";
import HomeTarifSection from "@components/generales/HomeTarifSection";
import Testimonials from "@components/generales/Testimonials";
import HomeFeaturesSection from "@components/generales/HomeFeaturesSection";
import HomeUnicornSection from "@components/generales/HomeUnicornSection";
import HomeNewStudentSection from "@components/generales/HomeNewStudentSection";
import HomeLocationSection from "@components/generales/HomeLocationSection";
import HomeImpactSection from "@components/generales/HomeImpactSection";

import CookieConsent from "react-cookie-consent";

const Home = () => {
  return (
    <>
      <Header />
      <HomeHeroSection />
      <HomeStarSection />
      <HomeGroupeSection />
      <HomeFeaturesSection />
      <HomeImpactSection />
      <HomeUnicornSection />
      <HomeTarifSection />
      <HomeStepSection />
      <Testimonials />
      <HomeNewStudentSection />
      <HomeLocationSection />
      <HomeFaqSection />

      <CookieConsent
        location="bottom"
        buttonText="J'ai compris"
        cookieName="myAwesomeCookieName2"
        style={{ background: "#342563", color: "#fcf492" }}
        buttonStyle={{
          background: "#fcf492",
          color: "#342563",
          fontSize: "13px",
          fontWeight: 700,
        }}
        expires={150}
      >
        Ce site Web utilise des cookies pour améliorer l'expérience utilisateur.
        {/* <span style={{ fontSize: "10px" }}>This bit of text is smaller :O</span> */}
      </CookieConsent>
      <Footer />
    </>
  );
};

export default Home;
