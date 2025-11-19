"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroSplitStacked from '@/components/sections/hero/HeroSplitStacked';
import AboutMetric from '@/components/sections/about/AboutMetric';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardThree from '@/components/sections/testimonial/TestimonialCardThree';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterSocial from '@/components/sections/footer/FooterSocial';
import { Sparkles, Hotel, Users, Globe, Award, Waves, Zap, Heart, ChefHat, Wine, Instagram, Facebook, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="sharp"
      contentWidth="large"
      sizing="medium"
      background="floatingGradient"
      cardStyle="glass-flat"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="solid"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal 
          brandName="Luxury Stays"
          button={{
            text: "Book Now",
            href: "#contact"
          }}
          className="bg-transparent"
          buttonClassName="border-2"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitStacked 
          title="Experience Luxury Hospitality"
          description="Discover our world-class accommodations and exceptional service in the heart of the city"
          tag="5-Star Hotel"
          tagIcon={Sparkles}
          imagePosition="right"
          stackedVariant="card"
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763557932493-l3rt2ugm.jpg",
              imageAlt: "Luxury hotel bedroom with modern amenities"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763557934114-uk8x0i42.jpg",
              imageAlt: "Suite with panoramic city views"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763557935526-fxb29nua.jpg",
              imageAlt: "Elegant hotel interior design"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763557936833-b9i5qbxf.jpg",
              imageAlt: "Premium accommodation space"
            }
          ]}
          buttons={[
            {
              text: "View Rooms",
              href: "#rooms"
            },
            {
              text: "Learn More",
              href: "#about"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric 
          title="Excellence in hospitality since 1995 - We deliver unforgettable stays with world-class service and luxury amenities"
          metrics={[
            {
              icon: Hotel,
              label: "Rooms & Suites",
              value: "250+"
            },
            {
              icon: Users,
              label: "Happy Guests",
              value: "50K+"
            },
            {
              icon: Globe,
              label: "Countries",
              value: "35"
            },
            {
              icon: Award,
              label: "Awards Won",
              value: "28"
            }
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTen 
          title="World-Class Amenities"
          description="Experience unparalleled luxury with our comprehensive range of premium facilities and services"
          textboxLayout="default"
          animationType="slide-up"
          features={[
            {
              id: "1",
              title: "Spa & Wellness",
              description: "Rejuvenate at our full-service spa with expert therapists and premium treatments",
              media: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763557938319-kublwq78.jpg",
                imageAlt: "Luxury spa with natural wellness treatments"
              },
              reverse: false,
              items: [
                {
                  icon: Waves,
                  text: "Olympic-size swimming pool"
                },
                {
                  icon: Zap,
                  text: "State-of-the-art fitness center"
                },
                {
                  icon: Heart,
                  text: "Holistic wellness programs"
                }
              ]
            },
            {
              id: "2",
              title: "Fine Dining",
              description: "Indulge in culinary excellence at our Michelin-inspired restaurant and lounge",
              media: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763557939971-0362sa0v.jpg",
                imageAlt: "Upscale hotel restaurant with elegant dining atmosphere"
              },
              reverse: true,
              items: [
                {
                  icon: ChefHat,
                  text: "Award-winning chefs"
                },
                {
                  icon: Wine,
                  text: "Premium wine selection"
                },
                {
                  icon: Globe,
                  text: "International cuisine"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="rooms" data-section="rooms">
        <ProductCardOne 
          title="Our Room Collections"
          description="Choose from our carefully curated selection of luxurious accommodations"
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="three-columns-all-equal-width"
          products={[
            {
              id: "1",
              name: "Deluxe Room",
              price: "$199/night",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763557941487-qqj2l99b.jpg",
              imageAlt: "Deluxe hotel room with queen bed"
            },
            {
              id: "2",
              name: "Executive Suite",
              price: "$349/night",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763557942818-n4y6rles.jpg",
              imageAlt: "Executive suite with living area"
            },
            {
              id: "3",
              name: "Penthouse Suite",
              price: "$799/night",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763557943996-gvzwsyga.jpg",
              imageAlt: "Penthouse with panoramic views"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThree 
          title="Guest Testimonials"
          description="Hear from our satisfied guests about their unforgettable experiences"
          textboxLayout="default"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Sarah Anderson",
              handle: "@sarahtravel",
              testimonial: "Absolutely wonderful stay! The service was impeccable and the room views were breathtaking. I'll definitely be back.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763557945312-dclum9y5.png",
              imageAlt: "Portrait of Sarah Anderson"
            },
            {
              id: "2",
              name: "Michael Chen",
              handle: "@mikeexplores",
              testimonial: "Best hotel experience of my life. The staff went above and beyond to make my stay perfect. Highly recommend!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763557946687-ht5insma.jpg",
              imageAlt: "Portrait of Michael Chen"
            },
            {
              id: "3",
              name: "Elena Rodriguez",
              handle: "@elenaluxury",
              testimonial: "Five stars doesn't do justice to this place. Every detail is perfection. A truly luxurious escape.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763557948026-iozb8s49.jpg",
              imageAlt: "Portrait of Elena Rodriguez"
            },
            {
              id: "4",
              name: "James Wellington",
              handle: "@jameswelly",
              testimonial: "Stayed here for business and leisure. The accommodations and amenities exceeded all expectations. Exceptional value.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763557949442-xpqzsf3n.jpg",
              imageAlt: "Portrait of James Wellington"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenterForm 
          title="Plan Your Stay"
          description="Get in touch with our reservations team to book your perfect hotel experience"
          buttonText="Request Booking"
          inputs={[
            {
              name: "fullName",
              type: "text",
              placeholder: "Full Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Email Address",
              required: true
            },
            {
              name: "checkIn",
              type: "date",
              placeholder: "Check-In Date",
              required: true
            },
            {
              name: "checkOut",
              type: "date",
              placeholder: "Check-Out Date",
              required: true
            }
          ]}
          textarea={{
            name: "specialRequests",
            placeholder: "Special requests or preferences",
            rows: 4,
            required: false
          }}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSocial 
          logoText="Luxury Stays"
          copyrightText="© Luxury Stays Hotel, Inc. 2025. All rights reserved."
          columns={[
            {
              title: "Rooms",
              items: [
                {
                  label: "Deluxe Rooms",
                  href: "#deluxe"
                },
                {
                  label: "Executive Suites",
                  href: "#suites"
                },
                {
                  label: "Penthouse",
                  href: "#penthouse"
                }
              ]
            },
            {
              title: "Services",
              items: [
                {
                  label: "Spa & Wellness",
                  href: "#spa"
                },
                {
                  label: "Fine Dining",
                  href: "#dining"
                },
                {
                  label: "Event Spaces",
                  href: "#events"
                }
              ]
            },
            {
              title: "Company",
              items: [
                {
                  label: "About Us",
                  href: "#about"
                },
                {
                  label: "Contact",
                  href: "#contact"
                },
                {
                  label: "Careers",
                  href: "#careers"
                }
              ]
            },
            {
              title: "Legal",
              items: [
                {
                  label: "Privacy Policy",
                  href: "#privacy"
                },
                {
                  label: "Terms & Conditions",
                  href: "#terms"
                },
                {
                  label: "Cancellation Policy",
                  href: "#cancellation"
                }
              ]
            }
          ]}
          socialLinks={[
            {
              icon: Instagram,
              href: "https://instagram.com",
              ariaLabel: "Follow us on Instagram"
            },
            {
              icon: Facebook,
              href: "https://facebook.com",
              ariaLabel: "Follow us on Facebook"
            },
            {
              icon: Twitter,
              href: "https://twitter.com",
              ariaLabel: "Follow us on Twitter"
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}