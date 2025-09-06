"use client"

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  Award, 
  Clock, 
  Globe,
  ArrowRight
} from "lucide-react";

export default function About() {
  const t = useTranslations('About');

  const stats = [
    {
      icon: <Users className="h-8 w-8" />,
      number: "200+",
      label: t('stats.projects')
    },
    {
      icon: <Award className="h-8 w-8" />,
      number: "98%",
      label: t('stats.satisfaction')
    },
    {
      icon: <Clock className="h-8 w-8" />,
      number: "10+",
      label: t('stats.experience')
    },
    {
      icon: <Globe className="h-8 w-8" />,
      number: "25+",
      label: t('stats.countries')
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              {t('badge')}
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              {t('title')}
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {t('description')}
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-3" />
                <p className="text-muted-foreground">{t('points.innovation')}</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-3" />
                <p className="text-muted-foreground">{t('points.quality')}</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-3" />
                <p className="text-muted-foreground">{t('points.support')}</p>
              </div>
            </div>

            <Button size="lg" className="group">
              {t('cta')}
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
              >
                <Card className="text-center p-6 hover:shadow-lg transition-shadow border-0 bg-muted/30">
                  <CardContent className="p-0">
                    <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                      <div className="text-primary">
                        {stat.icon}
                      </div>
                    </div>
                    <div className="text-3xl font-bold mb-2">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
