import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";

export default function Home() {
  return (
    <>
      <Header />

      <main id="conteudo-principal">
        <Hero />
        <TrustBar />
      </main>
    </>
  );
}