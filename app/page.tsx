import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { PageMotion } from "@/components/PageMotion";
import { Alamops } from "@/components/showcases/Alamops";
import { Albedo } from "@/components/showcases/Albedo";
import { BetterLive } from "@/components/showcases/BetterLive";
import { Fanstories } from "@/components/showcases/Fanstories";
import { InnovacionFiscal } from "@/components/showcases/InnovacionFiscal";
import { Summary } from "@/components/Summary";

export default function Page() {
  return (
    <PageMotion>
      <Hero />
      <main>
        <Summary />
        <Fanstories />
        <Alamops />
        <InnovacionFiscal />
        <BetterLive />
        <Albedo />
      </main>
      <Contact />
    </PageMotion>
  );
}
