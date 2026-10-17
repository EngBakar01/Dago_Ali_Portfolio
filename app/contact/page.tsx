
import type { Metadata } from "next";
import SiteContainer from "@/components/layout/SiteContainer";
import ContactForm from "@/components/contact/ContactForm";
import ContactDetails from "@/components/contact/ContactDetails";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Dago Ali for academic collaboration, research enquiries and institutional partnerships.",
};

export default function ContactPage() {
  return (
    <main className="pt-[42px] pb-[70px]">
      <SiteContainer>
        <section className="pb-10">
          <h1 className="mb-[22px] font-serif text-[2.05rem]">
            Get in Touch
          </h1>
          <p className="max-w-[760px] text-[1.1rem]">
            For academic collaboration, research enquiries,
            institutional partnerships or professional communication,
            please use the form below.
          </p>
        </section>

        <section className="border-t border-rule py-10">
          <ContactForm />
        </section>

        <ContactDetails />
      </SiteContainer>
    </main>
  );
}
