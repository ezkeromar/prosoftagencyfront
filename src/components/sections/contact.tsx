"use client"

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Send
} from "lucide-react";

export default function Contact() {
  const t = useTranslations('Contact');

  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: t('info.email.title'),
      content: "hello@prosoft.agency",
      link: "mailto:hello@prosoft.agency"
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: t('info.phone.title'),
      content: "+44 20 7946 0958",
      link: "tel:+442079460958"
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: t('info.address.title'),
      content: t('info.address.content'),
      link: null
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: t('info.hours.title'),
      content: t('info.hours.content'),
      link: null
    }
  ];

  return (
    <section className="py-24 bg-background">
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

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="border-0 bg-muted/30">
              <CardHeader>
                <CardTitle className="text-2xl">{t('form.title')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      {t('form.firstName')}
                    </label>
                    <Input placeholder={t('form.firstNamePlaceholder')} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      {t('form.lastName')}
                    </label>
                    <Input placeholder={t('form.lastNamePlaceholder')} />
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    {t('form.email')}
                  </label>
                  <Input type="email" placeholder={t('form.emailPlaceholder')} />
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    {t('form.company')}
                  </label>
                  <Input placeholder={t('form.companyPlaceholder')} />
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    {t('form.message')}
                  </label>
                  <Textarea 
                    placeholder={t('form.messagePlaceholder')}
                    rows={6}
                  />
                </div>
                
                <Button size="lg" className="w-full group">
                  <Send className="mr-2 h-5 w-5" />
                  {t('form.submit')}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
              >
                <Card className="p-6 hover:shadow-lg transition-shadow border-0 bg-muted/30">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <div className="text-primary">
                        {info.icon}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">{info.title}</h3>
                      {info.link ? (
                        <a 
                          href={info.link}
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          {info.content}
                        </a>
                      ) : (
                        <p className="text-muted-foreground">{info.content}</p>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}

            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Card className="p-6 bg-primary/5 border-primary/20">
                <h3 className="font-semibold mb-3 text-primary">{t('cta.title')}</h3>
                <p className="text-muted-foreground mb-4">{t('cta.description')}</p>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  {t('cta.button')}
                </Button>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
