import { Package2, Twitter, Linkedin } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t bg-muted/50">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col items-start">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Package2 className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">Digital Balance</span>
            </Link>
            <p className="text-sm text-foreground/70">
              Achieve digital well-being through awareness and control.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-2 sm:grid-cols-3">
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2">
                <li><Link href="#solution" className="text-sm text-foreground/70 hover:text-primary">Features</Link></li>
                <li><Link href="#how-it-works" className="text-sm text-foreground/70 hover:text-primary">How it works</Link></li>
                <li><Link href="#visualizations" className="text-sm text-foreground/70 hover:text-primary">Visualizations</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="text-sm text-foreground/70 hover:text-primary">About Us</Link></li>
                <li><Link href="#" className="text-sm text-foreground/70 hover:text-primary">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="text-sm text-foreground/70 hover:text-primary">Privacy Policy</Link></li>
                <li><Link href="#" className="text-sm text-foreground/70 hover:text-primary">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-foreground/70">&copy; {new Date().getFullYear()} Digital Balance. All rights reserved.</p>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <Link href="#" className="text-foreground/70 hover:text-primary"><Twitter className="h-5 w-5" /></Link>
            <Link href="#" className="text-foreground/70 hover:text-primary"><Linkedin className="h-5 w-5" /></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
