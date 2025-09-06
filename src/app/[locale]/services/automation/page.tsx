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
  Zap, 
  Workflow, 
  Clock, 
  TrendingUp, 
  Settings, 
  Bot,
  CheckCircle,
  Target,
  BarChart3
} from "lucide-react";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'AutomationPage' });
  
  return {
    title: "Business Process Automation Services | Workflow Automation | ProSoft Agency",
    description: "Streamline operations with intelligent automation solutions. Reduce costs, eliminate manual tasks, and boost productivity with custom workflow automation systems.",
    keywords: "business process automation, workflow automation, RPA, process optimization, intelligent automation, business efficiency, workflow management",
    openGraph: {
      title: "Business Process Automation Services | Workflow Automation | ProSoft Agency",
      description: "Streamline operations with intelligent automation solutions. Reduce costs, eliminate manual tasks, and boost productivity with custom workflow automation systems.",
      type: 'website',
    },
  };
}

export default async function AutomationPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'AutomationPage' });

  const features = [
    {
      icon: <Workflow className="h-6 w-6" />,
      title: t('sections.featuresData.feature1Title'),
      description: t('sections.featuresData.feature1Description')
    },
    {
      icon: <Bot className="h-6 w-6" />,
      title: t('sections.featuresData.feature2Title'),
      description: t('sections.featuresData.feature2Description')
    },
    {
      icon: <Settings className="h-6 w-6" />,
      title: t('sections.featuresData.feature3Title'),
      description: t('sections.featuresData.feature3Description')
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: t('sections.featuresData.feature4Title'),
      description: t('sections.featuresData.feature4Description')
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: t('sections.featuresData.feature5Title'),
      description: t('sections.featuresData.feature5Description')
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: t('sections.featuresData.feature6Title'),
      description: t('sections.featuresData.feature6Description')
    }
  ];

  const automationTools = [
    "Zapier", "Microsoft Power Automate", "UiPath", "Automation Anywhere", "Blue Prism", "n8n",
    "Apache Airflow", "Jenkins", "Selenium", "Python", "Node.js", "REST APIs"
  ];

  const processTypes = [
    {
      process: t('sections.processTypesData.process1Title'),
      description: t('sections.processTypesData.process1Description'),
      benefits: [t('sections.processTypesData.process1Benefit1'), t('sections.processTypesData.process1Benefit2'), t('sections.processTypesData.process1Benefit3'), t('sections.processTypesData.process1Benefit4')]
    },
    {
      process: t('sections.processTypesData.process2Title'),
      description: t('sections.processTypesData.process2Description'),
      benefits: [t('sections.processTypesData.process2Benefit1'), t('sections.processTypesData.process2Benefit2'), t('sections.processTypesData.process2Benefit3'), t('sections.processTypesData.process2Benefit4')]
    },
    {
      process: t('sections.processTypesData.process3Title'),
      description: t('sections.processTypesData.process3Description'),
      benefits: [t('sections.processTypesData.process3Benefit1'), t('sections.processTypesData.process3Benefit2'), t('sections.processTypesData.process3Benefit3'), t('sections.processTypesData.process3Benefit4')]
    },
    {
      process: t('sections.processTypesData.process4Title'),
      description: t('sections.processTypesData.process4Description'),
      benefits: [t('sections.processTypesData.process4Benefit1'), t('sections.processTypesData.process4Benefit2'), t('sections.processTypesData.process4Benefit3'), t('sections.processTypesData.process4Benefit4')]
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
      <section className="py-24 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20">
        <div className="container mx-auto px-4">
          <AnimatedSection className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-gradient-to-r from-orange-500/10 to-red-500/10 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-800 hover:bg-gradient-to-r hover:from-orange-500/20 hover:to-red-500/20">
              {t('title')}
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-600 via-red-500 to-pink-500 bg-clip-text text-transparent">
              {t('subtitle')}
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              {t('description')}
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {automationTools.slice(0, 8).map((tool, index) => (
                <Badge key={index} variant="secondary" className="text-sm">
                  {tool}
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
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
                  <div className="mb-4 p-3 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-full w-fit group-hover:from-orange-500/20 group-hover:to-red-500/20 transition-colors">
                    <div className="text-orange-600 dark:text-orange-400">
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

      {/* Process Types Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t('sections.technologies.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('sections.technologies.description')}
            </p>
          </AnimatedSection>

          <AnimatedGrid className="grid md:grid-cols-2 gap-8">
            {processTypes.map((process, index) => (
              <Card key={index} className="h-full hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-orange-600 dark:text-orange-400">
                    {process.process}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {process.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2">
                    {process.benefits.map((benefit, benefitIndex) => (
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
                {t('sections.roi.title')}
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                {t('sections.roi.description')}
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
              <Card className="p-8 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 border-0">
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="text-2xl">{t('sections.implementation.title')}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center text-sm font-bold text-orange-600 dark:text-orange-400">
                      01
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{t('sections.implementation.step1Title')}</h4>
                      <p className="text-sm text-muted-foreground">{t('sections.implementation.step1Description')}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center text-sm font-bold text-orange-600 dark:text-orange-400">
                      02
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{t('sections.implementation.step2Title')}</h4>
                      <p className="text-sm text-muted-foreground">{t('sections.implementation.step2Description')}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center text-sm font-bold text-orange-600 dark:text-orange-400">
                      03
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{t('sections.implementation.step3Title')}</h4>
                      <p className="text-sm text-muted-foreground">{t('sections.implementation.step3Description')}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center text-sm font-bold text-orange-600 dark:text-orange-400">
                      04
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{t('sections.implementation.step4Title')}</h4>
                      <p className="text-sm text-muted-foreground">{t('sections.implementation.step4Description')}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center text-sm font-bold text-orange-600 dark:text-orange-400">
                      05
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{t('sections.implementation.step5Title')}</h4>
                      <p className="text-sm text-muted-foreground">{t('sections.implementation.step5Description')}</p>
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
