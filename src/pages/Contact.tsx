import { Phone, MapPin, Clock, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <div className="min-h-screen pt-20 bg-gray-50">
      <section className="relative py-20 px-4 bg-gradient-to-r from-cyan-600 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center animate-fadeInUp">
          <h1 className="text-5xl font-bold mb-4">İletişim</h1>
          <p className="text-xl text-cyan-100">
            Bizimle iletişime geçin, size yardımcı olalım
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mb-6">
                <Phone size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Telefon</h3>
              <a
                href="tel:05433528280"
                className="text-2xl text-cyan-600 hover:text-cyan-700 font-bold transition-colors"
              >
                0543 352 82 80
              </a>
              <p className="text-gray-600 mt-4">
                Bizi hemen arayın, size en kısa sürede dönüş yapalım
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mb-6">
                <MapPin size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Adres</h3>
              <p className="text-lg text-gray-700 font-medium mb-2">
                Merkez Varsak
              </p>
              <p className="text-lg text-gray-700 font-medium">
                Antalya
              </p>
              <p className="text-gray-600 mt-4">
                Varsak bölgesinde hizmet vermekteyiz
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl shadow-lg p-8">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mb-6">
                <Clock size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Çalışma Saatleri</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 font-medium">Pazartesi - Cumartesi</span>
                  <span className="text-cyan-600 font-bold">08:00 - 20:00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 font-medium">Pazar</span>
                  <span className="text-cyan-600 font-bold">10:00 - 18:00</span>
                </div>
              </div>
              <p className="text-gray-600 mt-6 text-sm">
                * Acil durumlar için 7/24 destek hizmeti mevcuttur
              </p>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl shadow-lg p-8">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mb-6">
                <Mail size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Hizmet Bölgesi</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Varsak ve çevre mahallelerinde profesyonel teknik servis hizmeti sunuyoruz.
              </p>
              <div className="bg-white rounded-lg p-4 mt-4">
                <p className="text-gray-700 font-medium mb-2">Hizmet Verdiğimiz Alanlar:</p>
                <ul className="space-y-2 text-gray-600">
                  <li>• Merkez Varsak</li>
                  <li>• Çevre Mahalleler</li>
                  <li>• Antalya Merkez</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-r from-cyan-600 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Bizimle İletişime Geçin</h2>
          <p className="text-xl text-cyan-100 mb-8">
            Tüm sorularınız ve teknik servis ihtiyaçlarınız için yanınızdayız
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:05433528280"
              className="inline-flex items-center justify-center gap-2 bg-white text-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-cyan-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <Phone size={24} />
              Hemen Ara
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-4">Acil Durum Desteği</h3>
            <p className="text-cyan-100 mb-6">
              Acil elektrik arızaları için 7/24 ulaşabilirsiniz
            </p>
            <a
              href="tel:05433528280"
              className="inline-block bg-white text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-cyan-100 transition-all duration-300 transform hover:scale-105"
            >
              0543 352 82 80
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
