import { Zap, Satellite, Wind, Droplet, Wrench, MessageCircle, Lightbulb } from 'lucide-react';

const services = [
  {
    id: 1,
    title: 'Elektrik & Elektronik Arızası',
    description: 'Ev, işletme ve endüstriyel elektrik arızalarının teşhisi ve tamiri. Elektrik tesisatı, avize, aydınlatma sistemi, sigorta ve daha birçok elektrik sorununda hizmet sunuyoruz.',
    icon: Zap,
    details: [
      'Elektrik tesisatı tamiri',
      'Avize ve aydınlatma',
      'Sigorta ve pano tamiri',
      'Uzun kablo çalışması',
      'Acil elektrik arızaları',
    ],
  },
  {
    id: 2,
    title: 'Beyaz Eşya Tamiri',
    description: 'Buzdolabı, çamaşır makinesi, bulaşık makinesi ve diğer beyaz eşya tamiri. Orijinal yedek parça ile profesyonel onarım hizmeti.',
    icon: Wrench,
    details: [
      'Buzdolabı tamiri',
      'Çamaşır makinesi',
      'Bulaşık makinesi',
      'Fırın ve ocak',
      'Orijinal yedek parça',
    ],
  },
  {
    id: 3,
    title: 'Uydu Montajı ve Ayarı',
    description: 'Uydu anteni montajı, kablo çekmesi ve sinyal ayarlanması. Clear, Digitürk, D-Smart ve diğer uydu operatörleri için tam hizmet.',
    icon: Satellite,
    details: [
      'Uydu anteni montajı',
      'Sinyal ayarlanması',
      'Kablo çekmesi',
      'Multi uydu desteği',
      'Bakım ve onarım',
    ],
  },
  {
    id: 4,
    title: 'Şofben Montajı ve Arızası',
    description: 'Kombi ve şofben montajı, periyodik bakımı ve arıza tamiri. Emniyetli ve verimli su ısıtma sistemleri.',
    icon: Droplet,
    details: [
      'Şofben montajı',
      'Kombi bakımı',
      'Su sızıntı tamiri',
      'Bağlantı işleri',
      'Arıza teşhisi',
    ],
  },
  {
    id: 5,
    title: 'Klima Temizliği & Bakımı',
    description: 'Klima filtresi temizliği, bakımı ve arızalarının tamiri. Enerji tasarruflu ve sessiz çalışan klima sistemleri.',
    icon: Wind,
    details: [
      'Klima filtresi temizliği',
      'Periyodik bakım',
      'Freon ilavesi',
      'Ürün satışı',
      'Arıza tamiri',
    ],
  },
  {
    id: 6,
    title: 'Aydınlatma & Avize Montajı',
    description: 'İç ve dış mekân aydınlatma sistemleri, avize montajı, LED dönüşümü ve arıza tamiri. Enerji tasarruflu çözümler.',
    icon: Lightbulb,
    details: [
      'Avize montajı ve tamiri',
      'LED aydınlatma',
      'Dış mekân aydınlatması',
      'Sensörlü sistemler',
      'Enerji tasarrufu projeleri',
    ],
  },
];

export default function Services() {
  const whatsappMessage = (serviceName: string) => {
    return `https://wa.me/905433528280?text=Merhaba,%20${encodeURIComponent(serviceName)}%20hakkında%20bilgi%20ve%20fiyat%20almak%20istiyorum`;
  };

  return (
    <div className="min-h-screen pt-32 bg-gray-50">
      <section className="relative py-20 px-4 bg-gradient-to-r from-cyan-600 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center animate-fadeInUp">
          <h1 className="text-5xl font-bold mb-4">Hizmetlerimiz</h1>
          <p className="text-xl text-cyan-100">
            Geniş yelpazede profesyonel teknik servis hizmetleri
          </p>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group animate-fadeIn"
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <div className="h-2 bg-gradient-to-r from-cyan-500 to-blue-600"></div>

                  <div className="p-8">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon size={32} className="text-white" />
                      </div>
                      <a
                        href={whatsappMessage(service.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full font-bold transition-all duration-300 transform hover:scale-105 shadow-md text-sm"
                      >
                        <MessageCircle size={16} />
                        WhatsApp
                      </a>
                    </div>

                    <h3 className="text-2xl font-bold text-blue-900 mb-3 group-hover:text-cyan-600 transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-gray-700 leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <div className="mb-6">
                      <h4 className="text-sm font-bold text-blue-900 mb-3 uppercase tracking-wide">
                        Sunduğumuz Hizmetler
                      </h4>
                      <ul className="space-y-2">
                        {service.details.map((detail, idx) => (
                          <li key={idx} className="flex items-center gap-3 text-gray-700">
                            <span className="w-2 h-2 bg-cyan-500 rounded-full"></span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={whatsappMessage(service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-6 py-3 rounded-full font-bold transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                      <MessageCircle size={20} />
                      WhatsApp ile Soruş
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-r from-cyan-600 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="animate-fadeInUp">
              <div className="text-4xl font-bold text-cyan-300 mb-2">6</div>
              <p className="text-cyan-100 text-lg">Hizmet Kategorisi</p>
            </div>
            <div className="animate-fadeInUp" style={{ animationDelay: '100ms' }}>
              <div className="text-4xl font-bold text-cyan-300 mb-2">7/24</div>
              <p className="text-cyan-100 text-lg">Destek Hizmeti</p>
            </div>
            <div className="animate-fadeInUp" style={{ animationDelay: '200ms' }}>
              <div className="text-4xl font-bold text-cyan-300 mb-2">%100</div>
              <p className="text-cyan-100 text-lg">Profesyonel Çalışma</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-blue-900 mb-6">Hizmet Şartlarımız</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-cyan-600 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-cyan-600 rounded-full"></span>
                Hızlı Müdahale
              </h3>
              <p className="text-gray-700 mb-6">
                Acil arıza durumlarında en kısa sürede müdahale ediyoruz.
              </p>

              <h3 className="font-bold text-cyan-600 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-cyan-600 rounded-full"></span>
                Garantilı Hizmet
              </h3>
              <p className="text-gray-700">
                Tüm tamirlerimize garanti sunuyoruz.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-cyan-600 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-cyan-600 rounded-full"></span>
                Uygun Fiyat
              </h3>
              <p className="text-gray-700 mb-6">
                Kaliteden ödün vermeden uygun fiyatlarla hizmet veriyoruz.
              </p>

              <h3 className="font-bold text-cyan-600 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-cyan-600 rounded-full"></span>
                Profesyonel Ekip
              </h3>
              <p className="text-gray-700">
                Deneyimli ve sertifikalı teknisyenlerimiz her zaman hazır.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
