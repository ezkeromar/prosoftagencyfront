import { getTranslations } from 'next-intl/server';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, ArrowRight, Code, Smartphone, ShoppingCart, Cloud, Search, Palette, Zap, Brain, Settings, Layers } from "lucide-react";
import Link from "next/link";
import AnimatedSection from "@/components/animated-section";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import ServiceCTA from "@/components/service-cta";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'ServicesPage.meta' });
  
  return {
    title: t('title'),
    description: t('description'),
    keywords: t('keywords'),
    openGraph: {
      title: t('title'),
      description: t('description'),
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
    },
  };
}

const services = [
  {
    id: 'web-development',
    icon: Code,
    href: '/services/web-development',
    gradient: 'from-blue-500 to-cyan-500',
    bgGradient: 'from-blue-400/20 to-cyan-400/20'
  },
  {
    id: 'mobile-development', 
    icon: Smartphone,
    href: '/services/mobile-development',
    gradient: 'from-purple-500 to-pink-500',
    bgGradient: 'from-purple-400/20 to-pink-400/20'
  },
  {
    id: 'ecommerce-development',
    icon: ShoppingCart,
    href: '/services/ecommerce-development', 
    gradient: 'from-green-500 to-emerald-500',
    bgGradient: 'from-green-400/20 to-emerald-400/20'
  },
  {
    id: 'cloud-services',
    icon: Cloud,
    href: '/services/cloud-services',
    gradient: 'from-cyan-500 to-blue-500',
    bgGradient: 'from-cyan-400/20 to-blue-400/20'
  },
  {
    id: 'seo-services',
    icon: Search,
    href: '/services/seo-services',
    gradient: 'from-orange-500 to-red-500', 
    bgGradient: 'from-orange-400/20 to-red-400/20'
  },
  {
    id: 'design-services',
    icon: Palette,
    href: '/services/design-services',
    gradient: 'from-pink-500 to-rose-500',
    bgGradient: 'from-pink-400/20 to-rose-400/20'
  },
  {
    id: 'automation',
    icon: Zap,
    href: '/services/automation',
    gradient: 'from-yellow-500 to-orange-500',
    bgGradient: 'from-yellow-400/20 to-orange-400/20'
  },
  {
    id: 'ai-development',
    icon: Brain,
    href: '/services/ai-development',
    gradient: 'from-indigo-500 to-purple-500',
    bgGradient: 'from-indigo-400/20 to-purple-400/20'
  },
  {
    id: 'saas-development',
    icon: Layers,
    href: '/services/saas-development',
    gradient: 'from-teal-500 to-green-500',
    bgGradient: 'from-teal-400/20 to-green-400/20'
  }
];

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'ServicesPage' });

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30 pt-16">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 blur-3xl"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <AnimatedSection direction="up">
            <Badge variant="outline" className="mb-6 px-4 py-2 text-sm font-medium">
              {t('badge')}
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent mb-6">
              {t('title')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
              {t('subtitle')}
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {t('highlights').split(',').map((highlight: string, index: number) => (
                <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  {highlight.trim()}
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="up">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                {t('sections.services.title')}
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                {t('sections.services.description')}
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <AnimatedSection 
                  key={service.id} 
                  direction={index % 2 === 0 ? "left" : "right"}
                  delay={index * 0.1}
                >
                  <Card className="group relative h-full overflow-hidden border-0 bg-background/50 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02]">
                    {/* Background Gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out`}></div>
                    
                    {/* Animated Border */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-10 blur-lg transition-all duration-300 ease-out`}></div>
                    
                    <CardHeader className="relative z-10 pb-4">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.gradient} p-4 mb-4 group-hover:scale-110 transition-transform duration-300 ease-out`}>
                        <Icon className="w-full h-full text-white" />
                      </div>
                      <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors duration-300 ease-out">
                        {t(`sections.servicesData.${service.id}.title`)}
                      </CardTitle>
                      <CardDescription className="text-muted-foreground">
                        {t(`sections.servicesData.${service.id}.description`)}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="relative z-10 pt-0">
                      <div className="space-y-3 mb-6">
                        {t(`sections.servicesData.${service.id}.features`).split(',').map((feature: string, idx: number) => (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span>{feature.trim()}</span>
                          </div>
                        ))}
                      </div>
                      
                      <Link href={`/${locale}${service.href}`}>
                        <Button className="w-full group/btn relative overflow-hidden transition-all duration-300 ease-out hover:shadow-lg">
                          <span className="relative z-10 flex items-center gap-2">
                            {t('learnMore')}
                            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300 ease-out" />
                          </span>
                          <div className={`absolute inset-0 bg-gradient-to-r ${service.gradient} opacity-0 group-hover/btn:opacity-100 transition-all duration-300 ease-out`}></div>
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <ServiceCTA />
      </div>
      <Footer />
    </>
  );
}