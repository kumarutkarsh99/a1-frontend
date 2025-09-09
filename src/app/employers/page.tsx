// src/app/employers/page.tsx
import { getEmployersPageData } from "@/lib/api";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CheckCircle,
  Search,
  Users,
  Target,
  Clock,
  Building,
  FileText,
  UserCheck,
} from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

const iconMap: { [key: string]: React.ElementType } = {
  Users,
  Building,
  Target,
  Clock,
  Search,
  FileText,
  UserCheck,
};

// Add this function for dynamic SEO
export async function generateMetadata(): Promise<Metadata> {
  const data = await getEmployersPageData();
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

export default async function EmployersPage() {
  const data = await getEmployersPageData();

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
                <Link href="/employers/formpage">
                  <Search className="h-5 w-5 mr-2" />
                  Hire Talent
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-teal-600 text-teal-600 hover:bg-teal-50 px-8 py-3 text-lg bg-transparent cursor-pointer"
              >
                <Link href="/cv-database">
                  <Building className="h-5 w-5 mr-2" />
                  View CVs
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {data.stats?.map((stat: any) => {
              const Icon = iconMap[stat.icon] || Users;
              return (
                <div key={stat.label} className="text-center">
                  <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-teal-600" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-800 mb-2">
                    {stat.number}
                  </h3>
                  <p className="text-slate-600">{stat.label}</p>
                </div>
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
              const Icon = iconMap[service.icon] || Search;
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
              {data.processTitle}
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              {data.processSubtitle}
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            {data.processSteps?.map((process: any) => {
              const Icon = iconMap[process.icon] || FileText;
              return (
                <div
                  key={process.step}
                  className="flex items-start mb-12 last:mb-0"
                >
                  <div className="flex-shrink-0 mr-6">
                    <div className="w-16 h-16 bg-teal-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                      {process.step}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      <Icon className="h-6 w-6 text-teal-600 mr-3" />
                      <h3 className="text-xl font-semibold text-slate-800">
                        {process.title}
                      </h3>
                    </div>
                    <p className="text-slate-600 text-lg">
                      {process.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
