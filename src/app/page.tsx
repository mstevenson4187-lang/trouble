import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Promise from "@/components/Promise";
import Services from "@/components/Services";
import CrewTeaser from "@/components/CrewTeaser";
import TroubleBlack from "@/components/TroubleBlack";
import InquiryForm from "@/components/InquiryForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Promise />
        <Services />
        <CrewTeaser />
        <TroubleBlack />
        <InquiryForm />
      </main>
      <Footer />
    </>
  );
}
