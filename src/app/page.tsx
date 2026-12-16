import PortfolioClient from "@/components/PortfolioClient";
import { profile } from "@/content/profile";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Software Engineer · Desenvolvedor FullStack",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Praia Grande",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  sameAs: [profile.linkedin],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: profile.education.institution,
  },
  knowsAbout: [
    "Java",
    "Angular",
    "Spring Boot",
    "Hibernate",
    "JPA",
    "DB2",
    "Docker",
    "Google Cloud Platform",
    "Dynatrace",
    "GitLab",
    "Arquitetura de software",
    "System Design",
    "Observabilidade",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <PortfolioClient />
    </>
  );
}
