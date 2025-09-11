// src/app/services/[slug]/page.tsx
import { getServiceBySlug } from "@/lib/api";
import { Metadata } from "next";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Users,
  Briefcase,
  Code,
  Building,
  Heart,
  Calculator,
} from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";

const iconMap: { [key: string]: React.ElementType } = {
  Briefcase,
  Users,
  Code,
  Building,
  Heart,
  Calculator,
};

type Props = {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await getServiceBySlug(params.slug);
  if (!data) {
    return { title: "Service Not Found" };
  }
  return {
    // For search engines
    title: data.seo?.metaTitle || data.title,
    description: data.seo?.metaDescription || data.excerpt,

    // For canonical URLs
    alternates: {
      canonical: data.seo?.canonicalUrl || undefined,
    },

    robots: {
      index: !data.seo?.noIndex,
      follow: !data.seo?.noIndex,
    },

    openGraph: {
      title: data.seo?.metaTitle || data.title,
      description: data.seo?.metaDescription || data.excerpt,
      images: [
        {
          url:
            data.seo?.ogImage?.asset.url ||
            data.mainImage?.asset.url ||
            "/default-og-image.png",
          width: 1200,
          height: 630,
          alt: data.title,
        },
      ],
    },
  };
}

export default async function ServicesPage({ params }: Props) {
  const data = await getServiceBySlug(params.slug);

  return (
    <div className="min-h-screen bg-white pt-16">
      <section className="bg-gradient-to-br from-blue-50 via-white to-teal-50 py-2 px-2">
        <Breadcrumbs />
        <div className="container mx-auto px-4 text-center max-w-4xl py-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 sm:text-5xl">
            {data.title}
          </h1>
          <p className="text-xl text-gray-600 mb-2">{data.heroSubtitle1}</p>
          <p className="text-lg text-gray-600 mb-8">{data.heroSubtitle2}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {data.heroStats?.map((stat: any) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-teal-600">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="p-4 md:p-20">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="overview">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 max-w-2xl mx-auto mb-12">
              <TabsTrigger value="overview">Services</TabsTrigger>
              <TabsTrigger value="industries">Industries</TabsTrigger>
              <TabsTrigger value="process">Process</TabsTrigger>
              <TabsTrigger value="pricing">Pricing</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {data.servicesTabData?.map((svc: any) => {
                  const Icon = iconMap[svc.icon] || Briefcase;
                  return (
                    <Card
                      key={svc.title}
                      className="hover:shadow-lg transition-shadow"
                    >
                      <CardHeader>
                        <div className="flex items-center space-x-4 mb-4">
                          <div className="p-3 bg-teal-100 rounded-lg">
                            <Icon className="h-6 w-6 text-teal-600" />
                          </div>
                          <div>
                            <CardTitle className="text-xl">
                              {svc.title}
                            </CardTitle>
                            <Badge variant="secondary" className="mt-1">
                              {svc.pricing}
                            </Badge>
                          </div>
                        </div>
                        <CardDescription className="text-base">
                          {svc.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="list-disc list-inside text-sm text-gray-600 mb-4">
                          {svc.features?.map((f: string) => (
                            <li key={f}>{f}</li>
                          ))}
                        </ul>
                        <Button variant="outline" className="w-full">
                          Learn More
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>

            <TabsContent value="industries" className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {data.industriesTabData?.map((ind: any) => {
                  const Icon = iconMap[ind.icon] || Code;
                  return (
                    <Card
                      key={ind.name}
                      className="hover:shadow-lg transition-shadow"
                    >
                      <CardHeader>
                        <div className="flex items-center space-x-4 mb-4">
                          <div className="p-3 bg-teal-100 rounded-lg">
                            <Icon className="h-6 w-6 text-teal-600" />
                          </div>
                          <div>
                            <CardTitle className="text-xl">
                              {ind.name}
                            </CardTitle>
                            <Badge variant="outline" className="mt-1">
                              {ind.count}
                            </Badge>
                          </div>
                        </div>
                        <CardDescription className="text-base">
                          {ind.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="list-disc list-inside text-sm text-gray-600">
                          {ind.roles?.map((r: string) => (
                            <li key={r}>{r}</li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>

            <TabsContent value="process" className="space-y-12">
              <div className="space-y-8 max-w-4xl mx-auto">
                {data.processSteps?.map((step: any) => (
                  <Card key={step.step} className="p-6">
                    <div className="flex items-start gap-6">
                      <div>
                        <div className="w-12 h-12 bg-teal-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                          {step.step}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-2">
                          <h3 className="text-xl font-semibold">
                            {step.title}
                          </h3>
                          <Badge variant="outline">{step.duration}</Badge>
                        </div>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
              <div className="text-center mt-12">
                <Card className="bg-teal-50 border-teal-200 p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {data.processSummaryTitle}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {data.processSummarySubtitle}
                  </p>
                  <Button className="bg-teal-600 hover:bg-teal-700">
                    Start Your Contract Search
                  </Button>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="pricing" className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <Card className="p-8">
                  <h3 className="text-2xl font-bold mb-4">
                    Contract Placement Fees
                  </h3>
                  <div className="space-y-4">
                    {data.pricingPlacementFees?.map((fee: any) => (
                      <div
                        key={fee.item}
                        className="flex justify-between p-4 bg-gray-50 rounded-lg"
                      >
                        <span>{fee.item}</span>
                        <span className="font-bold text-teal-600">
                          {fee.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>
                <Card className="p-8 bg-teal-50 border-teal-200 mt-8">
                  <h3 className="text-2xl font-bold">
                    Managed Compliance Fees
                  </h3>
                  <div className="space-y-4 mt-4">
                    {data.pricingComplianceFees?.map((fee: any) => (
                      <div
                        key={fee.item}
                        className="flex justify-between p-4 bg-white rounded-lg"
                      >
                        <span>{fee.item}</span>
                        <span className="font-bold text-teal-600">
                          {fee.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-semibold mb-4">{data.ctaTitle}</h2>
          <p className="text-gray-600 mb-6">{data.ctaSubtitle}</p>
          <Button size="lg" className="bg-teal-600 hover:bg-teal-700">
            Book a Consultation
          </Button>
        </div>
      </section>
    </div>
  );
}
