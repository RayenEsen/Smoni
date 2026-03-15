import AllService from "@components/generales/AllService";
import Footer from "@components/generales/Footer";
import Header from "@components/generales/Header";
import HomeFaqSection from "@components/generales/HomeFaqSection";
import HomeNewStudentSection from "@components/generales/HomeNewStudentSection";
import Testimonials from "@components/generales/Testimonials";

const Service = () => {
  return (
    <>
      <Header />
      <AllService />
      <Testimonials />
      <HomeFaqSection />
      <HomeNewStudentSection />
      <Footer />
    </>
  );
};

export default Service;
