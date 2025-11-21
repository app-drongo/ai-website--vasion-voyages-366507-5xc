'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, MapPin, Star, Users } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  title: 'Découvrez le Monde avec Nous',
  subtitle: 'Votre Prochaine Aventure Commence Ici',
  description:
    'Explorez des destinations extraordinaires avec notre expertise de plus de 15 ans dans le voyage sur mesure. Des plages paradisiaques aux montagnes majestueuses, créons ensemble vos souvenirs inoubliables.',
  ctaText: 'Explorer les Destinations',
  ctaHref: '/destinations',
  secondaryCtaText: 'Planifier mon Voyage',
  secondaryCtaHref: '/contact',
  heroImageUrl:
    'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=2835&auto=format&fit=crop',
  heroImageAlt: 'Magnifique paysage de voyage avec montagnes et lac',
  stats: [
    { icon: 'Users', value: '10,000+', label: 'Voyageurs Satisfaits' },
    { icon: 'MapPin', value: '150+', label: 'Destinations' },
    { icon: 'Star', value: '4.9/5', label: 'Note Moyenne' },
  ],
  featuredDestinations: [
    {
      name: 'Santorini, Grèce',
      imageUrl:
        'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=2069&auto=format&fit=crop',
      imageAlt: 'Vue panoramique de Santorini avec ses maisons blanches',
      price: 'À partir de 1,299€',
    },
    {
      name: 'Kyoto, Japon',
      imageUrl:
        'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2070&auto=format&fit=crop',
      imageAlt: 'Temple traditionnel japonais à Kyoto',
      price: 'À partir de 1,899€',
    },
    {
      name: 'Maldives',
      imageUrl:
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop',
      imageAlt: 'Bungalows sur pilotis aux Maldives',
      price: 'À partir de 2,499€',
    },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return <Users className="h-6 w-6" />;
      case 'MapPin':
        return <MapPin className="h-6 w-6" />;
      case 'Star':
        return <Star className="h-6 w-6" />;
      default:
        return <MapPin className="h-6 w-6" />;
    }
  };

  return (
    <section id="hero" className="relative bg-background text-foreground overflow-hidden">
      {/* Hero Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src={config.heroImageUrl}
          alt={config.heroImageAlt}
          data-editable-src="heroImageUrl"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-background/60" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div
          className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 text-foreground">
            <span data-editable="title">{config.title}</span>
          </h1>

          {/* Subtitle */}
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium mb-8 text-muted-foreground">
            <span data-editable="subtitle">{config.subtitle}</span>
          </h2>

          {/* Description */}
          <p className="text-lg sm:text-xl mb-12 max-w-3xl mx-auto text-foreground/80 leading-relaxed">
            <span data-editable="description">{config.description}</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              size="lg"
              onClick={handlePrimaryClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-300 hover:scale-105"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={handleSecondaryClick}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
              className="border-border bg-background/80 text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-300 hover:scale-105"
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16">
            {config.stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="flex justify-center mb-3 text-primary">{getIcon(stat.icon)}</div>
                <div className="text-3xl sm:text-4xl font-bold mb-2 text-foreground">
                  <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                </div>
                <div className="text-muted-foreground font-medium">
                  <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Destinations */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold text-center mb-12 text-foreground">
            Destinations Populaires
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {config.featuredDestinations.map((destination, idx) => (
              <Card
                key={idx}
                className="bg-card text-card-foreground border-border overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className="relative h-48">
                  <Image
                    src={destination.imageUrl}
                    alt={destination.imageAlt}
                    data-editable-src={`featuredDestinations[${idx}].imageUrl`}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h4 className="text-xl font-semibold mb-2">
                    <span data-editable={`featuredDestinations[${idx}].name`}>
                      {destination.name}
                    </span>
                  </h4>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                    <span data-editable={`featuredDestinations[${idx}].price`}>
                      {destination.price}
                    </span>
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
