import { ContactForm } from '@/components/contact-form';
import { siteConfig } from '@/lib/constants';
import { Mail, MapPin, Phone } from 'lucide-react';

export function ContactSection() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const mapSrc = `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${encodeURIComponent(siteConfig.address)}`;
  
  return (
    <section id="contact" className="py-12 md:py-24 bg-secondary">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-semibold text-primary mb-2">
            Contact Us
          </div>
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Get In Touch</h2>
          <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
            Have questions or need to schedule an appointment? Fill out the form below and we&apos;ll get back to you shortly.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Column 1: Contact Info & Map */}
            <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-headline font-bold mb-4">Contact Information</h3>
                  <div className="space-y-4 text-lg">
                      <div className="flex items-center gap-4">
                      <Phone className="h-6 w-6 text-primary" />
                      <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} className="hover:text-primary transition-colors">
                          {siteConfig.phone}
                      </a>
                      </div>
                      <div className="flex items-center gap-4">
                      <Mail className="h-6 w-6 text-primary" />
                      <a href={`mailto:${siteConfig.email}`} className="hover:text-primary transition-colors">
                          {siteConfig.email}
                      </a>
                      </div>
                      <div className="flex items-start gap-4">
                      <MapPin className="h-6 w-6 text-primary mt-1" />
                      <span>{siteConfig.address}</span>
                      </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-headline font-bold mb-4">Our Location</h3>
                  <div className="aspect-video w-full">
                      <iframe
                          src={mapSrc}
                          width="100%"
                          height="100%"
                          style={{ border: 0 }}
                          allowFullScreen={false}
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          className='rounded-lg shadow-md'
                      ></iframe>
                  </div>
                </div>
            </div>
            {/* Column 2: Contact Form */}
            <div className="h-full">
                <ContactForm />
            </div>
        </div>
      </div>
    </section>
  );
}
