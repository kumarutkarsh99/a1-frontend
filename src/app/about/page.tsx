// src/app/about/page.tsx
import { getAboutPageData } from "@/lib/api";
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
  Target,
  Lightbulb,
  Shield,
  Heart,
  Award,
  TrendingUp,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";

const iconMap: { [key: string]: React.ElementType } = {
  Shield,
  Heart,
  Award,
  TrendingUp,
};

export default async function AboutPage() {
  const data = await getAboutPageData();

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
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {data.stats?.map((stat: any) => (
              <div key={stat.label} className="text-center">
                <h3 className="text-3xl md:text-4xl font-bold text-teal-600 mb-2">
                  {stat.number}
                </h3>
                <p className="text-slate-600 text-sm md:text-base">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card className="h-full bg-white">
              <CardHeader>
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-teal-600" />
                </div>
                <CardTitle className="text-2xl text-slate-800">
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 text-lg leading-relaxed">
                  {data.missionStatement}
                </p>
              </CardContent>
            </Card>
            <Card className="h-full bg-white">
              <CardHeader>
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                  <Lightbulb className="h-6 w-6 text-teal-600" />
                </div>
                <CardTitle className="text-2xl text-slate-800">
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 text-lg leading-relaxed">
                  {data.visionStatement}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              {data.valuesTitle}
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              {data.valuesSubtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {data.values?.map((value: any) => {
              const Icon = iconMap[value.icon] || Shield;
              return (
                <Card
                  key={value.title}
                  className="h-full text-center hover:shadow-lg transition-all duration-300 bg-white"
                >
                  <CardHeader>
                    <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-teal-600" />
                    </div>
                    <CardTitle className="text-slate-800">
                      {value.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-slate-600">
                      {value.description}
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
              {data.teamTitle}
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              {data.teamSubtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.teamMembers?.map((member: any) => (
              <Card
                key={member._id}
                className="h-full bg-white hover:shadow-lg transition-all duration-300"
              >
                <CardContent className="p-6 text-center">
                  <Image
                    src={member.image?.asset.url || "/placeholder.svg"}
                    alt={member.name}
                    width={128}
                    height={128}
                    className="w-32 h-32 rounded-full mx-auto mb-6 bg-teal-100 object-cover"
                  />
                  <h3 className="text-xl font-semibold text-slate-800 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-teal-600 font-medium mb-4">
                    {member.role}
                  </p>
                  <p className="text-slate-600 mb-4">{member.bio}</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {member.specialties?.map((specialty: string) => (
                      <Badge
                        key={specialty}
                        variant="secondary"
                        className="bg-teal-100 text-teal-700"
                      >
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-teal-600">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6">
              {data.ctaTitle}
            </h2>
            <p className="text-xl text-teal-100 mb-8">{data.ctaSubtitle}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-teal-600 hover:bg-slate-50 px-8 py-3 text-lg"
              >
                Get Started Today <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-teal-600 px-8 py-3 text-lg bg-transparent"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
