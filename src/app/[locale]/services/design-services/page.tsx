import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { 
  Palette, 
  Figma, 
  Smartphone, 
  Monitor, 
  Users, 
  Eye,
  Layers,
  Zap,
  CheckCircle,
  Brush,
  Layout,
  Sparkles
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
  const t = await getTranslations({ locale, namespace: 'DesignPage' });
  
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

export default async function DesignServicesPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'DesignPage' });

  const services = [
    {
      icon: <Layout className="h-6 w-6" />,
      title: t('sections.featuresData.feature1Title'),
      description: t('sections.featuresData.feature1Description')
    },
    {
      icon: <Smartphone className="h-6 w-6" />,
      title: t('sections.featuresData.feature2Title'),
      description: t('sections.featuresData.feature2Description')
    },
    {
      icon: <Monitor className="h-6 w-6" />,
      title: t('sections.featuresData.feature3Title'),
      description: t('sections.featuresData.feature3Description')
    },
    {
      icon: <Palette className="h-6 w-6" />,
      title: t('sections.featuresData.feature4Title'),
      description: t('sections.featuresData.feature4Description')
    },
    {
      icon: <Figma className="h-6 w-6" />,
      title: t('sections.featuresData.feature5Title'),
      description: t('sections.featuresData.feature5Description')
    },
    {
      icon: <Sparkles className="h-6 w-6" />,
      title: t('sections.featuresData.feature6Title'),
      description: t('sections.featuresData.feature6Description')
    }
  ];

  const designTypes = [
    {
      type: t('sections.designTypesData.type1Title'),
      description: t('sections.designTypesData.type1Description'),
      benefits: [t('sections.designTypesData.type1Benefit1'), t('sections.designTypesData.type1Benefit2'), t('sections.designTypesData.type1Benefit3'), t('sections.designTypesData.type1Benefit4')]
    },
    {
      type: t('sections.designTypesData.type2Title'),
      description: t('sections.designTypesData.type2Description'),
      benefits: [t('sections.designTypesData.type2Benefit1'), t('sections.designTypesData.type2Benefit2'), t('sections.designTypesData.type2Benefit3'), t('sections.designTypesData.type2Benefit4')]
    },
    {
      type: t('sections.designTypesData.type3Title'),
      description: t('sections.designTypesData.type3Description'),
      benefits: [t('sections.designTypesData.type3Benefit1'), t('sections.designTypesData.type3Benefit2'), t('sections.designTypesData.type3Benefit3'), t('sections.designTypesData.type3Benefit4')]
    },
    {
      type: t('sections.designTypesData.type4Title'),
      description: t('sections.designTypesData.type4Description'),
      benefits: [t('sections.designTypesData.type4Benefit1'), t('sections.designTypesData.type4Benefit2'), t('sections.designTypesData.type4Benefit3'), t('sections.designTypesData.type4Benefit4')]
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

  const tools = [
    "Figma", "Adobe Creative Suite", "Sketch", "InVision", 
    "Principle", "Framer", "Miro", "Notion"
  ];

  return (
    <div className="min-h-screen">
      <Header />
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left">
              <Badge className="mb-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800 hover:bg-gradient-to-r hover:from-purple-500/20 hover:to-pink-500/20">
                {t('title')}
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-pink-600 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
                {t('subtitle')}
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
                {t('description')}
              </p>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool, index) => (
                  <Badge key={index} variant="secondary" className="text-sm">
                    {tool}
                  </Badge>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-500 rounded-2xl blur-3xl opacity-20"></div>
                <Card className="relative p-8 bg-background/80 backdrop-blur-sm border-0 shadow-2xl">
                  <CardHeader className="p-0 mb-6">
                    <CardTitle className="text-2xl text-purple-600 dark:text-purple-400">
                      {t('sections.designResults.title')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 space-y-4">
                    <div className="flex justify-between items-center">
                      <span>{t('sections.designResults.userEngagement')}</span>
                      <span className="font-bold text-purple-600">+300%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>{t('sections.designResults.conversionRate')}</span>
                      <span className="font-bold text-purple-600">+250%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>{t('sections.designResults.userSatisfaction')}</span>
                      <span className="font-bold text-purple-600">95%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>{t('sections.designResults.brandRecognition')}</span>
                      <span className="font-bold text-purple-600">+400%</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Services Section */}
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

          <AnimatedGrid className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="h-full hover:shadow-lg transition-all duration-300 group border-0 bg-gradient-to-br from-background to-muted/20">
                <CardHeader>
                  <div className="mb-4 p-3 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full w-fit group-hover:from-purple-500/20 group-hover:to-pink-500/20 transition-colors">
                    <div className="text-purple-600 dark:text-purple-400">
                      {service.icon}
                    </div>
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </AnimatedGrid>
        </div>
      </section>

      {/* Design Types Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t('sections.designTypes.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('sections.designTypes.description')}
            </p>
          </AnimatedSection>

          <AnimatedGrid className="grid md:grid-cols-2 gap-8">
            {designTypes.map((design, index) => (
              <Card key={index} className="h-full hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-purple-600 dark:text-purple-400">
                    {design.type}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {design.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2">
                    {design.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span>{benefit}</span>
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
              <Card className="p-8 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border-0">
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="text-2xl">{t('sections.process.title')}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-6">
                  {[
                    { step: "01", title: t('sections.processData.step1Title'), desc: t('sections.processData.step1Description') },
                    { step: "02", title: t('sections.processData.step2Title'), desc: t('sections.processData.step2Description') },
                    { step: "03", title: t('sections.processData.step3Title'), desc: t('sections.processData.step3Description') },
                    { step: "04", title: t('sections.processData.step4Title'), desc: t('sections.processData.step4Description') },
                    { step: "05", title: t('sections.processData.step5Title'), desc: t('sections.processData.step5Description') }
                  ].map((item, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {item.step}
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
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
