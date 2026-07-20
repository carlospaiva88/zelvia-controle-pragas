import { Header } from "@/components/layout/Header";
import { Diagnosis } from "@/components/sections/Diagnosis";
import { Hero } from "@/components/sections/Hero";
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
      </main>
    </>
  );
}