import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ServiceCTA from '@/components/service-cta';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import AnimatedSection from "@/components/animated-section";
import AnimatedGrid from "@/components/animated-grid";
import { 
  Smartphone, 
  Tablet, 
  Zap, 
  Shield, 
  Users, 
  Store,
  CheckCircle,
  Globe,
  Battery
} from "lucide-react";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'MobilePage' });
  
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

export default async function MobileDevelopmentPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'MobilePage' });
  const features = [
    {
      icon: <Smartphone className="h-6 w-6" />,
      title: t('sections.featuresData.feature1Title'),
      description: t('sections.featuresData.feature1Description')
    },
    {
      icon: <Globe className="h-6 w-6" />,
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
      icon: <Users className="h-6 w-6" />,
      title: t('sections.featuresData.feature5Title'),
      description: t('sections.featuresData.feature5Description')
    },
    {
      icon: <Store className="h-6 w-6" />,
      title: t('sections.featuresData.feature6Title'),
      description: t('sections.featuresData.feature6Description')
    }
  ];

  const mobileTechnologies = [
    "React Native", "Flutter", "Swift", "Kotlin", "Xamarin", "Ionic",
    "Firebase", "AWS Mobile", "GraphQL", "Redux", "TypeScript", "Jest"
  ];

  const appTypes = [
    {
      type: t('sections.appTypesData.type1Title'),
      description: t('sections.appTypesData.type1Description'),
      features: [t('sections.appTypesData.type1Feature1'), t('sections.appTypesData.type1Feature2'), t('sections.appTypesData.type1Feature3'), t('sections.appTypesData.type1Feature4')]
    },
    {
      type: t('sections.appTypesData.type2Title'),
      description: t('sections.appTypesData.type2Description'),
      features: [t('sections.appTypesData.type2Feature1'), t('sections.appTypesData.type2Feature2'), t('sections.appTypesData.type2Feature3'), t('sections.appTypesData.type2Feature4')]
    },
    {
      type: t('sections.appTypesData.type3Title'),
      description: t('sections.appTypesData.type3Description'),
      features: [t('sections.appTypesData.type3Feature1'), t('sections.appTypesData.type3Feature2'), t('sections.appTypesData.type3Feature3'), t('sections.appTypesData.type3Feature4')]
    },
    {
      type: t('sections.appTypesData.type4Title'),
      description: t('sections.appTypesData.type4Description'),
      features: [t('sections.appTypesData.type4Feature1'), t('sections.appTypesData.type4Feature2'), t('sections.appTypesData.type4Feature3'), t('sections.appTypesData.type4Feature4')]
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

  return (
    <div className="min-h-screen">
      <Header />
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20">
        <div className="container mx-auto px-4">
          <AnimatedSection className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 text-sm px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white">
              {t('title')}
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              {t('subtitle')}
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              {t('description')}
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {mobileTechnologies.slice(0, 8).map((tech, index) => (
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
              <Card key={index} className="h-full hover:shadow-lg transition-all duration-300 group border-0 bg-gradient-to-br from-background to-muted/20">
                <CardHeader>
                  <div className="mb-4 p-3 bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-full w-fit group-hover:from-green-500/20 group-hover:to-blue-500/20 transition-colors">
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

      {/* App Types Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t('sections.appTypes.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('sections.appTypes.description')}
            </p>
          </AnimatedSection>

          <AnimatedGrid className="grid md:grid-cols-2 gap-8">
            {appTypes.map((app, index) => (
              <Card key={index} className="h-full hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-green-600 dark:text-green-400">
                    {app.type}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {app.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2">
                    {app.features.map((feature, featureIndex) => (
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
              <Card className="p-8 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20 border-0">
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
                  ].map((phase, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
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
