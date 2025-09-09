// src/app/jobseekers/page.tsx
import { getJobSeekersPageData } from "@/lib/api";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  User,
  Upload,
  Search,
  Target,
  CheckCircle,
  FileText,
  Briefcase,
  TrendingUp,
  Award,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

const iconMap: { [key: string]: React.ElementType } = {
  Target,
  Briefcase,
  TrendingUp,
  Award,
  FileText,
  User,
};

// Add this function for dynamic SEO
export async function generateMetadata(): Promise<Metadata> {
  const data = await getJobSeekersPageData();
  return {
    title: data.seo?.metaTitle || data.heroTitle,
    description: data.seo?.metaDescription || data.heroSubtitle,
    alternates: {
      canonical: data.seo?.canonicalUrl || undefined,
    },
    robots: {
      index: !data.seo?.noIndex,
      follow: !data.seo?.noIndex,
    },
    openGraph: {
      title: data.seo?.metaTitle || data.heroTitle,
      description: data.seo?.metaDescription || data.heroSubtitle,
      images: [data.seo?.ogImage?.asset.url || ""],
    },
  };
}

export default async function JobSeekersPage() {
  const data = await getJobSeekersPageData();

  if (!data) {
    return <div>Loading page data...</div>;
  }

  return (
    <div className="min-h-screen bg-white pt-16">
      <section className="bg-gradient-to-br from-teal-50 via-white to-slate-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
              {data.heroTitle}
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-8 max-w-3xl mx-auto">
              {data.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 text-lg cursor-pointer"
              >
                <Link href="/jobseekers/formpage">
                  <Upload className="h-5 w-5 mr-2" />
                  Get Hired
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-teal-600 text-teal-600 hover:bg-teal-50 px-8 py-3 text-lg bg-transparent cursor-pointer"
              >
                <Link href="/jobs">
                  <Search className="h-5 w-5 mr-2" />
                  Browse Jobs
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              {data.benefitsTitle}
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              {data.benefitsSubtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {data.benefits?.map((benefit: any) => {
              const Icon = iconMap[benefit.icon] || Target;
              return (
                <Card
                  key={benefit.title}
                  className="h-full text-center hover:shadow-lg transition-all duration-300 bg-white"
                >
                  <CardHeader>
                    <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-teal-600" />
                    </div>
                    <CardTitle className="text-slate-800">
                      {benefit.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-slate-600">
                      {benefit.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              {data.servicesTitle}
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              {data.servicesSubtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.services?.map((service: any) => {
              const Icon = iconMap[service.icon] || FileText;
              return (
                <Card
                  key={service.title}
                  className="h-full hover:shadow-lg transition-all duration-300 bg-white"
                >
                  <CardHeader>
                    <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-teal-600" />
                    </div>
                    <CardTitle className="text-slate-800">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-slate-600">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-6">
                      {service.features?.map((feature: string) => (
                        <li
                          key={feature}
                          className="flex items-center text-sm text-slate-600"
                        >
                          <CheckCircle className="h-4 w-4 text-teal-600 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button
                      variant="outline"
                      className="w-full border-teal-600 text-teal-600 hover:bg-teal-50 bg-transparent"
                    >
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              {data.storiesTitle}
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              {data.storiesSubtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.successStories?.map((story: any) => (
              <Card
                key={story._id}
                className="h-full bg-white hover:shadow-lg transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Image
                      src={story.image?.asset.url || "/placeholder.svg"}
                      alt={story.name}
                      width={48}
                      height={48}
                      className="w-12 h-12 rounded-full mr-4 bg-teal-100 object-cover"
                    />
                    <div>
                      <p className="font-semibold text-slate-800">
                        {story.name}
                      </p>
                      <p className="text-sm text-slate-600">{story.role}</p>
                      <p className="text-sm text-teal-600">{story.company}</p>
                    </div>
                  </div>
                  <p className="text-slate-600 mb-4 italic">"{story.quote}"</p>
                  <Badge className="bg-teal-100 text-teal-700">
                    {story.achievement}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
