import { Metadata } from "next";
import { getDictionary, LangProps } from "@/lib/dictionaries";
import { Hero } from "./components/hero";
import { Features } from "./components/features/features";
import { Footer } from "./components/footer/footer";

export const metadata: Metadata = {
  title: "Plum Blossoms",
};

// Template:
// https://launch-pad-roan.vercel.app/en
// https://github.com/PaddleHQ/paddle-mobile-web-payments-starter
export default async function IndexPage({ params }: LangProps) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

    return (
    <>
      <Hero {...dict} />
      {/* <Showcase /> */}
      {/* <Quote /> */}
      <Features {...dict} />
      {/* <Testimonials /> */}
      {/* <FAQs /> */}
      <Footer {...dict} />
    </>
  );
}
