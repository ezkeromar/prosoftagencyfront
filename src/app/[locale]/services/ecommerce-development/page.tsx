import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { 
  ShoppingCart, 
  CreditCard, 
  Truck, 
  Shield, 
  Smartphone, 
  BarChart3,
  Users,
  Zap,
  CheckCircle,
  Globe,
  Search,
  Settings
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import AnimatedSection from '@/components/animated-section';
import AnimatedGrid from '@/components/animated-grid';
import ServiceCTA from '@/components/service-cta';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'EcommercePage' });
  
  return {
    title: t('meta.title'),
    description: t('meta.description'),
    keywords: t('meta.keywords'),
    openGraph: {
      title: t('meta.title'),
      description: t('meta.description'),
      type: 'website',
    },
  };
}

export default async function EcommerceDevelopmentPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'EcommercePage' });

  const features = [
    {
      icon: <ShoppingCart className="h-6 w-6" />,
      title: t('sections.featuresData.feature1Title'),
      description: t('sections.featuresData.feature1Description')
    },
    {
      icon: <CreditCard className="h-6 w-6" />,
      title: t('sections.featuresData.feature2Title'),
      description: t('sections.featuresData.feature2Description')
    },
    {
      icon: <Smartphone className="h-6 w-6" />,
      title: t('sections.featuresData.feature3Title'),
      description: t('sections.featuresData.feature3Description')
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: t('sections.featuresData.feature4Title'),
      description: t('sections.featuresData.feature4Description')
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: t('sections.featuresData.feature5Title'),
      description: t('sections.featuresData.feature5Description')
    },
    {
      icon: <Truck className="h-6 w-6" />,
      title: t('sections.featuresData.feature6Title'),
      description: t('sections.featuresData.feature6Description')
    }
  ];

  const platforms = [
    {
      platform: t('sections.platformsData.platform1Title'),
      description: t('sections.platformsData.platform1Description'),
      features: [t('sections.platformsData.platform1Feature1'), t('sections.platformsData.platform1Feature2'), t('sections.platformsData.platform1Feature3'), t('sections.platformsData.platform1Feature4')]
    },
    {
      platform: t('sections.platformsData.platform2Title'),
      description: t('sections.platformsData.platform2Description'),
      features: [t('sections.platformsData.platform2Feature1'), t('sections.platformsData.platform2Feature2'), t('sections.platformsData.platform2Feature3'), t('sections.platformsData.platform2Feature4')]
    },
    {
      platform: t('sections.platformsData.platform3Title'),
      description: t('sections.platformsData.platform3Description'),
      features: [t('sections.platformsData.platform3Feature1'), t('sections.platformsData.platform3Feature2'), t('sections.platformsData.platform3Feature3'), t('sections.platformsData.platform3Feature4')]
    },
    {
      platform: t('sections.platformsData.platform4Title'),
      description: t('sections.platformsData.platform4Description'),
      features: [t('sections.platformsData.platform4Feature1'), t('sections.platformsData.platform4Feature2'), t('sections.platformsData.platform4Feature3'), t('sections.platformsData.platform4Feature4')]
    }
  ];

  const benefits = [
    t('sections.benefitsData.benefit1'),
    t('sections.benefitsData.benefit2'),
    t('sections.benefitsData.benefit3'),
    t('sections.benefitsData.benefit4'),
    t('sections.benefitsData.benefit5'),
    t('sections.benefitsData.benefit6')
  ];

  const technologies = [
    "React", "Next.js", "Node.js", "Shopify", "WooCommerce", "Magento",
    "Stripe", "PayPal", "AWS", "MongoDB", "PostgreSQL", "Redis"
  ];

  return (
    <div className="min-h-screen">
      <Header />
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left">
              <Badge className="mb-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 text-green-600 dark:text-green-400 border-green-200 dark:border-green-800 hover:bg-gradient-to-r hover:from-green-500/20 hover:to-emerald-500/20">
                {t('title')}
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
                {t('subtitle')}
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                {t('description')}
              </p>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech, index) => (
                  <Badge key={index} variant="secondary" className="text-sm">
                    {tech}
                  </Badge>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 rounded-2xl blur-3xl opacity-20"></div>
                <Card className="relative p-8 bg-background/80 backdrop-blur-sm border-0 shadow-2xl">
                  <CardHeader className="p-0 mb-6">
                    <CardTitle className="text-2xl text-green-600 dark:text-green-400">
                      {t('sections.metricsData.title')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 space-y-4">
                    <div className="flex justify-between items-center">
                      <span>{t('sections.metricsData.conversionRate')}</span>
                      <span className="font-bold text-green-600">+250%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>{t('sections.metricsData.mobileSales')}</span>
                      <span className="font-bold text-green-600">+180%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>{t('sections.metricsData.pageSpeed')}</span>
                      <span className="font-bold text-green-600">{"<2s"}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>{t('sections.metricsData.satisfaction')}</span>
                      <span className="font-bold text-green-600">98%</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-transparent">
              {t('title')}
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              {t('description')}
            </p>
          </AnimatedSection>

          <AnimatedGrid className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="h-full hover:shadow-lg transition-all duration-300 group border-0 bg-gradient-to-br from-background to-muted/20">
                <CardHeader>
                  <div className="mb-4 p-3 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-full w-fit group-hover:from-green-500/20 group-hover:to-emerald-500/20 transition-colors">
                    <div className="text-green-600 dark:text-green-400">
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

      {/* Platforms Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t('sections.platforms.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('sections.platforms.description')}
            </p>
          </AnimatedSection>

          <AnimatedGrid className="grid md:grid-cols-2 gap-8">
            {platforms.map((platform, index) => (
              <Card key={index} className="h-full hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-green-600 dark:text-green-400">
                    {platform.platform}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {platform.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2">
                    {platform.features.map((feature, featureIndex) => (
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
                {t('sections.benefitsSection.title')}
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                {t('sections.benefitsSection.description')}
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
              <Card className="p-8 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-0">
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="text-2xl">{t('sections.processSection.title')}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      01
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{t('sections.processSection.step1Title')}</h4>
                      <p className="text-sm text-muted-foreground">{t('sections.processSection.step1Description')}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      02
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{t('sections.processSection.step2Title')}</h4>
                      <p className="text-sm text-muted-foreground">{t('sections.processSection.step2Description')}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      03
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{t('sections.processSection.step3Title')}</h4>
                      <p className="text-sm text-muted-foreground">{t('sections.processSection.step3Description')}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      04
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{t('sections.processSection.step4Title')}</h4>
                      <p className="text-sm text-muted-foreground">{t('sections.processSection.step4Description')}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      05
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{t('sections.processSection.step5Title')}</h4>
                      <p className="text-sm text-muted-foreground">{t('sections.processSection.step5Description')}</p>
                    </div>
                  </div>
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
