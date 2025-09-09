// src/app/blog/page.tsx
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Calendar, User, ArrowRight, Clock } from "lucide-react";
import { getBlogPageData, getBlogPosts, getAllPostCategories } from "@/lib/api";
import { format } from "date-fns";
import Image from "next/image";

interface BlogPost {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  mainImage?: { asset: { url: string } };
  featured: boolean;
}

export default function BlogPage() {
  const [pageContent, setPageContent] = useState({
    title: "",
    subtitle: "",
    newsletterTitle: "",
    newsletterSubtitle: "",
  });
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<string[]>(["All"]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadInitialData() {
      setIsLoading(true);
      const [pageData, allPosts, allCategories] = await Promise.all([
        getBlogPageData(),
        getBlogPosts({ category: "All" }),
        getAllPostCategories(),
      ]);
      setPageContent(pageData);
      setPosts(allPosts);
      setCategories(["All", ...allCategories]);
      setIsLoading(false);
    }
    loadInitialData();
  }, []);

  const handleCategoryClick = async (category: string) => {
    setActiveCategory(category);
    setIsLoading(true);
    const filteredPosts = await getBlogPosts({ category });
    setPosts(filteredPosts);
    setIsLoading(false);
  };

  const featuredPost = posts.find((p) => p.featured) || posts[0];
  const latestPosts = posts.filter((p) => p._id !== featuredPost?._id);

  return (
    <div className="min-h-screen bg-slate-50 pt-16">
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              {pageContent.title}
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              {pageContent.subtitle}
            </p>
          </div>
          <div className="max-w-2xl mx-auto">
            <div className="relative mb-8">
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <Input placeholder="Search articles..." className="pl-10" />
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Button
                  key={category}
                  onClick={() => handleCategoryClick(category)}
                  variant={activeCategory === category ? "default" : "outline"}
                  size="sm"
                  className={
                    activeCategory === category
                      ? "bg-teal-600 hover:bg-teal-700"
                      : "border-teal-600 text-teal-600 hover:bg-teal-50 bg-transparent"
                  }
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {isLoading ? (
        <div className="text-center py-12">Loading posts...</div>
      ) : (
        featuredPost && (
          <section className="py-12">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl font-bold text-slate-800 mb-8">
                Featured Article
              </h2>
              <Card className="overflow-hidden bg-white hover:shadow-lg transition-all duration-300">
                <div className="md:flex">
                  <div className="md:w-1/2">
                    <Image
                      src={
                        featuredPost.mainImage?.asset.url || "/placeholder.svg"
                      }
                      alt={featuredPost.title}
                      width={600}
                      height={400}
                      className="w-full h-64 md:h-full object-cover bg-teal-100"
                    />
                  </div>
                  <div className="md:w-1/2 p-8 flex flex-col justify-center">
                    <div className="flex items-center flex-wrap gap-4 mb-4">
                      <Badge className="bg-teal-100 text-teal-700">
                        {featuredPost.category}
                      </Badge>
                      <div className="flex items-center text-sm text-slate-500">
                        <Calendar className="h-4 w-4 mr-1" />
                        {format(new Date(featuredPost.date), "MMM dd, yyyy")}
                      </div>
                      <div className="flex items-center text-sm text-slate-500">
                        <Clock className="h-4 w-4 mr-1" />
                        {featuredPost.readTime}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800 mb-4 hover:text-teal-600">
                      <Link href={`/blog/${featuredPost.slug.current}`}>
                        {featuredPost.title}
                      </Link>
                    </h3>
                    <p className="text-slate-600 mb-6">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <User className="h-4 w-4 text-slate-400 mr-2" />
                        <span className="text-sm text-slate-600">
                          {featuredPost.author}
                        </span>
                      </div>
                      <Link href={`/blog/${featuredPost.slug.current}`}>
                        <Button className="bg-teal-600 hover:bg-teal-700">
                          Read More
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </section>
        )
      )}

      <section className="pb-20">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-800 mb-8">
            Latest Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isLoading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-96 bg-gray-200 rounded-lg animate-pulse"
                  ></div>
                ))
              : latestPosts.map((post) => (
                  <Card
                    key={post._id}
                    className="h-full bg-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col"
                  >
                    <Link
                      href={`/blog/${post.slug.current}`}
                      className="aspect-video overflow-hidden block"
                    >
                      <Image
                        src={post.mainImage?.asset.url || "/placeholder.svg"}
                        alt={post.title}
                        width={400}
                        height={225}
                        className="w-full h-full object-cover bg-teal-100 hover:scale-105 transition-transform duration-300"
                      />
                    </Link>
                    <CardHeader>
                      <div className="flex items-center gap-4 mb-2">
                        <Badge className="bg-teal-100 text-teal-700">
                          {post.category}
                        </Badge>
                        <div className="flex items-center text-sm text-slate-500">
                          <Calendar className="h-4 w-4 mr-1" />
                          {format(new Date(post.date), "MMM dd, yyyy")}
                        </div>
                      </div>
                      <CardTitle className="text-slate-800 hover:text-teal-600 line-clamp-2">
                        <Link href={`/blog/${post.slug.current}`}>
                          {post.title}
                        </Link>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow flex flex-col">
                      <CardDescription className="text-slate-600 mb-4 line-clamp-3 flex-grow">
                        {post.excerpt}
                      </CardDescription>
                      <div className="flex items-center justify-between mt-auto pt-4 border-t">
                        <div className="flex items-center text-sm text-slate-500">
                          <User className="h-4 w-4 mr-1" />
                          {post.author}
                        </div>
                        <div className="flex items-center text-sm text-slate-500">
                          <Clock className="h-4 w-4 mr-1" />
                          {post.readTime}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-teal-600">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-4">
              {pageContent.newsletterTitle}
            </h2>
            <p className="text-teal-100 mb-8">
              {pageContent.newsletterSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                placeholder="Enter your email"
                className="bg-white border-white text-slate-800 placeholder:text-slate-400"
              />
              <Button className="bg-white text-teal-600 hover:bg-slate-50 whitespace-nowrap">
                Subscribe Now
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
