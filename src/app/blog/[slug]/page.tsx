// src/app/blog/[slug]/page.tsx
import { getBlogPostBySlug } from "@/lib/api";
import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PortableText } from "@portabletext/react";
import { format } from "date-fns";
import Breadcrumbs from "@/components/Breadcrumbs";

type Props = {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getBlogPostBySlug(params.slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  return {
    title: post.seo?.metaTitle || post.title,
    description: post.seo?.metaDescription || post.excerpt,

    alternates: {
      canonical: post.seo?.canonicalUrl || undefined,
    },

    robots: {
      index: !post.seo?.noIndex,
      follow: !post.seo?.noIndex,
    },

    openGraph: {
      title: post.seo?.metaTitle || post.title,
      description: post.seo?.metaDescription || post.excerpt,
      images: [
        {
          url:
            post.seo?.ogImage?.asset.url ||
            post.mainImage?.asset.url ||
            "/default-og-image.png",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getBlogPostBySlug(params.slug);

  if (!post) {
    return <div>Post not found.</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-16">
      <div className="p-2">
        <Breadcrumbs />
      </div>
      <section className="bg-white py-8 border-b border-slate-200">
        <div className="container mx-auto px-4">
          <Button
            asChild
            variant="ghost"
            className="mb-6 text-teal-600 hover:text-teal-700 hover:bg-teal-50"
          >
            <Link href="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Link>
          </Button>
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
              <Badge className="bg-teal-100 text-teal-700">
                {post.category}
              </Badge>
              <div className="flex items-center text-sm text-slate-500">
                <Calendar className="h-4 w-4 mr-1" />
                {format(new Date(post.date), "MMM dd, yyyy")}
              </div>
              <div className="flex items-center text-sm text-slate-500">
                <Clock className="h-4 w-4 mr-1" />
                {post.readTime}
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6 leading-tight">
              {post.title}
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              {post.excerpt}
            </p>
            {post.author && (
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center">
                  <Avatar className="h-12 w-12 mr-4">
                    <AvatarImage src={post.author.image?.asset.url} />
                    <AvatarFallback className="bg-teal-100 text-teal-600">
                      {post.author.name
                        .split(" ")
                        .map((n: string) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-slate-800">
                      {post.author.name}
                    </p>
                    <p className="text-sm text-slate-600">{post.author.role}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {post.mainImage && (
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Image
                src={post.mainImage.asset.url}
                alt={post.title}
                width={800}
                height={400}
                className="w-full h-auto max-h-96 object-cover rounded-lg bg-teal-100"
              />
            </div>
          </div>
        </section>
      )}

      <section className="pb-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
              <div className="lg:col-span-3 prose prose-lg max-w-none text-slate-700 leading-relaxed">
                <PortableText value={post.body} />
              </div>

              <div className="lg:col-span-1">
                <div className="sticky top-24">
                  {post.relatedPosts && post.relatedPosts.length > 0 && (
                    <Card>
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-slate-800 mb-4">
                          Related Articles
                        </h3>
                        <div className="space-y-4">
                          {post.relatedPosts.map((relatedPost: any) => (
                            <div
                              key={relatedPost.slug}
                              className="pb-4 border-b border-slate-200 last:border-b-0"
                            >
                              <h4 className="font-medium text-slate-800 mb-2 hover:text-teal-600 line-clamp-2">
                                <Link href={`/blog/${relatedPost.slug}`}>
                                  {relatedPost.title}
                                </Link>
                              </h4>
                              <div className="flex items-center gap-2 text-xs text-slate-500">
                                <Badge
                                  variant="secondary"
                                  className="bg-teal-100 text-teal-700 text-xs"
                                >
                                  {relatedPost.category}
                                </Badge>
                                <span>{relatedPost.readTime}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
            </div>
            {post.author?.bio && (
              <Card className="mt-12">
                <CardContent className="p-6">
                  <div className="flex items-start">
                    <Avatar className="h-16 w-16 mr-4">
                      <AvatarImage src={post.author.image?.asset.url} />
                      <AvatarFallback className="bg-teal-100 text-teal-600 text-lg">
                        {post.author.name
                          .split(" ")
                          .map((n: string) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-800 mb-1">
                        About {post.author.name}
                      </h3>
                      <p className="text-teal-600 mb-3">{post.author.role}</p>
                      <p className="text-slate-600">{post.author.bio}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
