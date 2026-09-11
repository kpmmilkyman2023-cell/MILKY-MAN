import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { BrandLogo } from "@/components/brand-logo";
import { type CMSContent } from "@/lib/cms-db";
import { getCmsContentFn } from "@/lib/cms-fns";
import { Mail, Phone, MapPin, Facebook, Instagram } from "lucide-react";

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    fill="currentColor"
    viewBox="0 0 24 24"
    width="1.2em"
    height="1.2em"
    className={props.className}
  >
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 1.977 14.07 1.947 12.009 1.947c-5.437 0-9.863 4.373-9.866 9.801 0 1.708.47 3.376 1.359 4.847l-.992 3.627 3.738-.971zm11.387-5.24c-.27-.135-1.602-.79-1.85-.88-.25-.09-.43-.135-.61.135-.18.27-.7 1-.857 1.17-.157.18-.315.2-.585.065-.27-.136-1.14-.42-2.172-1.342-.803-.715-1.343-1.6-1.5-1.87-.157-.27-.017-.417.118-.552.12-.123.27-.315.405-.47.135-.158.18-.27.27-.45.09-.18.044-.338-.022-.472-.068-.135-.61-1.472-.837-2.013-.22-.53-.443-.457-.61-.466-.156-.008-.336-.01-.516-.01s-.472.067-.72.336c-.246.27-.942.922-.942 2.251 0 1.33.967 2.614 1.101 2.8 1.34 1.77 3.1 2.7 4.75 3.32.9.34 1.7.3 2.33.2.7-.1 2.15-.88 2.45-1.73.3-.85.3-1.58.2-1.73-.1-.15-.3-.24-.57-.375z" />
  </svg>
);

export function PublicFooter() {
  const { data: content } = useQuery<CMSContent>({
    queryKey: ["cmsContent"],
    queryFn: () => getCmsContentFn(),
  });

  const contact = content?.contact;

  return (
    <footer className="border-t border-border bg-card pt-16 pb-12 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-3 items-start">
          {/* Column 1: Brand & Socials */}
          <div className="space-y-5">
            <BrandLogo />
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premium dairy products delivered fresh to your store every morning. Direct from local farms.
            </p>
            {/* Social Media Links */}
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://wa.me/912288889999"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-full bg-secondary/50 flex items-center justify-center text-muted-foreground hover:bg-success hover:text-white transition-all duration-300"
                title="WhatsApp Support"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com/milkyman"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-full bg-secondary/50 flex items-center justify-center text-muted-foreground hover:bg-blue-600 hover:text-white transition-all duration-300"
                title="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com/milkyman"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-full bg-secondary/50 flex items-center justify-center text-muted-foreground hover:bg-pink-600 hover:text-white transition-all duration-300"
                title="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-4 md:pl-10">
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">Navigation</h4>
            <div className="grid grid-cols-2 gap-2 text-sm font-medium text-muted-foreground">
              <Link to="/" className="hover:text-primary transition-colors py-0.5">
                Home
              </Link>
              <Link to="/about" className="hover:text-primary transition-colors py-0.5">
                About
              </Link>
              <Link to="/products" className="hover:text-primary transition-colors py-0.5">
                Products
              </Link>
              <Link to="/plants" className="hover:text-primary transition-colors py-0.5">
                Plants
              </Link>
              <Link to="/distributors" className="hover:text-primary transition-colors py-0.5">
                Distributors
              </Link>
              <Link to="/contact" className="hover:text-primary transition-colors py-0.5">
                Contact
              </Link>
            </div>
          </div>

          {/* Column 3: Contact details dynamically loaded */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">Contact Us</h4>
            {contact ? (
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4.5 w-4.5 text-primary shrink-0 mt-0.5" />
                  <span className="leading-snug">{contact.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4.5 w-4.5 text-primary shrink-0" />
                  <span>{contact.phone}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4.5 w-4.5 text-primary shrink-0" />
                  <span>{contact.email}</span>
                </div>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">Loading contact details...</p>
            )}
          </div>
        </div>

        {/* Bottom Bar: Copyright & Stamp */}
        <div className="border-t border-border/50 pt-8 mt-12 flex flex-col sm:flex-row justify-between items-center text-xs text-muted-foreground gap-4">
          <div>
            © {new Date().getFullYear()} D+ Milky Man. All rights reserved.
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/admin/dashboard"
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-600/10 text-emerald-600 hover:bg-emerald-600/20 text-xs font-bold transition-colors"
            >
              Return to Admin Panel →
            </Link>
            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">
              Purity & Quality Guaranteed
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

