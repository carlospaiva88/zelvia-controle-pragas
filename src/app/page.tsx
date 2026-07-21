import { Header } from "@/components/layout/Header";
import { Diagnosis } from "@/components/sections/Diagnosis";
import { Environments } from "@/components/sections/Environments";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { SafetyGuidance } from "@/components/sections/SafetyGuidance";
import { Services } from "@/components/sections/Services";
import { TrustBar } from "@/components/sections/TrustBar";

export default function Home() {
  return (
    <>
      <Header />

      <main id="conteudo-principal">
        <Hero />
        <TrustBar />
        <Diagnosis />
        <Services />
        <Process />
        <Environments />
        <SafetyGuidance />
      </main>
    </>
  );
}