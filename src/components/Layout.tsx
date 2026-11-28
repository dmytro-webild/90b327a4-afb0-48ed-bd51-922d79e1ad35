import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="outline" data-card="frame" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="PAWÉ"
          cta={{
            text: "Book Appointment",
            href: "#contact-plum-form"
          }}
        />
      </header>
      <main className="flex-grow" data-button="outline" data-card="frame" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterPlumPhone
          brand="PAWÉ"
          phone="+91 80 4912 8830"
          email="hello@paweatelier.com"
          address={[
            "12 Indiranagar 100ft Road",
            "Bengaluru, Karnataka 560038"
          ]}
          columns={[
            {
              title: "Explore",
              links: [
                {
                  text: "Home",
                  href: "#hero"
                },
                {
                  text: "Our Atelier",
                  href: "#statement"
                },
                {
                  text: "Grooming Rituals",
                  href: "#services"
                }
              ]
            },
            {
              title: "Information",
              links: [
                {
                  text: "Pet Gallery",
                  href: "#gallery"
                },
                {
                  text: "Grooming FAQ",
                  href: "#faq-plus-accordion"
                },
                {
                  text: "Enquiries",
                  href: "#contact-plum-form"
                }
              ]
            },
            {
              title: "Social",
              links: [
                {
                  text: "Instagram",
                  href: "#"
                },
                {
                  text: "Twitter",
                  href: "#"
                }
              ]
            }
          ]}
          legal="© 2026 PAWÉ - The Pet Atelier. A fictional portfolio concept by Nimora."
          toTopText="Back to top"
        />
      </footer>
    </div>
  );
}
