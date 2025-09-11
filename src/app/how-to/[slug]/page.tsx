// src/app/how-to/[slug]/page.tsx
import { getHowToBySlug } from "@/lib/api";
import { Metadata } from "next";
import Image from "next/image";
import { PortableText } from "@portabletext/react";

type Props = {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const howTo = await getHowToBySlug(params.slug);

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: howTo.title,
    description: howTo.description,
    totalTime: howTo.totalTime,
    step: howTo.steps?.map((step: any, index: number) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.title,
      text: "...",
      image: step.image?.asset.url,
    })),
  };

  return {
    title: howTo.seo?.metaTitle || howTo.title,
    description: howTo.seo?.metaDescription || howTo.description,
    robots: {
      index: !howTo.seo?.noIndex,
      follow: !howTo.seo?.noIndex,
    },
    other: {
      'script[type="application/ld+json"]': JSON.stringify(howToSchema),
    },
  };
}

export default async function HowToPage({ params }: Props) {
  const howTo = await getHowToBySlug(params.slug);

  return (
    <main className="bg-white py-20">
      <article className="prose lg:prose-xl mx-auto px-4">
        <h1>{howTo.title}</h1>
        <p className="lead">{howTo.description}</p>
        {howTo.steps?.map((step: any, index: number) => (
          <div key={step._key} className="step">
            <h2>
              Step {index + 1}: {step.title}
            </h2>
            {step.image && (
              <Image
                src={step.image.asset.url}
                alt={step.title}
                width={800}
                height={400}
              />
            )}
            <PortableText value={step.description} />
          </div>
        ))}
      </article>
    </main>
  );
}
