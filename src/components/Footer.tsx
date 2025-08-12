import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  const footerSections = [
    {
      title: "Products",
      links: [
        { name: "New & Featured", href: "/new" },
        { name: "Men's T-Shirts", href: "/men" },
        { name: "Oversized Fit", href: "/oversized" },
        { name: "Regular Fit", href: "/regular" },
        { name: "Sale", href: "/sale" },
      ],
    },
    {
      title: "Help",
      links: [
        { name: "Size Guide", href: "/size-guide" },
        { name: "Shipping Info", href: "/shipping" },
        { name: "Returns", href: "/returns" },
        { name: "Contact Us", href: "/contact" },
        { name: "FAQ", href: "/faq" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About BearBro's", href: "/about" },
        { name: "Careers", href: "/careers" },
        { name: "Press", href: "/press" },
        { name: "Sustainability", href: "/sustainability" },
        { name: "Privacy Policy", href: "/privacy" },
      ],
    },
  ];

  return (
    <footer className="bg-muted border-t border-border">
      <div className="container-premium">
        {/* Newsletter Section */}
        <div className="py-12 border-b border-border">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-lg font-semibold mb-4">
              Stay Updated with BearBro's
            </h3>
            <p className="text-muted-foreground mb-6">
              Be the first to know about new releases and exclusive offers
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1"
              />
              <Button className="btn-primary">Subscribe</Button>
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="col-span-1">
              <Link to="/" className="flex items-center mb-4">
                <h3 className="text-xl font-bold text-primary">BearBro's Co.</h3>
              </Link>
              <p className="text-muted-foreground mb-4">
                Premium quality t-shirts with perfect fit. From 6 to 60+ products in our pipeline.
              </p>
              <div className="flex space-x-4">
                <Button variant="ghost" size="icon">
                  <Facebook className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Instagram className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Twitter className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Youtube className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Footer Sections */}
            {footerSections.map((section) => (
              <div key={section.title} className="col-span-1">
                <h4 className="font-semibold mb-4">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.href}
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="py-6 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">
              © 2024 BearBro's Co. All rights reserved.
            </p>
            <p className="text-muted-foreground text-sm mt-2 md:mt-0">
              This is just the beginning of our journey
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;