import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { 
  Cloud, 
  Server, 
  Shield, 
  Zap, 
  Database, 
  Globe,
  Lock,
  BarChart3,
  CheckCircle,
  Settings,
  Layers,
  ArrowUpDown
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
  const t = await getTranslations({ locale, namespace: 'CloudPage' });
  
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

export default async function CloudServicesPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'CloudPage' });

  const services = [
    {
      icon: <Cloud className="h-6 w-6" />,
      title: t('sections.servicesData.service1Title'),
      description: t('sections.servicesData.service1Description')
    },
    {
      icon: <Server className="h-6 w-6" />,
      title: t('sections.servicesData.service2Title'),
      description: t('sections.servicesData.service2Description')
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: t('sections.servicesData.service3Title'),
      description: t('sections.servicesData.service3Description')
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: t('sections.servicesData.service4Title'),
      description: t('sections.servicesData.service4Description')
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: t('sections.servicesData.service5Title'),
      description: t('sections.servicesData.service5Description')
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: t('sections.servicesData.service6Title'),
      description: t('sections.servicesData.service6Description')
    }
  ];

  const cloudPlatforms = [
    {
      platform: t('sections.platformsData.platform1Title'),
      description: t('sections.platformsData.platform1Description'),
      benefits: [t('sections.platformsData.platform1Benefit1'), t('sections.platformsData.platform1Benefit2'), t('sections.platformsData.platform1Benefit3'), t('sections.platformsData.platform1Benefit4')]
    },
    {
      platform: t('sections.platformsData.platform2Title'),
      description: t('sections.platformsData.platform2Description'),
      benefits: [t('sections.platformsData.platform2Benefit1'), t('sections.platformsData.platform2Benefit2'), t('sections.platformsData.platform2Benefit3'), t('sections.platformsData.platform2Benefit4')]
    },
    {
      platform: t('sections.platformsData.platform3Title'),
      description: t('sections.platformsData.platform3Description'),
      benefits: [t('sections.platformsData.platform3Benefit1'), t('sections.platformsData.platform3Benefit2'), t('sections.platformsData.platform3Benefit3'), t('sections.platformsData.platform3Benefit4')]
    },
    {
      platform: t('sections.platformsData.platform4Title'),
      description: t('sections.platformsData.platform4Description'),
      benefits: [t('sections.platformsData.platform4Benefit1'), t('sections.platformsData.platform4Benefit2'), t('sections.platformsData.platform4Benefit3'), t('sections.platformsData.platform4Benefit4')]
    }
  ];

  const benefits = [
    t('sections.cloudBenefitsData.benefit1'),
    t('sections.cloudBenefitsData.benefit2'),
    t('sections.cloudBenefitsData.benefit3'),
    t('sections.cloudBenefitsData.benefit4'),
    t('sections.cloudBenefitsData.benefit5'),
    t('sections.cloudBenefitsData.benefit6')
  ];

  const technologies = [
    "AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform",
    "Jenkins", "GitLab CI/CD", "Prometheus", "Grafana", "ELK Stack", "Redis"
  ];

  return (
    <div className="min-h-screen">
      <Header />
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/20 dark:to-blue-950/20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left">
              <Badge className="mb-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-200 dark:border-cyan-800 hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-blue-500/20">
                {t('title')}
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
                {t('subtitle')}
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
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
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl blur-3xl opacity-20"></div>
                <Card className="relative p-8 bg-background/80 backdrop-blur-sm border-0 shadow-2xl">
                  <CardHeader className="p-0 mb-6">
                    <CardTitle className="text-2xl text-cyan-600 dark:text-cyan-400">
                      {t('sections.cloudResults.title')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 space-y-4">
                    <div className="flex justify-between items-center">
                      <span>{t('sections.cloudResults.costReduction')}</span>
                      <span className="font-bold text-cyan-600">-50%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>{t('sections.cloudResults.deploymentSpeed')}</span>
                      <span className="font-bold text-cyan-600">10x {t('sections.cloudResults.Faster')}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>{t('sections.cloudResults.uptime')}</span>
                      <span className="font-bold text-cyan-600">99.9%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>{t('sections.cloudResults.scalability')}</span>
                      <span className="font-bold text-cyan-600">{t('sections.cloudResults.Unlimited')}</span>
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
                  <div className="mb-4 p-3 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full w-fit group-hover:from-cyan-500/20 group-hover:to-blue-500/20 transition-colors">
                    <div className="text-cyan-600 dark:text-cyan-400">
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

      {/* Cloud Platforms Section */}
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
            {cloudPlatforms.map((platform, index) => (
              <Card key={index} className="h-full hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-cyan-600 dark:text-cyan-400">
                    {platform.platform}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {platform.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2">
                    {platform.benefits.map((benefit, benefitIndex) => (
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
              <Card className="p-8 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/20 dark:to-blue-950/20 border-0">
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
                      <div className="flex-shrink-0 w-8 h-8 bg-cyan-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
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
