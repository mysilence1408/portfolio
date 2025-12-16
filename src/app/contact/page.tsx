import React from "react";
import ContactForm from "@/components/Contact/ContactForm";
import ContactTop from "@/components/Contact/ContactTop";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with us! Reach out for inquiries, feedback, or collaboration opportunities. We’re here to answer your questions and connect with you. Fill out our contact form today!",
};
const page = () => {
  return (
    <div>
      <ContactTop />
      <ContactForm />
    </div>
  );
};

export default page;
