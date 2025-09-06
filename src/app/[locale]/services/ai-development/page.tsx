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
  Bot, 
  Brain, 
  Zap, 
  Target, 
  TrendingUp, 
  Shield,
  CheckCircle,
  Cpu,
  Database
} from "lucide-react";

interface Props {
  params: {
    locale: string;
  };
}

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'AIDevelopmentPage.meta' });
  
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

export default function AIDevelopmentPage({ params: { locale } }: Props) {
  const t = useTranslations('AIDevelopmentPage');
  const features = [
    {
      icon: <Brain className="h-6 w-6" />,
      title: t('featuresData.feature1Title'),
      description: t('featuresData.feature1Description')
    },
    {
      icon: <Bot className="h-6 w-6" />,
      title: t('featuresData.feature2Title'),
      description: t('featuresData.feature2Description')
    },
    {
      icon: <Cpu className="h-6 w-6" />,
      title: t('featuresData.feature3Title'),
      description: t('featuresData.feature3Description')
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: t('featuresData.feature4Title'),
      description: t('featuresData.feature4Description')
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: t('featuresData.feature5Title'),
      description: t('featuresData.feature5Description')
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: t('featuresData.feature6Title'),
      description: t('featuresData.feature6Description')
    }
  ];

  const aiTechnologies = [
    "TensorFlow", "PyTorch", "OpenAI GPT", "Hugging Face", "Scikit-learn", "Keras",
    "LangChain", "Vector Databases", "MLOps", "Computer Vision", "NLP", "Deep Learning"
  ];

  const useCases = [
    {
      industry: t('useCasesData.ecommerce.industry'),
      applications: [
        t('useCasesData.ecommerce.app1'),
        t('useCasesData.ecommerce.app2'),
        t('useCasesData.ecommerce.app3'),
        t('useCasesData.ecommerce.app4')
      ]
    },
    {
      industry: t('useCasesData.healthcare.industry'),
      applications: [
        t('useCasesData.healthcare.app1'),
        t('useCasesData.healthcare.app2'),
        t('useCasesData.healthcare.app3'),
        t('useCasesData.healthcare.app4')
      ]
    },
    {
      industry: t('useCasesData.finance.industry'),
      applications: [
        t('useCasesData.finance.app1'),
        t('useCasesData.finance.app2'),
        t('useCasesData.finance.app3'),
        t('useCasesData.finance.app4')
      ]
    },
    {
      industry: t('useCasesData.manufacturing.industry'),
      applications: [
        t('useCasesData.manufacturing.app1'),
        t('useCasesData.manufacturing.app2'),
        t('useCasesData.manufacturing.app3'),
        t('useCasesData.manufacturing.app4')
      ]
    }
  ];

  const benefits = [
    t('benefitsData.benefit1'),
    t('benefitsData.benefit2'),
    t('benefitsData.benefit3'),
    t('benefitsData.benefit4'),
    t('benefitsData.benefit5'),
    t('benefitsData.benefit6')
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
        <div className="container mx-auto px-4">
          <AnimatedSection className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-6 bg-white/50 dark:bg-gray-800/50">
              {t('hero.badge')}
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {t('hero.title')}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              {t('hero.description')}
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {aiTechnologies.slice(0, 8).map((tech, index) => (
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
                  <div className="mb-4 p-3 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full w-fit group-hover:from-blue-500/20 group-hover:to-purple-500/20 transition-colors">
                    <div className="text-blue-600 dark:text-blue-400">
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

      {/* Use Cases Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t('useCases.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('useCases.description')}
            </p>
          </AnimatedSection>

          <AnimatedGrid className="grid md:grid-cols-2 gap-8">
            {useCases.map((useCase, index) => (
              <Card key={index} className="h-full hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-blue-600 dark:text-blue-400">
                    {useCase.industry}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2">
                    {useCase.applications.map((app, appIndex) => (
                      <div key={appIndex} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span>{app}</span>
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
                    <TrendingUp className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-base">{benefit}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <Card className="p-8 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border-0">
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="text-2xl">{t('process.title')}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-6">
                  {[
                    { step: "01", title: t('processData.step1Title'), desc: t('processData.step1Description') },
                    { step: "02", title: t('processData.step2Title'), desc: t('processData.step2Description') },
                    { step: "03", title: t('processData.step3Title'), desc: t('processData.step3Description') },
                    { step: "04", title: t('processData.step4Title'), desc: t('processData.step4Description') },
                    { step: "05", title: t('processData.step5Title'), desc: t('processData.step5Description') }
                  ].map((phase, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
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
