import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ServiceCTA from '@/components/service-cta';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import AnimatedSection from "@/components/animated-section";
import AnimatedGrid from "@/components/animated-grid";
import {
  Code2,
  Smartphone,
  Zap,
  Shield,
  Search,
  Palette,
  CheckCircle,
  ArrowRight,
  Star,
  Users,
  Clock,
  Award,
  TrendingUp,
  Globe,
  Lightbulb,
  Target
} from "lucide-react";
import { getTranslations } from 'next-intl/server';

export const metadata: Metadata = {
  title: "Professional Web Development Services | ProSoft Agency",
  description: "Transform your business with custom web applications, responsive websites, and modern web solutions. Expert developers using React, Next.js, and cutting-edge technologies.",
  keywords: "web development, custom websites, React development, Next.js, responsive design, web applications, frontend development, backend development",
  openGraph: {
    title: "Professional Web Development Services | ProSoft Agency",
    description: "Transform your business with custom web applications, responsive websites, and modern web solutions. Expert developers using React, Next.js, and cutting-edge technologies.",
    type: "website",
  },
};

export default async function WebDevelopmentPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'WebDevPage' });

  const features = [
    {
      icon: <Code2 className="h-6 w-6" />,
      title: t('sections.featuresData.feature1Title'),
      description: t('sections.featuresData.feature1Description')
    },
    {
      icon: <Smartphone className="h-6 w-6" />,
      title: t('sections.featuresData.feature2Title'),
      description: t('sections.featuresData.feature2Description')
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: t('sections.featuresData.feature3Title'),
      description: t('sections.featuresData.feature3Description')
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: t('sections.featuresData.feature4Title'),
      description: t('sections.featuresData.feature4Description')
    },
    {
      icon: <Search className="h-6 w-6" />,
      title: t('sections.featuresData.feature5Title'),
      description: t('sections.featuresData.feature5Description')
    },
    {
      icon: <Palette className="h-6 w-6" />,
      title: t('sections.featuresData.feature6Title'),
      description: t('sections.featuresData.feature6Description')
    }
  ];

  const technologies = [
    "React", "Next.js", "Vue.js", "Angular", "TypeScript", "Node.js", 
    "Python", "PHP", "Laravel", "WordPress", "Shopify", "Webflow"
  ];

  const benefits = [
    t('sections.benefitsData.benefit1'),
    t('sections.benefitsData.benefit2'),
    t('sections.benefitsData.benefit3'),
    t('sections.benefitsData.benefit4'),
    t('sections.benefitsData.benefit5'),
    t('sections.benefitsData.benefit6')
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4">
          <AnimatedSection className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 text-sm px-4 py-2">{t('title')}</Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t('subtitle')}
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              {t('description')}
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {technologies.slice(0, 6).map((tech, index) => (
                <Badge key={index} variant="secondary" className="text-sm">
                  {tech}
                </Badge>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              {t('sections.features.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('sections.features.description')}
            </p>
          </AnimatedSection>

          <AnimatedGrid>
            {features.map((feature, index) => (
                <Card key={index} className="h-full hover:shadow-lg transition-all duration-300 group border-0 bg-background/60 backdrop-blur-sm">
                  <CardHeader>
                    <div className="mb-4 p-3 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors">
                      <div className="text-primary">
                        {feature.icon}
                      </div>
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
            ))}
          </AnimatedGrid>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                {t('sections.benefits.title')}
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                {t('sections.benefits.description')}
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-base">{benefit}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-0">
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="text-2xl">{t('sections.process.title')}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-6">
                  {[
                    { step: "01", title: t('sections.processData.step1Title'), desc: t('sections.processData.step1Description') },
                    { step: "02", title: t('sections.processData.step2Title'), desc: t('sections.processData.step2Description') },
                    { step: "03", title: t('sections.processData.step3Title'), desc: t('sections.processData.step3Description') },
                    { step: "04", title: t('sections.processData.step4Title'), desc: t('sections.processData.step4Description') }
                  ].map((phase, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                        {phase.step}
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{phase.title}</h4>
                        <p className="text-sm text-muted-foreground">{phase.desc}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <ServiceCTA />

      <Footer />
    </div>
  );
}
