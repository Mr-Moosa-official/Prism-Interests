
import type {Metadata} from 'next';
import './globals.css';
import { NavigationBar } from '@/components/navigation-bar';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Prism Interests | Personal Discovery Engine',
  description: 'Curated recommendations for your unique interests and passions.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-accent selection:text-accent-foreground">
        <div className="min-h-screen flex flex-col bg-background text-foreground">
          <NavigationBar />
          <main className="flex-1">
            {children}
          </main>
          <footer className="border-t border-border py-12 bg-card">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-2">
                <h3 className="text-2xl font-headline font-bold text-accent mb-4">Prism Interests</h3>
                <p className="text-muted-foreground max-w-sm">
                  We empower explorers to find their next obsession through the power of curated AI discovery.
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-4">Explore</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="/recommendations" className="hover:text-accent transition-colors">Personalized Flow</a></li>
                  <li><a href="/courses" className="hover:text-accent transition-colors">Course Catalog</a></li>
                  <li><a href="/reviews" className="hover:text-accent transition-colors">Community Reviews</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4">Support</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></li>
                  <li><a href="#" className="hover:text-accent transition-colors">Contact Us</a></li>
                </ul>
              </div>
            </div>
            <div className="container mx-auto px-4 mt-12 pt-8 border-t border-border text-center text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} Prism Interests. All rights reserved.
            </div>
          </footer>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
