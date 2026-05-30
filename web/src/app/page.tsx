import { Hero } from "@/components/sections/Hero";
import { TrustedClients } from "@/components/sections/TrustedClients";
import { Services } from "@/components/sections/Services";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Coverage } from "@/components/sections/Coverage";
import { Tracking } from "@/components/sections/Tracking";
import { ProcessFlow } from "@/components/sections/ProcessFlow";
import { Testimonials } from "@/components/sections/Testimonials";
import { Insight } from "@/components/sections/Insight";
import { About } from "@/components/sections/About";
import { Faq } from "@/components/sections/Faq";
import { QuoteCta } from "@/components/sections/QuoteCta";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedClients />
      <Services />
      <WhyChooseUs />
      <Coverage />
      <Tracking />
      <ProcessFlow />
      <Testimonials />
      <Insight />
      <About />
      <Faq />
      <QuoteCta />
    </>
  );
}
