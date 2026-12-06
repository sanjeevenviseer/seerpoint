import {
  Approach,
  Architecture,
  Contact,
  DataFoundry,
  Hero,
  Industries,
  Partner,
  ProofBar,
  ProofSprint,
  Services,
  Technology,
  Vision,
  WhyUs,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Hero />
      <ProofBar />
      <Vision />
      <Services />
      <DataFoundry />
      <Architecture />
      <Partner />
      <Industries />
      <Technology />
      <WhyUs />
      <Approach />
      <ProofSprint />
      <Contact />
    </>
  );
}
