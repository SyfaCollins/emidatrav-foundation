import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Briefcase, AlertCircle, Heart, Image, Video } from "lucide-react";

/**
 * Activities Page
 * Design: Warm Humanistic Modernism
 * - Program details
 * - Media gallery
 * - Recent updates
 */

export default function Activities() {
  const programs = [
    {
      icon: BookOpen,
      title: "Education Programs",
      description:
        "Comprehensive education initiatives including scholarships, vocational training, and digital literacy programs for youth.",
      activities: [
        "Scholarship programs for underprivileged students",
        "Vocational skills training",
        "Digital literacy workshops",
        "Mentorship programs",
      ],
    },
    {
      icon: Briefcase,
      title: "Youth Employment",
      description:
        "Creating pathways to meaningful employment through job training, placement services, and entrepreneurship support.",
      activities: [
        "Job readiness training",
        "Internship placements",
        "Entrepreneurship workshops",
        "Microfinance support",
      ],
    },
    {
      icon: AlertCircle,
      title: "Human Trafficking Awareness",
      description:
        "Community awareness campaigns and prevention programs to combat human trafficking and exploitation.",
      activities: [
        "Community awareness campaigns",
        "School education programs",
        "Survivor support services",
        "Prevention workshops",
      ],
    },
    {
      icon: Heart,
      title: "Counselling & Rehabilitation",
      description:
        "Professional counselling services and rehabilitation programs for vulnerable populations.",
      activities: [
        "Individual counselling sessions",
        "Group therapy programs",
        "Rehabilitation services",
        "24/7 support hotline",
      ],
    },
  ];

  const mediaItems = [
    {
      type: "image",
      title: "Education Workshop",
      description: "Students engaged in our digital literacy program",
    },
    {
      type: "video",
      title: "Impact Story",
      description: "Hear from a program graduate about their journey",
    },
    {
      type: "image",
      title: "Community Event",
      description: "Awareness campaign in Kampala",
    },
    {
      type: "image",
      title: "Team in Action",
      description: "Our team delivering support services",
    },
    {
      type: "video",
      title: "Program Overview",
      description: "Learn about our comprehensive services",
    },
    {
      type: "image",
      title: "Youth Empowerment",
      description: "Employment training session",
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Activities</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Explore the programs and initiatives making a difference in communities
          </p>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-12">
            {programs.map((program, idx) => {
              const Icon = program.icon;
              return (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                  <div className={idx % 2 === 1 ? "md:order-2" : ""}>
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="text-3xl font-bold text-primary mb-4">
                      {program.title}
                    </h2>
                    <p className="text-foreground/70 mb-6 leading-relaxed">
                      {program.description}
                    </p>
                    <div className="space-y-3">
                      <h3 className="font-semibold text-primary">Key Activities:</h3>
                      <ul className="space-y-2">
                        {program.activities.map((activity, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                            <span className="text-foreground/70">{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className={idx % 2 === 1 ? "md:order-1" : ""}>
                    <div className="bg-secondary rounded-2xl h-80 flex items-center justify-center">
                      <Icon className="w-24 h-24 text-primary/20" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Media Gallery Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">
            Media & Gallery
          </h2>

          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="images">Images</TabsTrigger>
              <TabsTrigger value="videos">Videos</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mediaItems.map((item, idx) => (
                  <Card key={idx} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="h-48 bg-primary/10 flex items-center justify-center">
                      {item.type === "image" ? (
                        <Image className="w-12 h-12 text-primary/50" />
                      ) : (
                        <Video className="w-12 h-12 text-primary/50" />
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-primary mb-2">{item.title}</h3>
                      <p className="text-sm text-foreground/70">{item.description}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="images" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mediaItems
                  .filter((item) => item.type === "image")
                  .map((item, idx) => (
                    <Card key={idx} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="h-48 bg-primary/10 flex items-center justify-center">
                        <Image className="w-12 h-12 text-primary/50" />
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-primary mb-2">{item.title}</h3>
                        <p className="text-sm text-foreground/70">{item.description}</p>
                      </div>
                    </Card>
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="videos" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mediaItems
                  .filter((item) => item.type === "video")
                  .map((item, idx) => (
                    <Card key={idx} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="h-48 bg-primary/10 flex items-center justify-center">
                        <Video className="w-12 h-12 text-primary/50" />
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-primary mb-2">{item.title}</h3>
                        <p className="text-sm text-foreground/70">{item.description}</p>
                      </div>
                    </Card>
                  ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Get Started Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-primary mb-6">Get Involved</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto mb-8">
            Whether you want to volunteer, partner with us, or support our programs,
            there are many ways to make a difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              Contact Us
            </a>
            <a
              href="/donate"
              className="px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors"
            >
              Donate Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
