import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import StatementPlusConcept from "@/components/sections/statement/StatementPlusConcept";
import PricingFramedSlider from "@/components/sections/pricing/PricingFramedSlider";
import GalleryWindowMerge from "@/components/sections/gallery/GalleryWindowMerge";
import CtaPosterPhoto from "@/components/sections/statement/CtaPosterPhoto";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="PAWÉ Atelier"
          script="Bengaluru"
          labelLeft="A little luxury"
          labelRight="for best friends"
          marquee={[
            "Gentle Care",
            "Bespoke Spa",
            "Quiet Suites"
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/owner-holding-bag-with-dog-back-view_23-2149940579.jpg"
          imageAlt="small dog in travel bag"
          cta={{
            text: "Explore Services",
            href: "#services"
          }}
        />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services" data-scene>
        <ServicesNightList
          items={[
            {
              title: "Signature Groom",
              description: "Complete styling, shampoo bath, breed haircut, and nail buffing for ₹1,499.",
              imageSrc: "https://img.b2bpic.net/free-photo/vet-combing-pekingese-dog-hair-doing-cleansing-procedures-veterinary-clinic_176532-10520.jpg",
              imageAlt: "groomer brushing a dog"
            },
            {
              title: "Little Refresh",
              description: "Essential upkeep with dry brushing, ear cleansing, and scent refresh for ₹899.",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-woman-kitchen-holding-cute-white-maltese-dog_1153-9862.jpg",
              imageAlt: "woman holding small white dog"
            },
            {
              title: "Paw Ritual",
              description: "Targeted pad trim, deep conditioning balm, and smooth nail clipping for ₹499.",
              imageSrc: "https://img.b2bpic.net/free-photo/dog-comp-near-toy-collar_23-2147799880.jpg?_wi=1",
              imageAlt: "dog collar and grooming brushes"
            },
            {
              title: "Spa Moment",
              description: "Deep coat conditioning, calm massage, full grooming, and oral care for ₹1,999.",
              imageSrc: "https://img.b2bpic.net/free-photo/dryin-process-small-dog-sits-table-dog-drying-by-professional_1157-48816.jpg",
              imageAlt: "professional groomer blow drying dog"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/dog-comp-near-toy-collar_23-2147799880.jpg?_wi=2"
          imageAlt="dog collar and grooming brushes"
          cta={{
            text: "Book a Visit",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="statement" data-webild-section="StatementPlusConcept" data-webild-section-id="StatementPlusConcept-1" data-section="statement">
        <StatementPlusConcept
          label="Our Promise"
          title="Elevated care standards for every pet with gentle handling and clinical hygiene."
          description="We treat every pet with gentle handling, pH-balanced formulas, strict hygiene, and private studio attention without rush or cages."
        />
      </div>

      <div id="pricing" data-webild-section="PricingFramedSlider" data-webild-section-id="PricingFramedSlider-1" data-section="pricing">
        <PricingFramedSlider
          title="Grooming plans"
          script="packages"
          items={[
            {
              name: "Little Refresh",
              price: "₹899",
              period: "per session",
              description: "Essential bath, warm blow dry, nail clipping, and light sanitary trim for neat upkeep.",
              specs: [
                {
                  label: "Duration",
                  value: "45 mins"
                },
                {
                  label: "Ideal For",
                  value: "Maintenance"
                },
                {
                  label: "Included",
                  value: "Bath & trim"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-woman-washing-dog_23-2149901507.jpg",
              imageAlt: "Side view woman washing dog",
              cta: {
                text: "Book refresh",
                href: "#contact-plum-form"
              }
            },
            {
              name: "Signature Groom",
              price: "₹1,499",
              period: "per session",
              description: "Full styling coat haircut, relaxing bath, ear hygiene, and coat conditioning treatment.",
              specs: [
                {
                  label: "Duration",
                  value: "90 mins"
                },
                {
                  label: "Ideal For",
                  value: "All dog breeds"
                },
                {
                  label: "Included",
                  value: "Full styling"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/blond-man-happy-expression_1194-2899.jpg",
              imageAlt: "blond man. happy expression",
              cta: {
                text: "Book signature",
                href: "#contact-plum-form"
              }
            },
            {
              name: "Spa Moment",
              price: "₹1,999",
              period: "per session",
              description: "A luxury hydrobath, aromatherapy coat mask, warm paw massage, and blueberry facial.",
              specs: [
                {
                  label: "Duration",
                  value: "120 mins"
                },
                {
                  label: "Ideal For",
                  value: "Pampering"
                },
                {
                  label: "Included",
                  value: "Mask & massage"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/woman-swimming-playing-with-dog-sunlight_23-2148728002.jpg",
              imageAlt: "Woman swimming and playing with dog in sunlight",
              cta: {
                text: "Book spa moment",
                href: "#contact-plum-form"
              }
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWindowMerge" data-webild-section-id="GalleryWindowMerge-1" data-section="gallery" data-scene data-gallery>
        <GalleryWindowMerge
          word="ATELIER"
          quote="Every suite is designed for quiet calm, gentle care, and pure comfort."
          credit="Molly Turner, Lead Stylist"
          imageSrc="https://img.b2bpic.net/free-photo/close-up-rake-near-collar_23-2147799914.jpg"
          imageAlt="Close-up rake near collar"
          items={[
            {
              title: "Golden Care",
              imageSrc: "https://img.b2bpic.net/free-photo/retriver_658691-628.jpg",
              imageAlt: "golden retriever by a lake"
            },
            {
              title: "Fresh & Fluffy",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-lovely-dog-woman_23-2148777175.jpg",
              imageAlt: "Beautiful and lovely dog and woman"
            },
            {
              title: "Paw Detail",
              imageSrc: "https://img.b2bpic.net/free-photo/greyhound-dog-with-male-owner-home-couch_23-2150283102.jpg",
              imageAlt: "Greyhound dog with male owner at home on couch"
            },
            {
              title: "Spa Day",
              imageSrc: "https://img.b2bpic.net/free-photo/full-shot-smiley-woman-with-cute-dog_23-2149658775.jpg",
              imageAlt: "Full shot smiley woman with cute dog"
            },
            {
              title: "Studio Elegance",
              imageSrc: "https://img.b2bpic.net/free-photo/cheerful-blonde-girl-with-happy-face-expression-holding-black-funny-puppy-indoor-portrait-brunette-female-model-looking-with-smile-her-pet_197531-10970.jpg",
              imageAlt: "Cheerful blonde girl with happy face expression holding black funny puppy. Indoor portrait of brunette female model looking with smile at her pet."
            },
            {
              title: "Happy Clients",
              imageSrc: "https://img.b2bpic.net/free-photo/girl-with-dog_1157-8030.jpg",
              imageAlt: "girl with dog"
            }
          ]}
        />
      </div>

      <div id="cta" data-webild-section="CtaPosterPhoto" data-webild-section-id="CtaPosterPhoto-1" data-section="cta" data-scene>
        <CtaPosterPhoto
          title="LUXURY PET CARE"
          script="Bengaluru"
          description="Boutique spa rituals for dogs"
          imageSrc="https://img.b2bpic.net/free-photo/woman-holding-funny-little-dog_23-2147969837.jpg"
          imageAlt="Woman holding funny little dog "
          primaryButton={{
            text: "Book a Visit",
            href: "#contact-plum-form"
          }}
          secondaryButton={{
            text: "Call Our Atelier",
            href: "tel:+918049128830"
          }}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={[
            {
              quote: "My golden retriever was completely relaxed during his spa visit. Gentle handling and refined care.",
              name: "Callum Webb",
              role: "Golden Retriever Owner"
            },
            {
              quote: "The signature groom left my poodle silky, fresh, and happy. Truly the finest pet atelier in town.",
              name: "Olivia Barnes",
              role: "Poodle Owner"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/toy-bone-near-leash-rake_23-2147799895.jpg"
          imageAlt="pet toy bone and grooming rake"
        />
      </div>

      <div id="faq-plus-accordion" data-webild-section="FaqPlusAccordion" data-webild-section-id="FaqPlusAccordion-1" data-section="faq-plus-accordion">
        <FaqPlusAccordion
          title="Grooming essentials"
          script="PET CARE FAQ"
          ariaLabel="Frequently Asked Questions"
          items={[
            {
              title: "WHAT IS THE PAWÉ PHILOSOPHY?",
              description: "We practice low-stress, individualized grooming. Each pet receives one-on-one time without cages or loud distractions."
            },
            {
              title: "ARE SHAMPOOS SAFE FOR SENSITIVE SKIN?",
              description: "Yes. We exclusively use pH-balanced, natural, and non-toxic formulas tailored to specific coat and skin conditions."
            },
            {
              title: "DO YOU OFFER OVERNIGHT BOARDING?",
              description: "We are strictly a day atelier for grooming and spa rituals; we do not offer overnight boarding."
            },
            {
              title: "IS AN ENQUIRY A CONFIRMED BOOKING?",
              description: "Enquiries submitted online are preliminary requests. Our team will contact you directly to confirm time and fit."
            }
          ]}
          cta={{
            text: "Have more questions?",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Request a Visit"
          script="Enquire"
          options={[
            "Signature Groom",
            "Little Refresh",
            "Paw Ritual",
            "Spa Moment"
          ]}
          submitText="Send Enquiry"
          labels={{
            name: "Owner Name",
            email: "Email Address",
            enquiry: "Service Requested",
            message: "Pet Breed & Date Notes",
            sending: "Sending...",
            sent: "Enquiry Sent",
            thanks: "Thank you. This is an enquiry; we will contact you to confirm."
          }}
        />
      </div>
    </>
  );
}
