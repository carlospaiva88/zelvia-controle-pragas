import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Diagnosis } from "@/components/sections/Diagnosis";
import { Environments } from "@/components/sections/Environments";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { PestScope } from "@/components/sections/PestScope";
import { Process } from "@/components/sections/Process";
import { QuoteRequest } from "@/components/sections/QuoteRequest";
import { SafetyGuidance } from "@/components/sections/SafetyGuidance";
import { Services } from "@/components/sections/Services";
import { TrustBar } from "@/components/sections/TrustBar";
import { StructuredData } from "@/components/seo/StructuredData";
import { FloatingWhatsapp } from "@/components/ui/FloatingWhatsapp";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Header />

      <main id="conteudo-principal">
        <Hero />
        <PestScope />
        <TrustBar />
        <Diagnosis />
        <Services />
        <Process />
        <Environments />
        <SafetyGuidance />
        <QuoteRequest />
        <Faq />
        <FinalCta />
      </main>

      <Footer />
      <FloatingWhatsapp />
    </>
  );
}