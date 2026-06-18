import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, Users, BookOpen, Briefcase } from "lucide-react";
import { toast } from "sonner";

/**
 * Donate Page
 * Design: Warm Humanistic Modernism
 * - Donation options
 * - Impact information
 * - Donation tiers
 * - Call to action
 */

export default function Donate() {
  const donationTiers = [
    {
      amount: 25,
      title: "Friend",
      description: "Provide school supplies for one student",
      icon: BookOpen,
    },
    {
      amount: 50,
      title: "Supporter",
      description: "Fund one week of counselling services",
      icon: Heart,
    },
    {
      amount: 100,
      title: "Champion",
      description: "Support job training for one youth",
      icon: Briefcase,
    },
    {
      amount: 250,
      title: "Partner",
      description: "Fund comprehensive support for one person",
      icon: Users,
    },
  ];

  const impactStories = [
    {
      title: "Education Transforms Lives",
      description:
        "Your donation provides scholarships that help talented youth access quality education and secure better futures.",
      metric: "1 scholarship = $500",
    },
    {
      title: "Employment Empowerment",
      description:
        "Support job training programs that equip youth with skills employers are looking for.",
      metric: "1 training program = $200",
    },
    {
      title: "Awareness Saves Lives",
      description:
        "Fund awareness campaigns that protect vulnerable populations from human trafficking.",
      metric: "1 campaign = $300",
    },
    {
      title: "Healing Through Support",
      description:
        "Enable professional counselling services for survivors and vulnerable individuals.",
      metric: "1 session = $15",
    },
  ];

  const handleDonate = (amount: number) => {
    toast.success(`Thank you for your interest in donating $${amount}!`);
    // In a real implementation, this would redirect to a payment processor
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Make a Difference</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Your donation directly supports our programs and helps transform lives in Uganda
          </p>
        </div>
      </section>

      {/* Why Donate Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-6">Why Support Us?</h2>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Every donation goes directly to our programs. We maintain transparency in our
              operations and ensure maximum impact for every contribution. Your support
              enables us to reach more communities and transform more lives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-primary mb-4">100% Transparent</h3>
              <p className="text-foreground/70">
                We provide detailed reports on how your donations are used and the impact
                they create.
              </p>
            </Card>
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-primary mb-4">Direct Impact</h3>
              <p className="text-foreground/70">
                Your contribution directly supports our programs and reaches beneficiaries
                in communities.
              </p>
            </Card>
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-primary mb-4">Tax Deductible</h3>
              <p className="text-foreground/70">
                As a registered nonprofit, donations may be tax-deductible. Consult your
                tax advisor.
              </p>
            </Card>
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-primary mb-4">Secure Giving</h3>
              <p className="text-foreground/70">
                Your donation is processed securely through trusted payment processors.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Donation Tiers */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">
            Choose Your Impact Level
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {donationTiers.map((tier, idx) => {
              const Icon = tier.icon;
              return (
                <Card
                  key={idx}
                  className="p-6 hover:shadow-lg transition-all hover:border-primary"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary mb-2">
                    ${tier.amount}
                  </h3>
                  <p className="font-semibold text-primary mb-2">{tier.title}</p>
                  <p className="text-sm text-foreground/70 mb-6">{tier.description}</p>
                  <Button
                    onClick={() => handleDonate(tier.amount)}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Donate ${tier.amount}
                  </Button>
                </Card>
              );
            })}
          </div>

          {/* Custom Amount */}
          <div className="mt-12 text-center">
            <p className="text-foreground/70 mb-4">
              Want to give a different amount?
            </p>
            <Button
              onClick={() => {
                toast.success("Custom donation form coming soon!");
              }}
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10"
            >
              Enter Custom Amount
            </Button>
          </div>
        </div>
      </section>

      {/* Impact Stories */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">
            See Your Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {impactStories.map((story, idx) => (
              <Card key={idx} className="p-8 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-primary mb-3">{story.title}</h3>
                <p className="text-foreground/70 mb-4">{story.description}</p>
                <div className="bg-primary/10 rounded-lg p-4">
                  <p className="text-sm font-semibold text-primary">{story.metric}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Methods */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">
            Ways to Give
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-primary mb-4">Online Donation</h3>
              <p className="text-foreground/70 mb-6">
                Donate securely online using your credit card or digital wallet
              </p>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Donate Online
              </Button>
            </Card>

            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-primary mb-4">Bank Transfer</h3>
              <p className="text-foreground/70 mb-6">
                Transfer funds directly to our bank account. Email us for details.
              </p>
              <Button
                variant="outline"
                className="w-full border-primary text-primary hover:bg-primary/10"
              >
                Get Bank Details
              </Button>
            </Card>

            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-primary mb-4">Monthly Giving</h3>
              <p className="text-foreground/70 mb-6">
                Become a sustaining partner with a monthly recurring donation
              </p>
              <Button
                variant="outline"
                className="w-full border-primary text-primary hover:bg-primary/10"
              >
                Set Up Monthly Gift
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-bold text-primary mb-3">
                Is my donation tax-deductible?
              </h3>
              <p className="text-foreground/70">
                Yes, Emidatrav Foundation is a registered nonprofit organization. Donations
                may be tax-deductible. Please consult with your tax advisor.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-bold text-primary mb-3">
                How is my donation used?
              </h3>
              <p className="text-foreground/70">
                We provide detailed reports on how donations are allocated across our
                programs. You can request a detailed impact report anytime.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-bold text-primary mb-3">
                Can I donate anonymously?
              </h3>
              <p className="text-foreground/70">
                Yes, you can make anonymous donations. Contact us directly to arrange this.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-bold text-primary mb-3">
                Are donations secure?
              </h3>
              <p className="text-foreground/70">
                All online donations are processed through secure, encrypted payment
                gateways. Your financial information is never stored on our servers.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Make an Impact?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Every donation, no matter the size, makes a real difference in the lives of
            people in Uganda.
          </p>
          <Button
            onClick={() => handleDonate(50)}
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <Heart className="mr-2 w-5 h-5" />
            Donate Now
          </Button>
        </div>
      </section>
    </div>
  );
}
