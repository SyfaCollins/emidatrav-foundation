import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Heart, Users, BookOpen, Briefcase } from "lucide-react";

/**
 * Home Page
 * Design: Warm Humanistic Modernism
 * - Hero section with impact image and CTA
 * - Mission statement
 * - Key programs overview
 * - Impact statistics
 * - Call to action for donations
 */

export default function Home() {
  const programs = [
    {
      icon: BookOpen,
      title: "Education Programs",
      description:
        "Empowering youth through quality education and skill development initiatives.",
    },
    {
      icon: Briefcase,
      title: "Youth Employment",
      description:
        "Creating pathways to meaningful employment and entrepreneurship opportunities.",
    },
    {
      icon: Heart,
      title: "Human Trafficking Awareness",
      description:
        "Raising awareness and providing support to survivors of human trafficking.",
    },
    {
      icon: Users,
      title: "Counselling & Support",
      description:
        "Professional counselling and rehabilitation services for vulnerable populations.",
    },
  ];

  const stats = [
    { number: "5,000+", label: "Lives Impacted" },
    { number: "150+", label: "Youth Employed" },
    { number: "50+", label: "Communities Reached" },
    { number: "24/7", label: "Support Available" },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663603738856/R3sh9unLUiZpQYmXxZuQfn/hero-impact-Hz46UApP9SGFb4K7YDvsCa.webp')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/40"></div>
        </div>

        {/* Content */}
        <div className="relative container mx-auto px-4 z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
              Transforming Lives in Uganda
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 leading-relaxed">
              Emidatrav Foundation empowers communities through education, employment,
              and comprehensive support services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/donate">
                <a>
                  <Button
                    size="lg"
                    className="bg-accent text-accent-foreground hover:bg-accent/90 w-full sm:w-auto"
                  >
                    Donate Now
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </a>
              </Link>
              <Link href="/about">
                <a>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 w-full sm:w-auto"
                  >
                    Learn More
                  </Button>
                </a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-sm md:text-base text-foreground/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Our Mission
            </h2>
            <p className="text-lg text-foreground/70 leading-relaxed">
              To provide comprehensive support and opportunities for vulnerable populations
              in Uganda, focusing on education, employment, awareness, and rehabilitation.
              We believe every individual deserves the chance to thrive and contribute to
              their community.
            </p>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Our Programs
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              We offer a range of services designed to create lasting positive change
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {programs.map((program, idx) => {
              const Icon = program.icon;
              return (
                <div
                  key={idx}
                  className="bg-background rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary mb-3">
                    {program.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {program.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Make a Difference Today
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Your support enables us to continue our vital work. Every contribution helps
            us reach more communities and transform more lives.
          </p>
          <Link href="/donate">
            <a>
              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                Support Our Mission
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
