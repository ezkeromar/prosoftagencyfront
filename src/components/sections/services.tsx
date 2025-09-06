"use client"

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Link } from '@/i18n/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Code2, 
  Smartphone, 
  ShoppingCart, 
  Search, 
  Palette, 
  Cloud,
  Globe,
  Bot,
  Zap,
  Layers,
  ArrowRight
} from "lucide-react";

export default function Services() {
  const t = useTranslations('Services');

  const services = [
    {
      icon: <Code2 className="h-8 w-8" />,
      title: t('webDev.title'),
      description: t('webDev.description'),
      features: [
        t('webDev.features.0'),
        t('webDev.features.1'),
        t('webDev.features.2')
      ],
      href: '/services/web-development'
    },
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: t('mobileDev.title'),
      description: t('mobileDev.description'),
      features: [
        t('mobileDev.features.0'),
        t('mobileDev.features.1'),
        t('mobileDev.features.2')
      ],
      href: '/services/mobile-development'
    },
    {
      icon: <ShoppingCart className="h-8 w-8" />,
      title: t('ecommerce.title'),
      description: t('ecommerce.description'),
      features: [
        t('ecommerce.features.0'),
        t('ecommerce.features.1'),
        t('ecommerce.features.2')
      ],
      href: '/services/ecommerce-development'
    },
    {
      icon: <Search className="h-8 w-8" />,
      title: t('seo.title'),
      description: t('seo.description'),
      features: [
        t('seo.features.0'),
        t('seo.features.1'),
        t('seo.features.2')
      ],
      href: '/services/seo-services'
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: t('design.title'),
      description: t('design.description'),
      features: [
        t('design.features.0'),
        t('design.features.1'),
        t('design.features.2')
      ],
      href: '/services/design-services'
    },
    {
      icon: <Bot className="h-8 w-8" />,
      title: t('aiDev.title'),
      description: t('aiDev.description'),
      features: [
        t('aiDev.features.0'),
        t('aiDev.features.1'),
        t('aiDev.features.2')
      ],
      href: '/services/ai-development'
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: t('automation.title'),
      description: t('automation.description'),
      features: [
        t('automation.features.0'),
        t('automation.features.1'),
        t('automation.features.2')
      ],
      href: '/services/automation'
    },
    {
      icon: <Layers className="h-8 w-8" />,
      title: t('saas.title'),
      description: t('saas.description'),
      features: [
        t('saas.features.0'),
        t('saas.features.1'),
        t('saas.features.2')
      ],
      href: '/services/saas-development'
    },
    {
      icon: <Cloud className="h-8 w-8" />,
      title: t('cloud.title'),
      description: t('cloud.description'),
      features: [
        t('cloud.features.0'),
        t('cloud.features.1'),
        t('cloud.features.2')
      ],
      href: '/services/cloud-services'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            {t('title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full hover:shadow-lg transition-all duration-300 group border-0 bg-background/60 backdrop-blur-sm">
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors">
                    <div className="text-primary">
                      {service.icon}
                    </div>
                  </div>
                  <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href={service.href}>
                    <Button variant="outline" className="w-full group">
                      {t('learnMore')}
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
