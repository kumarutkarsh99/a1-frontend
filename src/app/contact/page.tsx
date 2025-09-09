// src/app/contact/page.tsx
import { getContactPageData } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { Metadata } from "next";

const iconMap: { [key: string]: React.ElementType } = {
  Mail,
  Phone,
  MapPin,
  Clock,
};

export async function generateMetadata(): Promise<Metadata> {
  const data = await getContactPageData();
  return {
    title: data.seo?.metaTitle || data.title,
    description: data.seo?.metaDescription || data.subtitle,
    alternates: {
      canonical: data.seo?.canonicalUrl || undefined,
    },
    robots: {
      index: !data.seo?.noIndex,
      follow: !data.seo?.noIndex,
    },
    openGraph: {
      title: data.seo?.metaTitle || data.title,
      description: data.seo?.metaDescription || data.subtitle,
      images: [data.seo?.ogImage?.asset.url || ""],
    },
  };
}

export default async function ContactPage() {
  const data = await getContactPageData();

  if (!data) {
    return <div>Loading contact information...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-16">
      <section className="bg-gradient-to-br from-teal-50 via-white to-gray-50 py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-8 sm:text-5xl">
              {data.title}
            </h1>
            <p className="text-xl text-gray-600 mb-8">{data.subtitle}</p>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.contactInfo?.map((info: any) => {
              const Icon = iconMap[info.icon] || Mail;
              return (
                <Card
                  key={info.title}
                  className="text-center h-full hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-6">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-teal-100">
                      <Icon className="h-8 w-8 text-teal-600" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{info.title}</h3>
                    <p className="text-gray-900 font-medium mb-1">
                      {info.details}
                    </p>
                    <p className="text-sm text-gray-600">{info.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {data.formTitle}
              </h2>
              <p className="text-lg text-gray-600">{data.formSubtitle}</p>
            </div>
            <ContactForm
              title={data.formTitle || "Get in Touch"}
              description="Whether you're an employer looking for talent or a job seeker exploring opportunities, we'd love to hear from you."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
