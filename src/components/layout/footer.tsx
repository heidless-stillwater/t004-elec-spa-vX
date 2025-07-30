import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Mail } from 'lucide-react';
import { Logo } from '@/components/logo';
import { siteConfig, navLinks, legalLinks, socialLinks } from '@/lib/constants';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Top section with 4 columns */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: About Us */}
          <div>
             <Link href="/" className="flex items-center gap-2 mb-4" prefetch={false}>
              <Logo className="h-10 w-10 text-primary" />
              <span className="text-xl font-bold">{siteConfig.name}</span>
            </Link>
            <p className="text-sm">
              Your reliable electrical experts, committed to providing safe and high-quality solutions for homes and businesses.
            </p>
          </div>

          {/* Column 2: Contact Info & Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <address className="not-italic text-sm space-y-2 mb-6">
              <p>{siteConfig.address}</p>
              <p>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-primary transition-colors">
                  {siteConfig.email}
                </a>
              </p>
              <p>
                <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} className="hover:text-primary transition-colors">
                  {siteConfig.phone}
                </a>
              </p>
            </address>
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
                {legalLinks.map((link) => (
                    <li key={link.href}>
                        <Link href={link.href} className="hover:text-primary transition-colors" prefetch={false}>
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-primary transition-colors"
                    prefetch={false}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Stay Updated */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Stay Updated</h3>
            <p className="text-sm mb-4">
              Subscribe to our newsletter for the latest tips, news, and offers.
            </p>
            <form className="flex flex-col sm:flex-row gap-2">
                <Input type="email" placeholder="Enter your email" className="bg-background" />
                <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    <Mail />
                    <span className="sr-only sm:not-sr-only sm:ml-2">Subscribe</span>
                </Button>
            </form>
          </div>
        </div>

        {/* Bottom section: Copyright and Social Media */}
        <div className="mt-12 border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-left">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center space-x-4">
            {socialLinks.map((social) => (
                <Link key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    <social.icon className="h-5 w-5" />
                    <span className="sr-only">{social.name}</span>
                </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
