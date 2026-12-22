import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { Head } from '@inertiajs/react';
import { useEffect } from 'react';

export default function HotelLayout({ title = 'Rivora Hotel & Resort', children }) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      document.querySelectorAll('[data-bgimage]').forEach((element) => {
        const value = element.getAttribute('data-bgimage');
        if (!value) return;

        const match = value.match(/^url\(['"]?(.*?)['"]?\)(?:\s+(.*))?$/);
        if (match) {
          element.style.backgroundImage = `url(${match[1].replace(/^['"]|['"]$/g, '')})`;
          element.style.backgroundPosition = match[2] || 'center';
          element.style.backgroundSize = 'cover';
          element.style.backgroundRepeat = 'no-repeat';
        }
      });

      if (window.jQuery) {
        window.jQuery('.jarallax').jarallax?.();
      }

      window.dispatchEvent(new Event('resize'));
      window.dispatchEvent(new Event('scroll'));
    }, 50);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const roomSlugs = {
      'standard room': 'standard-room',
      'superior room': 'superior-room',
      'executive room': 'executive-room',
      'premium suite': 'premium-suite',
      'family suite': 'family-suite',
      'luxury suite': 'luxury-suite',
    };

    document.querySelectorAll('a').forEach((link) => {
      const href = link.getAttribute('href');
      if (href !== '/room/standard-room' && href !== '#') return;

      const heading = link.querySelector('h3')?.textContent || link.closest('div')?.querySelector('h3')?.textContent || '';
      const normalized = heading.trim().toLowerCase().replace(/\s+/g, ' ');
      if (roomSlugs[normalized]) {
        link.setAttribute('href', `/room/${roomSlugs[normalized]}`);
      }
    });
  }, []);

  return (
    <>
      <Head title={title} />
      <Header />
      <main>
        <a href="#" id="back-to-top"></a>
        <div id="de-loader"></div>
        {children}
      </main>
      <Footer />
    </>
  );
}
