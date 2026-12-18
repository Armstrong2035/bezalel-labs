import { Approach } from "@/components/home/approach";
import { Capabilities } from "@/components/home/capabilities";
import { Contact } from "@/components/home/contact";
import { Hero } from "@/components/home/hero";
import { Process } from "@/components/home/process";
import { Studio } from "@/components/home/studio";
import { Work } from "@/components/home/work";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Approach />
      <Capabilities />
      <Work />
      <Process />
      <Studio />
      <Contact />
    </>
  );
}
