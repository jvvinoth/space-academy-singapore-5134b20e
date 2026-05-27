"use client";

import Image from "next/image";
import { siteContent } from "@/lib/siteContent";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Rocket, Telescope, Satellite, Compass, CheckCircle2, Star, Mail, MapPin } from "lucide-react";
import { useState } from "react";

const iconMap = {
  rocket: Rocket,
  telescope: Telescope,
  satellite: Satellite,
  compass: Compass,
};

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    program: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:${siteContent.contact.email}?subject=Contact from ${formData.name}&body=Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0APhone: ${formData.phone}%0D%0AProgram: ${formData.program}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
    window.location.href = mailtoLink;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=1200&h=800&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="relative container mx-auto px-4 py-24 md:py-32 lg:py-40">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Badge className="bg-blue-500/20 text-blue-200 border-blue-400/30 text-sm px-4 py-1">
              {siteContent.tagline}
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              {siteContent.hero.headline}
            </h1>
            <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
              {siteContent.hero.subheadline}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                {siteContent.hero.ctaButton}
              </Button>
              <Button size="lg" variant="outline" className="border-blue-300 text-white hover:bg-blue-900/50">
                {siteContent.hero.secondaryCtaButton}
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent"></div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Our Educational Programs
            </h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive space science education designed to inspire and empower the next generation of space explorers
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteContent.services.map((service, index) => {
              const IconComponent = iconMap[service.icon as keyof typeof iconMap];
              return (
                <Card key={index} className="border-2 hover:border-blue-500 transition-all hover:shadow-lg">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                      <IconComponent className="w-6 h-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center text-sm">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mr-2 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                {siteContent.about.headline}
              </h2>
              <p className="text-xl text-muted-foreground mb-4">
                {siteContent.about.subheadline}
              </p>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                {siteContent.about.description}
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {siteContent.about.stats.map((stat, index) => (
                <Card key={index} className="text-center border-2">
                  <CardContent className="pt-6">
                    <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                      {stat.value}
                    </div>
                    <div className="font-semibold text-lg mb-1">{stat.label}</div>
                    <div className="text-sm text-muted-foreground">
                      {stat.description}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Certifications */}
            <div className="bg-white rounded-lg p-8 border-2">
              <h3 className="text-2xl font-bold mb-6 text-center">
                Accreditations & Recognition
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {siteContent.about.certifications.map((cert, index) => (
                  <div key={index} className="flex items-start">
                    <Star className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-1" />
                    <span className="text-base">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              {siteContent.process.headline}
            </h2>
            <p className="text-lg text-muted-foreground">
              {siteContent.process.subheadline}
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="space-y-8">
              {siteContent.process.steps.map((step, index) => (
                <Card key={index} className="border-l-4 border-l-blue-600">
                  <CardHeader>
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold">
                          {step.number}
                        </div>
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-2xl mb-3">{step.title}</CardTitle>
                        <CardDescription className="text-base leading-relaxed">
                          {step.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              What Our Students Say
            </h2>
            <p className="text-lg text-muted-foreground">
              Real stories from students and parents who have experienced our transformational programs
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {siteContent.testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2">
                <CardContent className="pt-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-base mb-6 leading-relaxed italic">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-4">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.author}
                      width={50}
                      height={50}
                      className="rounded-full"
                    />
                    <div>
                      <div className="font-semibold">{testimonial.author}</div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-blue-900 to-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              {siteContent.cta.headline}
            </h2>
            <p className="text-xl text-blue-100">
              {siteContent.cta.subheadline}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50 px-8">
                {siteContent.cta.buttonText}
              </Button>
              <div className="flex items-center gap-2 text-blue-100">
                <span>{siteContent.cta.alternativeText}</span>
                <a
                  href={`mailto:${siteContent.cta.alternativeLink}`}
                  className="text-white underline hover:text-blue-200"
                >
                  {siteContent.cta.alternativeLink}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                {siteContent.contact.headline}
              </h2>
              <p className="text-lg text-muted-foreground">
                {siteContent.contact.subheadline}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <Card className="border-2 text-center">
                <CardContent className="pt-6">
                  <Mail className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Email Us</h3>
                  <a
                    href={`mailto:${siteContent.contact.email}`}
                    className="text-blue-600 hover:underline text-sm"
                  >
                    {siteContent.contact.email}
                  </a>
                </CardContent>
              </Card>
              <Card className="border-2 text-center">
                <CardContent className="pt-6">
                  <MapPin className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Location</h3>
                  <p className="text-sm text-muted-foreground">
                    {siteContent.contact.location}
                  </p>
                </CardContent>
              </Card>
              <Card className="border-2 text-center">
                <CardContent className="pt-6">
                  <Rocket className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Programs</h3>
                  <p className="text-sm text-muted-foreground">
                    Multiple Learning Paths
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-2xl">Send Us a Message</CardTitle>
                <CardDescription>
                  Fill out the form below and we&apos;ll get back to you within 24 hours
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">
                        {siteContent.contact.formLabels.name}
                      </label>
                      <Input
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        {siteContent.contact.formLabels.email}
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium">
                        {siteContent.contact.formLabels.phone}
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+65 1234 5678"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="program" className="text-sm font-medium">
                        {siteContent.contact.formLabels.program}
                      </label>
                      <select
                        id="program"
                        name="program"
                        required
                        value={formData.program}
                        onChange={handleChange}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      >
                        <option value="">Select a program</option>
                        {siteContent.contact.programOptions.map((option, index) => (
                          <option key={index} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">
                      {siteContent.contact.formLabels.message}
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your learning objectives and what you hope to achieve..."
                      rows={5}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-blue-600 hover:bg-blue-700">
                    {siteContent.contact.formLabels.submit}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">{siteContent.businessName}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {siteContent.footer.description}
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Contact</h4>
                <div className="space-y-2 text-sm text-slate-300">
                  <p className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    {siteContent.contact.email}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {siteContent.contact.location}
                  </p>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm text-slate-300">
                  {siteContent.footer.links.map((link, index) => (
                    <li key={index}>
                      <a href={link.href} className="hover:text-blue-400 transition-colors">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="border-t border-slate-700 pt-8 text-center text-sm text-slate-400">
              <p>{siteContent.footer.copyright}</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
