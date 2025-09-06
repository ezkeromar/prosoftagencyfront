import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ServiceCTA from '@/components/service-cta';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import AnimatedSection from "@/components/animated-section";
import AnimatedGrid from "@/components/animated-grid";
import { 
  Layers, 
  Users, 
  CreditCard, 
  Cloud, 
  Shield, 
  BarChart3,
  CheckCircle,
  Zap,
  Globe
} from "lucide-react";

interface Props {
  params: {
    locale: string;
  };
}

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'SaaSDevelopmentPage.meta' });
  
  return {
    title: t('title'),
    description: t('description'),
    keywords: t('keywords'),
    openGraph: {
      title: t('title'),
      description: t('description'),
      type: "website",
    },
  };
}

export default function SaaSDevelopmentPage({ params: { locale } }: Props) {
  const t = useTranslations('SaaSDevelopmentPage');
  const features = [
    {
      icon: <Layers className="h-6 w-6" />,
      title: t('featuresData.feature1Title'),
      description: t('featuresData.feature1Description')
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: t('featuresData.feature2Title'),
      description: t('featuresData.feature2Description')
    },
    {
      icon: <CreditCard className="h-6 w-6" />,
      title: t('featuresData.feature3Title'),
      description: t('featuresData.feature3Description')
    },
    {
      icon: <Cloud className="h-6 w-6" />,
      title: t('featuresData.feature4Title'),
      description: t('featuresData.feature4Description')
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: t('featuresData.feature5Title'),
      description: t('featuresData.feature5Description')
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: t('featuresData.feature6Title'),
      description: t('featuresData.feature6Description')
    }
  ];

  const saasModels = [
    {
      title: t('pricingModelsData.freemium.title'),
      description: t('pricingModelsData.freemium.description'),
      features: [
        t('pricingModelsData.freemium.feature1'),
        t('pricingModelsData.freemium.feature2'),
        t('pricingModelsData.freemium.feature3'),
        t('pricingModelsData.freemium.feature4')
      ]
    },
    {
      title: t('pricingModelsData.tiered.title'),
      description: t('pricingModelsData.tiered.description'),
      features: [
        t('pricingModelsData.tiered.feature1'),
        t('pricingModelsData.tiered.feature2'),
        t('pricingModelsData.tiered.feature3'),
        t('pricingModelsData.tiered.feature4')
      ]
    },
    {
      title: t('pricingModelsData.usage.title'),
      description: t('pricingModelsData.usage.description'),
      features: [
        t('pricingModelsData.usage.feature1'),
        t('pricingModelsData.usage.feature2'),
        t('pricingModelsData.usage.feature3'),
        t('pricingModelsData.usage.feature4')
      ]
    },
    {
      title: t('pricingModelsData.enterprise.title'),
      description: t('pricingModelsData.enterprise.description'),
      features: [
        t('pricingModelsData.enterprise.feature1'),
        t('pricingModelsData.enterprise.feature2'),
        t('pricingModelsData.enterprise.feature3'),
        t('pricingModelsData.enterprise.feature4')
      ]
    }
  ];

  const saasTechnologies = [
    "React", "Next.js", "Node.js", "PostgreSQL", "Redis", "AWS", "Stripe", "Auth0"
  ];

  const benefits = [
    t('benefitsData.benefit1'),
    t('benefitsData.benefit2'),
    t('benefitsData.benefit3'),
    t('benefitsData.benefit4'),
    t('benefitsData.benefit5'),
    t('benefitsData.benefit6'),
    t('benefitsData.benefit7'),
    t('benefitsData.benefit8'),
    t('benefitsData.benefit9'),
    t('benefitsData.benefit10')
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20">
        <div className="container mx-auto px-4">
          <AnimatedSection className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 text-sm px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white">
              {t('hero.badge')}
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {t('hero.title')}
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              {t('hero.description')}
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {saasTechnologies.slice(0, 8).map((tech, index) => (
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
              {t('features.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('features.description')}
            </p>
          </AnimatedSection>

          <AnimatedGrid>
            {features.map((feature, index) => (
              <Card key={index} className="h-full hover:shadow-lg transition-all duration-300 group border-0 bg-gradient-to-br from-background to-muted/20">
                <CardHeader>
                  <div className="mb-4 p-3 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full w-fit group-hover:from-purple-500/20 group-hover:to-pink-500/20 transition-colors">
                    <div className="text-purple-600 dark:text-purple-400">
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

      {/* Pricing Models Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t('pricingModels.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('pricingModels.description')}
            </p>
          </AnimatedSection>

          <AnimatedGrid className="grid md:grid-cols-2 gap-8">
            {saasModels.map((model, index) => (
              <Card key={index} className="h-full hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-purple-600 dark:text-purple-400">
                    {model.title}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {model.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2">
                    {model.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </AnimatedGrid>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                {t('benefits.title')}
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                {t('benefits.description')}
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
              <Card className="p-8 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border-0">
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="text-2xl">{t('process.title')}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-6">
                  {[
                    { step: "01", title: t('processData.step1Title'), desc: t('processData.step1Description') },
                    { step: "02", title: t('processData.step2Title'), desc: t('processData.step2Description') },
                    { step: "03", title: t('processData.step3Title'), desc: t('processData.step3Description') },
                    { step: "04", title: t('processData.step4Title'), desc: t('processData.step4Description') }
                  ].map((phase, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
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
