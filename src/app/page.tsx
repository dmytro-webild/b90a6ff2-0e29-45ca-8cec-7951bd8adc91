"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TeamCardSix from '@/components/sections/team/TeamCardSix';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="small"
        sizing="largeSmallSizeMediumTitles"
        background="fluid"
        cardStyle="solid"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Team",
          id: "team",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="LUXUS"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "radial-gradient",
      }}
      title="Mastering the Art of Grooming"
      description="Experience the pinnacle of traditional barbering and modern grooming at Luxus Barbershop in Traunreut. We combine precision, style, and relaxation in every cut."
      kpis={[
        {
          value: "10+",
          label: "Years Experience",
        },
        {
          value: "5000+",
          label: "Happy Clients",
        },
        {
          value: "100%",
          label: "Customer Satisfaction",
        },
      ]}
      enableKpiAnimation={true}
      imageSrc="http://img.b2bpic.net/free-photo/close-up-details-hairdresser-salon_23-2149205860.jpg"
      imageAlt="Luxus Barbershop Interior"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/barber-shop-retro-vintage-style_1150-17931.jpg",
          alt: "barber shop retro vintage style",
        },
        {
          src: "http://img.b2bpic.net/free-photo/professional-barber-shop-chairs-close-up_23-2148353478.jpg",
          alt: "Professional barber shop chairs close-up",
        },
        {
          src: "http://img.b2bpic.net/free-photo/barber-shop-interior_1163-2009.jpg",
          alt: "Barber shop interior",
        },
        {
          src: "http://img.b2bpic.net/free-photo/barber-tools-wooden-background-table_627829-6236.jpg",
          alt: "Barber tools on wooden background table",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-details-hairdresser-salon_23-2149205860.jpg",
          alt: "luxury barber shop interior professional",
        },
      ]}
      avatarText="Join 5000+ satisfied gentlemen"
      marqueeItems={[
        {
          type: "text",
          text: "Classic Cuts",
        },
        {
          type: "text",
          text: "Precision Fades",
        },
        {
          type: "text",
          text: "Hot Towel Shaves",
        },
        {
          type: "text",
          text: "Premium Grooming",
        },
        {
          type: "text",
          text: "Expert Styling",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Our Philosophy of Precision",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/silver-machine-haircut_140725-8078.jpg",
          alt: "Precision Grooming",
        },
      ]}
      buttons={[
        {
          text: "Book an Appointment",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Traditional Shave",
          descriptions: [
            "Hot towel treatments",
            "Straight razor precision",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/sideways-customer-with-eyes-closed_23-2148256865.jpg",
        },
        {
          id: "f2",
          title: "Precision Cuts",
          descriptions: [
            "Modern styles",
            "Classic gentleman fades",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/master-hairdresser-prepares-face-shaving-barber-shop_613910-4252.jpg",
        },
        {
          id: "f3",
          title: "Face & Skin Care",
          descriptions: [
            "Deep facial cleanses",
            "Skincare consultations",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/relaxed-man-having-thai-herbal-head-massage-wellness-center_637285-1715.jpg",
        },
      ]}
      title="Tailored Services"
      description="Premium treatments for the modern man, ensuring you walk out looking your absolute best."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardSix
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="asymmetric-60-wide-40-narrow"
      useInvertedBackground={false}
      members={[
        {
          id: "t1",
          name: "Marcus",
          role: "Head Master",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-male-hairdresser-with-razor_23-2147839800.jpg",
        },
        {
          id: "t2",
          name: "Leo",
          role: "Stylist",
          imageSrc: "http://img.b2bpic.net/free-photo/professional-barber-man-apron-holding-shaving-brush-looking-it-being-confused_141793-37178.jpg",
        },
        {
          id: "t3",
          name: "Stefan",
          role: "Grooming Expert",
          imageSrc: "http://img.b2bpic.net/free-photo/young-girl-black-shirt-hanged-toy-camera-from-her-neck_114579-24475.jpg",
        },
      ]}
      title="Meet Your Masters"
      description="Our team of seasoned professionals dedicated to perfection."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="The best grooming experience in Traunreut. Consistent, sharp, and truly premium service."
      rating={5}
      author="Mark S."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/latino-hair-salon-owner-preparing-clients_23-2150286016.jpg",
          alt: "Client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/sensitive-man-posing-studio-side-view_23-2149518229.jpg",
          alt: "Client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-successful-businessman-posing-with-hand-chin_176420-1147.jpg",
          alt: "Client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-serious-groom_1153-295.jpg",
          alt: "Client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/stylish-hairdresser-styling-hair-man_23-2147778738.jpg",
          alt: "Client 5",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Do I need to book in advance?",
          content: "We highly recommend booking to secure your preferred time slot.",
        },
        {
          id: "q2",
          title: "What products do you use?",
          content: "We only use premium, salon-grade grooming products for every service.",
        },
        {
          id: "q3",
          title: "Where are you located?",
          content: "We are located centrally in Traunreut.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/barber-equipment-working-surface-by-mirror-barbershop_627829-8282.jpg"
      mediaAnimation="slide-up"
      title="Your Grooming Questions"
      description="Common inquiries about our booking and service process."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "rotated-rays-static",
      }}
      text="Ready to redefine your style? Visit Luxus Barbershop in Traunreut today."
      buttons={[
        {
          text: "Contact Us",
          href: "mailto:info@luxusbarbershop.de",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="LUXUS BARBERSHOP"
      columns={[
        {
          title: "Menu",
          items: [
            {
              label: "Services",
              href: "#features",
            },
            {
              label: "About",
              href: "#about",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Instagram",
              href: "#",
            },
            {
              label: "Facebook",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
