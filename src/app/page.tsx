
import Banner from "../components/Banner";
import CTASection from "../components/CTASection";
import FeatureCards from "../components/FeatureCards";
import FeatureSection from "../components/FeatureSection";
import Footer from "../components/Footer";
import TestimonialSection from "../components/TestimonialSection";
import TestimonialsSection from "../components/TestimonialsSection";

export default function Home() {
  return (
    <>
      <Banner />
      <FeatureSection/>
      <FeatureCards/>
      <div className="w-full bg-white h-[120vh]"> 
        <TestimonialSection/>
        <TestimonialsSection/>
        <CTASection/>
      </div>
      <Footer/>
    </>
  );
}
