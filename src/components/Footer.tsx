import { MapPin, Phone, Clock, Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-blue-900 to-cyan-700 text-white">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="animate-fadeIn">
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/varsaklogo.png"
                alt="Varsak Elektrik Teknik"
                className="w-10 h-10 object-contain"
              />
              <h3 className="text-2xl font-bold">Varsak Elektrik</h3>
            </div>
            <p className="text-cyan-100">
              Güvenilir ve profesyonel teknik servis hizmetleri
            </p>
          </div>

          <div className="animate-fadeIn">
            <h4 className="text-xl font-bold mb-4 text-cyan-300">Hızlı Linkler</h4>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-cyan-100 hover:text-white transition-colors">
                  Ana Sayfa
                </a>
              </li>
              <li>
                <a href="/about" className="text-cyan-100 hover:text-white transition-colors">
                  Hakkımızda
                </a>
              </li>
              <li>
                <a href="/services" className="text-cyan-100 hover:text-white transition-colors">
                  Hizmetler
                </a>
              </li>
              <li>
                <a href="/contact" className="text-cyan-100 hover:text-white transition-colors">
                  İletişim
                </a>
              </li>
            </ul>
          </div>

          <div className="animate-fadeIn">
            <h4 className="text-xl font-bold mb-4 text-cyan-300">İletişim</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Phone size={20} className="text-cyan-300 flex-shrink-0 mt-1" />
                <a
                  href="tel:05433528280"
                  className="text-cyan-100 hover:text-white transition-colors"
                >
                  0543 352 82 80
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-cyan-300 flex-shrink-0 mt-1" />
                <span className="text-cyan-100">Merkez Varsak, Antalya</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={20} className="text-cyan-300 flex-shrink-0 mt-1" />
                <span className="text-cyan-100">Her gün 08:00 - 20:00</span>
              </div>
            </div>
          </div>

          <div className="animate-fadeIn">
            <h4 className="text-xl font-bold mb-4 text-cyan-300">Hizmetler</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-cyan-100 hover:text-white cursor-default">
                • Elektrik-Elektronik
              </li>
              <li className="text-cyan-100 hover:text-white cursor-default">
                • Beyaz Eşya Tamiri
              </li>
              <li className="text-cyan-100 hover:text-white cursor-default">
                • Uydu Montajı
              </li>
              <li className="text-cyan-100 hover:text-white cursor-default">
                • Şofben Hizmetleri
              </li>
              <li className="text-cyan-100 hover:text-white cursor-default">
                • Klima Bakımı
              </li>
              <li className="text-cyan-100 hover:text-white cursor-default">
                • Aydınlatma & Avize
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cyan-500/30 pt-8 mb-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-bold mb-4 text-cyan-300">İş Saatleri</h4>
              <div className="space-y-2 text-cyan-100">
                <div className="flex justify-between">
                  <span>Pazartesi - Cumartesi:</span>
                  <span className="font-bold">08:00 - 20:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Pazar:</span>
                  <span className="font-bold">10:00 - 18:00</span>
                </div>
                <p className="text-xs text-cyan-200 pt-2">
                  * Acil durumlar için 7/24 hizmet mevcuttur
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4 text-cyan-300">Bize Ulaşın</h4>
              <a
                href="https://wa.me/905433528280?text=Merhaba%20Varsak%20Elektrik%20Teknik"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-bold transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.255.949c-1.238.505-2.437 1.265-3.355 2.181-1.335 1.335-2.061 3.159-2.061 5.233 0 1.967.505 3.881 1.461 5.577l-1.548 5.618 5.853-1.533c1.592.869 3.422 1.328 5.25 1.328 1.954 0 3.879-.505 5.541-1.461 1.315-.73 2.51-1.823 3.437-3.12 1.335-1.844 2.06-4.153 2.06-6.503 0-5.050-4.109-9.159-9.159-9.159zm7.294-3.542C17.657.145 14.477 0 11.5 0 5.159 0 0 5.16 0 11.5c0 2.031.52 4.011 1.501 5.76L.645 23.355l6.437-1.688C9.576 23.41 11.515 24 13.5 24c6.341 0 11.5-5.159 11.5-11.5 0-3.078-.79-5.98-2.206-8.496z" />
                </svg>
                WhatsApp ile İletişim
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-cyan-500/30 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2">
            <p className="text-cyan-100 text-sm mb-4 md:mb-0 text-center md:text-left">
              Copyright © {currentYear} Varsak Elektrik Teknik. Tüm hakları saklıdır.
            </p>
            <p className="text-cyan-200/90 text-sm">
              <a
                href="https://vavisoftware.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors underline underline-offset-2"
              >
                vavisoftware.com
              </a>
              {' '}tarafından yapılmıştır.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-cyan-300 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={24} />
              </a>
              <a
                href="#"
                className="text-cyan-300 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://wa.me/905433528280"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-300 hover:text-white transition-colors"
                aria-label="WhatsApp"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.255.949c-1.238.505-2.437 1.265-3.355 2.181-1.335 1.335-2.061 3.159-2.061 5.233 0 1.967.505 3.881 1.461 5.577l-1.548 5.618 5.853-1.533c1.592.869 3.422 1.328 5.25 1.328 1.954 0 3.879-.505 5.541-1.461 1.315-.73 2.51-1.823 3.437-3.12 1.335-1.844 2.06-4.153 2.06-6.503 0-5.05-4.109-9.159-9.159-9.159zm7.294-3.542C17.657.145 14.477 0 11.5 0 5.159 0 0 5.16 0 11.5c0 2.031.52 4.011 1.501 5.76L.645 23.355l6.437-1.688C9.576 23.41 11.515 24 13.5 24c6.341 0 11.5-5.159 11.5-11.5 0-3.078-.79-5.98-2.206-8.496z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
