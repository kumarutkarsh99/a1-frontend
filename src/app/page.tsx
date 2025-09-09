// src/app/page.tsx
import { getHomepageData } from "@/lib/api";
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
  Code,
  Calculator,
  Users,
  Heart,
  Upload,
  Star,
  Calendar,
  ArrowRight,
  Building,
  Briefcase,
  Award,
  FileText,
  Shield,
  Clock,
  Globe,
  Target,
  Zap,
} from "lucide-react";
import ClientLogos from "@/components/client-logos";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import Link from "next/link";
import { Metadata } from "next";

const iconMap: { [key: string]: React.ElementType } = {
  Code,
  Calculator,
  Users,
  Heart,
  Shield,
  Clock,
  Globe,
  Target,
  Zap,
  Briefcase,
  Building,
  Award,
};

export async function generateMetadata(): Promise<Metadata> {
  const data = await getHomepageData();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faqs?.map((faq: any) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return {
    title: data.seo?.metaTitle,
    description: data.seo?.metaDescription,
    alternates: {
      canonical: data.seo?.canonicalUrl || undefined,
    },
    openGraph: {
      title: data.seo?.metaTitle,
      description: data.seo?.metaDescription,
      images: [data.seo?.ogImage?.asset.url || ""],
    },
    other: {
      'script[type="application/ld+json"]': JSON.stringify(faqSchema),
    },
  };
}

export default async function HomePage() {
  const data = await getHomepageData();

  return (
    <div className="min-h-screen bg-white">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-teal-50 via-white to-slate-50">
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-slate-800 mb-6">
              {data.heroTitle}
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-8 max-w-2xl mx-auto">
              {data.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                asChild
                className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 text-lg"
              >
                <Link href="/employers/formpage">
                  <FileText className="h-5 w-5 mr-2" />
                  Hire Talent
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-teal-600 text-teal-600 hover:bg-teal-50 px-8 py-3 text-lg bg-transparent"
              >
                <Link href="/jobseekers/formpage">
                  <Upload className="h-5 w-5 mr-2" />
                  Get Hired
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-teal-600">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              {data.impactTitle}
            </h2>
            <p className="mt-4 text-lg text-teal-100">{data.impactSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {data.stats?.map((stat: any) => {
              const Icon = iconMap[stat.label.split(" ")[0]] || Award;
              return (
                <div key={stat.label} className="text-center text-white">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
                    <Icon className="h-8 w-8" />
                  </div>
                  <div className="text-4xl font-bold mb-2">{stat.number}</div>
                  <div className="text-xl font-semibold mb-2">{stat.label}</div>
                  <div className="text-sm text-teal-100">
                    {stat.description}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              {data.specializationsTitle}
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              {data.specializationsSubtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.specializations?.map((category: any) => {
              const Icon = iconMap[category.icon] || Code;
              return (
                <Card
                  key={category.title}
                  className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border-slate-200"
                >
                  <CardHeader className="text-center">
                    <div className="mx-auto w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mb-4">
                      <Icon className="h-8 w-8 text-teal-600" />
                    </div>
                    <CardTitle className="text-slate-800">
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center text-slate-600 mb-4">
                      {category.desc}
                    </CardDescription>
                    <Button
                      variant="outline"
                      className="w-full border-teal-600 text-teal-600 hover:bg-teal-50 bg-transparent"
                    >
                      Explore Roles
                    </Button>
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
              {data.jobsTitle}
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              {data.jobsSubtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.featuredJobs?.map((job: any) => (
              <Card
                key={job._id}
                className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white border-slate-200"
              >
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-slate-800">
                      {job.title}
                    </CardTitle>
                    <Badge
                      variant="secondary"
                      className="bg-teal-100 text-teal-700"
                    >
                      {job.jobType}
                    </Badge>
                  </div>
                  <CardDescription className="text-slate-600">
                    {job.company}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-lg font-semibold text-teal-600 mb-4">
                    {job.salary}
                  </p>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="flex-1 bg-teal-600 hover:bg-teal-700"
                    >
                      View CVs
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-teal-600 text-teal-600 hover:bg-teal-50 bg-transparent"
                    >
                      Apply Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              {data.featuresTitle}
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              {data.featuresSubtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.features?.map((feature: any) => {
              const Icon = iconMap[feature.icon] || Shield;
              return (
                <Card
                  key={feature.title}
                  className="h-full hover:shadow-lg transition-all duration-300"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-100">
                        <Icon className="h-6 w-6 text-teal-600" />
                      </div>
                      <Badge variant="secondary">{feature.badge}</Badge>
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              {data.testimonialsTitle}
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              {data.testimonialsSubtitle}
            </p>
          </div>
          <TestimonialCarousel testimonials={data.testimonials} />
        </div>
      </section>

      <ClientLogos
        title={data.clientLogosTitle}
        subtitle={data.clientLogosSubtitle}
        logos={data.clientLogos}
      />

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              {data.blogTitle}
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              {data.blogSubtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.featuredPosts?.map((post: any) => (
              <Card
                key={post._id}
                className="h-full bg-white border-slate-200 hover:shadow-lg transition-all duration-300"
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge
                      variant="secondary"
                      className="bg-teal-100 text-teal-700"
                    >
                      {post.category}
                    </Badge>
                    <div className="flex items-center text-sm text-slate-500">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(post.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </div>
                  </div>
                  <CardTitle className="text-slate-800 hover:text-teal-600 transition-colors">
                    <Link href={`/blog/${post.slug.current}`}>
                      {post.title}
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-slate-600 mb-4">
                    {post.excerpt}
                  </CardDescription>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500">
                      {post.readTime}
                    </span>
                    <Button
                      asChild
                      variant="ghost"
                      size="sm"
                      className="text-teal-600 hover:text-teal-700 hover:bg-teal-50"
                    >
                      <Link href={`/blog/${post.slug.current}`}>
                        Read More
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {data.faqTitle}
              </h2>
              <p className="text-lg text-gray-600">{data.faqSubtitle}</p>
            </div>
            <div className="space-y-6">
              {data.faqs?.map((faq: any) => (
                <Card key={faq.question}>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-gray-600">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
