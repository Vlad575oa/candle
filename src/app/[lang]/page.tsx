import Hero from "@/components/Hero/Hero";
import Collection from "@/components/Collection/Collection";
import FeaturedProduct from "@/components/FeaturedProduct/FeaturedProduct";
import BrandStory from "@/components/BrandStory/BrandStory";
import Testimonials from "@/components/Testimonials/Testimonials";
import ServiceHighlights from "@/components/ServiceHighlights/ServiceHighlights";
import Footer from "@/components/Footer/Footer";
import Header from "@/components/Header/Header";
import StickyBottomBar from "@/components/StickyBottomBar/StickyBottomBar";
import TelegramWidget from "@/components/TelegramWidget/TelegramWidget";
import { getDictionary } from "@/dictionaries";

export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "ru" }];
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale = lang as "en" | "ru";
  const dict = await getDictionary(lang);

  return (
    <main>
      <Header dict={dict} lang={locale} />
      <Hero dict={dict} />
      <Collection dict={dict} />
      <BrandStory dict={dict} />
      <FeaturedProduct dict={dict} />
      <Testimonials dict={dict} />
      <ServiceHighlights dict={dict} />
      <Footer dict={dict} lang={locale} />
      <StickyBottomBar dict={dict} />
      <TelegramWidget dict={dict} />
    </main>
  );
}
