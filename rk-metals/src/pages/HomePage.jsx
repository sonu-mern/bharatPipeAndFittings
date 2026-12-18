import { Helmet } from "react-helmet-async";
import HeroSlider from "../components/HeroSlider/HeroSlider";
import Marquee from "../components/Marquee/Marquee";
import BuySellSection from "../components/BuySellSection/BuySellSection";
import ProductSection from "../components/ProductSection/ProductSection";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";
import GradeCompare from "../components/GradeCompare/GradeCompare";
import Achievements from "../components/Achievements/Achievements";
import IndustriesSection from "../components/IndustriesSection/IndustriesSection";
import { useI18n } from "../i18n/i18nContext";
import { constantValue } from "../utils/constantValue";

const HomePage = () => {
  const { t, lang, localeUrl } = useI18n();
  const { companyName, siteUrl, phones, companyEmail, city } = constantValue;
  const description = t("home.description");

  return (
    <>
      <Helmet>
        <title>{t("home.title")}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={localeUrl("/")} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: companyName,
            url: localeUrl("/"),
            image: `${siteUrl}/og-image.png`,
            description,
            inLanguage: lang,
            telephone: phones.map((p) => `+${p.number}`),
            email: companyEmail,
            address: {
              "@type": "PostalAddress",
              addressLocality: city,
              addressRegion: "Maharashtra",
              addressCountry: "IN",
            },
            areaServed: "IN",
          })}
        </script>
      </Helmet>

      <HeroSlider />
      <Marquee items={t("home.ticker")} variant="gold" label={t("home.tickerLabel")} />
      <BuySellSection />
      <ProductSection />
      <WhyChooseUs />
      <GradeCompare />
      <Achievements />
      <Marquee items={t("home.assurance")} variant="dark" speed={46} label={t("home.assuranceLabel")} />
      <IndustriesSection />
    </>
  );
};

export default HomePage;
