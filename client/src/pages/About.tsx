import { Card } from "@/components/ui/card";
import { Users, Target, Award } from "lucide-react";

/**
 * About Page
 * Design: Warm Humanistic Modernism
 * - Foundation history and background
 * - Core values
 * - Team profiles
 * - Testimonials/Reviews
 */

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Impact-Driven",
      description:
        "We measure success by the tangible positive change we create in people's lives.",
    },
    {
      icon: Users,
      title: "Community-Centered",
      description:
        "We work with communities, not for them, ensuring solutions are locally relevant.",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "We maintain the highest standards in all our programs and services.",
    },
  ];

  const teamMembers = [
    {
      name: "Emily Ounyesiga",
      role: "Chef Executive Officer",
      bio: "Visionary leader with 10+ years in development work across East Africa.",
    },
    {
      name: "Miss Kobugabe ASSA",
      role: "ASSISTANT CEO/SECRETARY",
      bio: "Expert in education and youth development with proven track record.",
    },
    {
      name: "Mr. Atukwasibwe Micheal",
      role: "HEAD OF FINANCE/TREASURER",
      bio: "Licensed counsellor specializing in trauma and rehabilitation support.",
    },
    {
      name: "Mr. Nuwagaba Fortune ",
      role: "HEAD OF PROJECTS/OPERATIONS/EXECUTIVE DIRECTOR",
      bio: "Ensures efficient delivery of all foundation programs and services.",
    },
    {
      name: "Mr. Brighton Aryampa (Counsel)",
      role: "LEGAL REPRESENTATIVE",
      bio: "Expert in legal matters and compliance.",
    },
    {
      name: "Mr. Ssekate Allan",
      role: "HEAD OF EDUCATION AND SPONSORSHIPS/PARTNERSHIPS:",
      bio: "Oversees educational initiatives and manages partnerships for sponsorships.",
    },
    {
      name: "Mr. Nsamba Bosco (Pastor) ",
      role: "HEAD OF COUNSELLING AND SPIRITUAL GUIDANCE/VOLUNTEER COORDINATOR",
      bio: "Ensures comprehensive counselling and spiritual guidance for community members.",
    },
    {
      name: "Mr. Lumu David",
      role: "HEAD OF ONLINE MOBILIZATION/FUNDRAISING AND MARKETING",
      bio: "Explores digital platforms to maximize outreach and engagement.",
    },
    {
      name: "Mr. Mugume Martin",
      role: "HEAD OF TRAINING & CARRIER DEVELOPMENT",
      bio: "Leads vocational training programs and career development initiatives.",
    },
    {
      name: "Mr. Nuwagaba Topher ",
      role: "HEAD OF MEDICAL SERVICES AND DIAGNOSTICS.",
      bio: "Coordinates medical services and diagnostic programs to ensure community health.",
      link: "https://www.spectrumsdl.com",
    },
  ];

  const testimonials = [
    {
      text: "Emidatrav Foundation changed my life. Their education program gave me the skills I needed to secure employment.",
      author: "Sarah, Program Graduate",
    },
    {
      text: "The counselling services provided by Emidatrav have been instrumental in my recovery journey.",
      author: "John, Support Program Beneficiary",
    },
    {
      text: "Working with Emidatrav shows their genuine commitment to community transformation.",
      author: "Dr. Patricia, Partner Organization",
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About Emidatrav</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Dedicated to transforming lives and building stronger communities in Uganda.
          </p>
          <p>
            Through education, employment, and comprehensive support, we empower individuals
            to overcome challenges and create a brighter future.
          </p>
        </div>
      </section>

      {/* Foundation History */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-primary mb-8">Our Story</h2>
            <div className="space-y-6 text-foreground/70 leading-relaxed">
              <p>
                Emidatrav Foundation was established with a vision to address the
                multifaceted challenges facing vulnerable populations in Uganda. Founded
                on the belief that every individual deserves access to education,
                employment opportunities, and comprehensive support services.
              </p>
              <p>
                Over the years, we have grown from a small initiative to a recognized
                organization working across multiple communities in Uganda. Our holistic
                approach combines education, employment training, awareness campaigns, and
                rehabilitation services.
              </p>
              <p>
                Today, we continue to expand our reach and deepen our impact, working
                alongside communities, partners, and donors to create sustainable change.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <Card key={idx} className="p-8 hover:shadow-lg transition-shadow">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary mb-3">
                    {value.title}
                  </h3>
                  <p className="text-foreground/70">{value.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">
            Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, idx) => (
              <Card key={idx} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-12 h-12 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-primary mb-2">{member.name}</h3>
                <p className="text-sm font-semibold text-accent mb-3">{member.role}</p>
                <p className="text-sm text-foreground/70">{member.bio}</p>
                {member.link && (
                  <a
                    href={member.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-primary underline hover:text-primary/80 mt-3 inline-block"
                  >
                    Visit website
                  </a>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">
            What People Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <Card key={idx} className="p-8">
                <div className="mb-4">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-accent text-lg">
                        ★
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-foreground/70 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-semibold text-primary">{testimonial.author}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
