'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Star, Users, Calendar } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_DESTINATIONS = {
  title: 'Destinations Populaires',
  subtitle: 'Découvrez nos destinations les plus prisées pour des voyages inoubliables',
  destinations: [
    {
      id: 'santorini',
      name: 'Santorin, Grèce',
      description:
        'Îles grecques aux couchers de soleil spectaculaires et architecture cycladic emblématique',
      imageUrl: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&h=600&fit=crop',
      imageAlt: 'Vue panoramique de Santorin avec ses maisons blanches et dômes bleus',
      price: 1299,
      duration: '7 jours',
      rating: 4.9,
      reviewCount: 324,
      category: 'Romantique',
      highlights: ['Couchers de soleil', 'Villages pittoresques', 'Cuisine locale'],
    },
    {
      id: 'kyoto',
      name: 'Kyoto, Japon',
      description:
        'Ancienne capitale impériale riche en temples, jardins zen et traditions millénaires',
      imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&h=600&fit=crop',
      imageAlt: 'Temple traditionnel de Kyoto entouré de cerisiers en fleurs',
      price: 1899,
      duration: '10 jours',
      rating: 4.8,
      reviewCount: 256,
      category: 'Culturel',
      highlights: ['Temples historiques', 'Jardins zen', 'Geishas'],
    },
    {
      id: 'maldives',
      name: 'Maldives',
      description:
        'Paradis tropical aux eaux cristallines et villas sur pilotis pour une évasion luxueuse',
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
      imageAlt: 'Villas sur pilotis aux Maldives avec lagon turquoise',
      price: 2499,
      duration: '5 jours',
      rating: 4.9,
      reviewCount: 189,
      category: 'Luxe',
      highlights: ['Villas sur pilotis', 'Plongée', 'Spa'],
    },
  ],
  viewAllText: 'Voir toutes les destinations',
  viewAllHref: '/destinations',
  bookNowText: 'Réserver maintenant',
} as const;

type DestinationsProps = Partial<typeof DEFAULT_DESTINATIONS>;

export default function Destinations(props: DestinationsProps) {
  const config = { ...DEFAULT_DESTINATIONS, ...props };
  const navigate = useSmartNavigation();
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const handleViewAll = () => {
    navigate(config.viewAllHref);
  };

  const handleBookDestination = (destinationId: string) => {
    navigate(`/booking/${destinationId}`);
  };

  return (
    <section id="destinations" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {config.destinations.map((destination, idx) => (
            <Card
              key={destination.id}
              className="group overflow-hidden border-border hover:shadow-xl transition-all duration-300 bg-card text-card-foreground"
              onMouseEnter={() => setHoveredCard(destination.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="relative overflow-hidden">
                <Image
                  src={destination.imageUrl}
                  alt={destination.imageAlt}
                  width={800}
                  height={600}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                  data-editable-src={`destinations[${idx}].imageUrl`}
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary text-primary-foreground">
                    <span data-editable={`destinations[${idx}].category`}>
                      {destination.category}
                    </span>
                  </Badge>
                </div>
                <div className="absolute top-4 right-4 bg-background/90 text-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  <span data-editable={`destinations[${idx}].price`}>€{destination.price}</span>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                    <span data-editable={`destinations[${idx}].name`}>{destination.name}</span>
                  </h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span data-editable={`destinations[${idx}].rating`}>{destination.rating}</span>
                    <span className="text-xs">
                      (
                      <span data-editable={`destinations[${idx}].reviewCount`}>
                        {destination.reviewCount}
                      </span>
                      )
                    </span>
                  </div>
                </div>

                <p className="text-muted-foreground mb-4 line-clamp-2">
                  <span data-editable={`destinations[${idx}].description`}>
                    {destination.description}
                  </span>
                </p>

                <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span data-editable={`destinations[${idx}].duration`}>
                      {destination.duration}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>Voyage organisé</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {destination.highlights.map((highlight, highlightIdx) => (
                    <Badge
                      key={highlightIdx}
                      variant="secondary"
                      className="text-xs bg-secondary text-secondary-foreground"
                    >
                      <span data-editable={`destinations[${idx}].highlights[${highlightIdx}]`}>
                        {highlight}
                      </span>
                    </Badge>
                  ))}
                </div>

                <Button
                  onClick={() => handleBookDestination(destination.id)}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300"
                  size="lg"
                >
                  <Users className="w-4 h-4 mr-2" />
                  <span data-editable="bookNowText">{config.bookNowText}</span>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button
            onClick={handleViewAll}
            variant="outline"
            size="lg"
            className="border-border text-foreground hover:bg-accent hover:text-accent-foreground"
            data-editable-href="viewAllHref"
            data-href={config.viewAllHref}
          >
            <span data-editable="viewAllText">{config.viewAllText}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
