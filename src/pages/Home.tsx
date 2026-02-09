import { Zap, Phone, MapPin, Wrench, Clock, Satellite, Wind, Droplet, Shield, Award, Users } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div className="min-h-screen pt-20">
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 via-blue-600 to-blue-900 animate-gradientShift"></div>
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="relative z-10 text-center text-white px-4 animate-fadeInUp">
          <div className="mb-6 flex justify-center">
            <img
              src="/varsaklogo.png"
              alt="Varsak Elektrik Teknik Logo"
              className="w-28 h-28 md:w-32 md:h-32 object-contain animate-bounce drop-shadow-lg"
            />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Varsak Elektrik Teknik
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-cyan-100">
            Antalya'nın Güvenilir Teknik Servis Hizmeti
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('services')}
              className="bg-white text-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-cyan-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Hizmetlerimiz
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="bg-cyan-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-cyan-500 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              İletişime Geç
            </button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full">
            <path fill="#ffffff" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,106.7C1248,96,1344,96,1392,96L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">
            Neden Bizi Tercih Etmelisiniz?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-cyan-50 to-blue-50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wrench size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">Profesyonel Hizmet</h3>
              <p className="text-gray-700">
                Uzman kadromuz ile tüm elektrik ve elektronik işlerinizde yanınızdayız.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-cyan-50 to-blue-50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">Hızlı Çözüm</h3>
              <p className="text-gray-700">
                Arızalarınıza hızlı ve etkili çözümler sunuyoruz.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-cyan-50 to-blue-50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">7/24 Destek</h3>
              <p className="text-gray-700">
                Her zaman ulaşabileceğiniz güvenilir bir servis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hizmetlerimiz Önizleme */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-4">
            Hizmetlerimiz
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Elektrik, beyaz eşya, uydu, şofben ve klima alanında profesyonel teknik servis hizmetleri sunuyoruz.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Zap, title: 'Elektrik & Elektronik', desc: 'Tesisat, aydınlatma, sigorta ve tüm elektrik arızaları' },
              { icon: Wrench, title: 'Beyaz Eşya Tamiri', desc: 'Buzdolabı, çamaşır ve bulaşık makinesi onarımı' },
              { icon: Satellite, title: 'Uydu Montajı', desc: 'Anten montajı, sinyal ayarı, kablo çekme' },
              { icon: Droplet, title: 'Şofben & Kombi', desc: 'Montaj, bakım ve arıza tamiri' },
              { icon: Wind, title: 'Klima Bakımı', desc: 'Temizlik, bakım, freon ve arıza hizmeti' },
              { icon: Shield, title: 'Acil Servis', desc: '7/24 acil müdahale ve destek' },
            ].map(({ icon: Icon, title, desc }) => (
              <button
                key={title}
                onClick={() => onNavigate('services')}
                className="text-left p-6 rounded-xl bg-white border border-gray-100 hover:border-cyan-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
              >
                <div className="w-14 h-14 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon size={28} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-blue-900 mb-2 group-hover:text-cyan-600 transition-colors">{title}</h3>
                <p className="text-gray-600 text-sm">{desc}</p>
              </button>
            ))}
          </div>
          <div className="text-center mt-10">
            <button
              onClick={() => onNavigate('services')}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-full font-bold hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Tüm Hizmetleri Görüntüle
            </button>
          </div>
        </div>
      </section>

      {/* Bizi Tanıyın / Değerlerimiz */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">
            Neden Varsak Elektrik?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-cyan-50/50 hover:bg-cyan-50 transition-colors">
              <div className="w-16 h-16 bg-cyan-600 rounded-full flex items-center justify-center mb-4">
                <Award size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Kaliteli İşçilik</h3>
              <p className="text-gray-700">
                Yılların deneyimi ve uzman kadromuzla her işte kalite garantisi veriyoruz.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-cyan-50/50 hover:bg-cyan-50 transition-colors">
              <div className="w-16 h-16 bg-cyan-600 rounded-full flex items-center justify-center mb-4">
                <Users size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Memnun Müşteriler</h3>
              <p className="text-gray-700">
                Antalya Varsak bölgesinde binlerce müşteriye hizmet vermenin gururunu yaşıyoruz.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-cyan-50/50 hover:bg-cyan-50 transition-colors">
              <div className="w-16 h-16 bg-cyan-600 rounded-full flex items-center justify-center mb-4">
                <Shield size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Garantili Hizmet</h3>
              <p className="text-gray-700">
                Yaptığımız tüm işlerde garanti sunuyor, müşteri memnuniyetini ön planda tutuyoruz.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Rakamlarla Biz */}
      <section className="py-16 px-4 bg-gradient-to-br from-blue-900 to-cyan-800 text-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-cyan-100">
            Rakamlarla Varsak Elektrik
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-cyan-300 mb-2">6</div>
              <p className="text-cyan-100">Hizmet Kategorisi</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-cyan-300 mb-2">7/24</div>
              <p className="text-cyan-100">Acil Destek</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-cyan-300 mb-2">100%</div>
              <p className="text-cyan-100">Müşteri Odaklı</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-cyan-300 mb-2">Varsak</div>
              <p className="text-cyan-100">Antalya Merkez</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-r from-cyan-600 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <MapPin size={48} className="mx-auto mb-4 animate-bounce" />
          <h2 className="text-3xl font-bold mb-4">Merkez Varsak, Antalya</h2>
          <p className="text-xl text-cyan-100 mb-8">
            Varsak bölgesinde güvenilir teknik servis hizmeti
          </p>
          <a
            href="tel:05433528280"
            className="inline-flex items-center gap-2 bg-white text-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-cyan-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <Phone size={24} />
            0543 352 82 80
          </a>
        </div>
      </section>
    </div>
  );
}
