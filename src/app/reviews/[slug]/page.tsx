// src/app/reviews/[slug]/page.tsx
import { getReviewBySlug } from "@/lib/api";
import { Metadata } from "next";
import { Star } from "lucide-react";
import { PortableText } from "@portabletext/react";

type Props = {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
};
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const review = await getReviewBySlug(params.slug);

  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: {
      "@type": review.itemType || "Thing",
      name: review.itemName,
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: review.ratingValue,
      bestRating: "5",
      worstRating: "1",
    },
    author: {
      "@type": "Person",
      name: review.authorName,
    },
    reviewBody: review.reviewBody,
  };

  return {
    title: review.seo?.metaTitle || review.title,
    description: review.seo?.metaDescription,
    robots: {
      index: !review.seo?.noIndex,
      follow: !review.seo?.noIndex,
    },
    other: {
      'script[type="application/ld+json"]': JSON.stringify(reviewSchema),
    },
  };
}

export default async function ReviewPage({ params }: Props) {
  const review = await getReviewBySlug(params.slug);

  return (
    <main className="bg-white py-20">
      <article className="prose lg:prose-xl mx-auto px-4">
        <h1>{review.title}</h1>
        <p>
          Review for: <strong>{review.itemName}</strong> by{" "}
          <em>{review.authorName}</em>
        </p>
        <div className="flex">
          {[...Array(review.ratingValue)].map((_, i) => (
            <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
        <PortableText value={review.reviewBody} />
      </article>
    </main>
  );
}
