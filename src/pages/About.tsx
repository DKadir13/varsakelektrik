import { Award, Users, Target, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen pt-32 bg-gray-50">
      <section className="relative py-20 px-4 bg-gradient-to-r from-cyan-600 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center animate-fadeInUp">
          <h1 className="text-5xl font-bold mb-4">Hakkımızda</h1>
          <p className="text-xl text-cyan-100">
            Varsak Elektrik Teknik - Güvenilir ve Profesyonel Hizmet
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12 animate-fadeIn">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">Biz Kimiz?</h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Varsak Elektrik Teknik olarak, Antalya Merkez Varsak bölgesinde
              elektrik, elektronik ve beyaz eşya teknik servis hizmetleri sunmaktayız.
              Müşteri memnuniyetini ön planda tutarak, kaliteli ve güvenilir hizmet
              anlayışıyla çalışıyoruz.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Uzman kadromuz ve modern ekipmanlarımızla, elektriksel arızalardan
              beyaz eşya tamirlerine, klima bakımından uydu sistemlerine kadar
              geniş bir yelpazede profesyonel hizmet sağlıyoruz.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mb-6">
                <Target size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Misyonumuz</h3>
              <p className="text-gray-700 leading-relaxed">
                Müşterilerimize en yüksek kalitede teknik servis hizmeti sunarak,
                günlük yaşamlarını kolaylaştırmak ve güvenli bir ortam sağlamak.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mb-6">
                <Award size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Vizyonumuz</h3>
              <p className="text-gray-700 leading-relaxed">
                Antalya'nın en güvenilir ve tercih edilen teknik servis firması
                olmak, sürekli gelişim ve yenilikçi çözümlerle sektöre öncülük etmek.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mb-6">
                <Users size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Ekibimiz</h3>
              <p className="text-gray-700 leading-relaxed">
                Alanında uzman, deneyimli ve sertifikalı teknisyenlerimizle
                her türlü teknik sorununuza profesyonel çözümler sunuyoruz.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mb-6">
                <Heart size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Değerlerimiz</h3>
              <p className="text-gray-700 leading-relaxed">
                Dürüstlük, güvenilirlik, müşteri odaklılık ve kaliteli hizmet
                anlayışı temel değerlerimizdir.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-r from-cyan-600 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Neden Varsak Elektrik Teknik?</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-cyan-300 mb-2">100+</div>
              <p className="text-cyan-100">Mutlu Müşteri</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-cyan-300 mb-2">7/24</div>
              <p className="text-cyan-100">Destek Hizmeti</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-cyan-300 mb-2">%100</div>
              <p className="text-cyan-100">Müşteri Memnuniyeti</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
