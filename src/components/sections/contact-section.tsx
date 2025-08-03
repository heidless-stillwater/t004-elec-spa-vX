import { ContactForm } from '@/components/contact-form';
import { siteConfig } from '@/lib/constants';
import { Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';

export function ContactSection() {
  return (
    <section id="contact" className="py-12 md:py-24 bg-secondary">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-semibold text-primary mb-2">
            Contact Us Here
          </div>
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Get In Touch</h2>
          <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
            Have questions or need to schedule an appointment? Fill out the form below and we&apos;ll get back to you shortly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          <div className="flex flex-col gap-8">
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
            <div className="relative w-full h-[500px] rounded-lg overflow-hidden shadow-md">
                 <Image 
                    src="https://storage.googleapis.com/heidless_case_studies/c-electrical/contact-10.png" 
                    alt="Contact Image" 
                    fill 
                    className="object-cover"
                    data-ai-hint="electrician team"
                    />
            </div>
          </div>
          <div className="flex">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
