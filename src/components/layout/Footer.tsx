'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Plane, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  brandName: 'Voyages Élégants',
  brandDescription:
    'Découvrez le monde avec style et sophistication. Votre prochaine aventure commence ici.',
  companyLinks: [
    { label: 'À propos', href: '/about' },
    { label: 'Nos services', href: '/services' },
  ],
  legalLinks: [
    { label: 'Conditions générales', href: '/terms' },
    { label: 'Politique de confidentialité', href: '/privacy' },
  ],
  socialLinks: [
    { platform: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
    { platform: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
    { platform: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
  ],
  contactInfo: {
    email: 'contact@voyages-elegants.fr',
    phone: '+33 1 23 45 67 89',
    address: '123 Avenue des Champs-Élysées, Paris',
  },
  newsletterTitle: 'Restez informé',
  newsletterDescription: 'Recevez nos meilleures offres et destinations exclusives',
  newsletterPlaceholder: 'Votre adresse email',
  newsletterButtonText: "S'abonner",
  copyrightText: '© 2024 Voyages Élégants. Tous droits réservés.',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      navigate(href);
    }
  };

  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'facebook':
        return <Facebook className="h-5 w-5" />;
      case 'instagram':
        return <Instagram className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      default:
        return <Mail className="h-5 w-5" />;
    }
  };

  return (
    <footer id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-2">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Plane className="h-8 w-8 text-primary" />
              <h3 className="text-2xl font-bold">
                <span data-editable="brandName">{config.brandName}</span>
              </h3>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              <span data-editable="brandDescription">{config.brandDescription}</span>
            </p>

            {/* Newsletter */}
            <div className="space-y-3">
              <h4 className="font-semibold">
                <span data-editable="newsletterTitle">{config.newsletterTitle}</span>
              </h4>
              <p className="text-sm text-muted-foreground">
                <span data-editable="newsletterDescription">{config.newsletterDescription}</span>
              </p>
              <div className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  placeholder={config.newsletterPlaceholder}
                  className="flex-1 px-3 py-2 bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  data-editable="newsletterPlaceholder"
                />
                <Button
                  size="sm"
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <span data-editable="newsletterButtonText">{config.newsletterButtonText}</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold mb-4">Entreprise</h4>
            <ul className="space-y-3">
              {config.companyLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                    data-editable-href={`companyLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Legal */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span data-editable="contactInfo.email">{config.contactInfo.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span data-editable="contactInfo.phone">{config.contactInfo.phone}</span>
              </div>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span data-editable="contactInfo.address">{config.contactInfo.address}</span>
              </div>
            </div>

            <h5 className="font-medium mb-3 text-sm">Légal</h5>
            <ul className="space-y-2">
              {config.legalLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                    data-editable-href={`legalLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            <span data-editable="copyrightText">{config.copyrightText}</span>
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {config.socialLinks.map((social, idx) => (
              <button
                key={idx}
                onClick={() => handleLinkClick(social.href)}
                className="text-muted-foreground hover:text-foreground transition-colors p-2 hover:bg-accent rounded-md"
                aria-label={social.platform}
                data-editable-href={`socialLinks[${idx}].href`}
                data-href={social.href}
              >
                {getSocialIcon(social.icon)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
