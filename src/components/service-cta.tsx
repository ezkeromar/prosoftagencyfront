"use client"

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MessageCircle, Calendar, ArrowRight } from "lucide-react";

export default function ServiceCTA() {
  const t = useTranslations('ServiceCTA');

  const ctaOptions = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: t('email.title'),
      description: t('email.description'),
      action: t('email.action'),
      href: "mailto:contact@prosoft.agency?subject=Service Inquiry",
      color: "bg-blue-500 hover:bg-blue-600"
    },
    {
      icon: <MessageCircle className="h-6 w-6" />,
      title: t('whatsapp.title'),
      description: t('whatsapp.description'),
      action: t('whatsapp.action'),
      href: "https://wa.me/1234567890?text=Hi, I'm interested in your services",
      color: "bg-green-500 hover:bg-green-600"
    },
    {
      icon: <Calendar className="h-6 w-6" />,
      title: t('call.title'),
      description: t('call.description'),
      action: t('call.action'),
      href: "https://calendly.com/prosoft-agency",
      color: "bg-purple-500 hover:bg-purple-600"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {ctaOptions.map((option, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300 group border-0 bg-background/80 backdrop-blur-sm">
                <CardHeader className="text-center pb-4">
                  <div className={`mx-auto mb-4 p-4 rounded-full w-fit text-white ${option.color} transition-colors`}>
                    {option.icon}
                  </div>
                  <CardTitle className="text-xl">{option.title}</CardTitle>
                  <CardDescription className="text-base">
                    {option.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Button 
                    asChild 
                    className={`w-full ${option.color} text-white border-0 group`}
                  >
                    <a href={option.href} target="_blank" rel="noopener noreferrer">
                      {option.action}
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
