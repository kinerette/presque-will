import Image from 'next/image';

export default function Instagram() {
  return (
    <section
      className="py-16 bg-medium-gray"
      style={{ background: 'linear-gradient(to bottom, #1a1a1a, #111111)' }}
    >
      <div className="container mx-auto px-6">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-10 text-white px-4">
          <span className="border-b-2 border-yellow-600 pb-2 inline-block">
            SUIVEZ-NOUS SUR INSTAGRAM
          </span>
        </h2>

        <div className="max-w-md mx-auto">
          <div className="bg-gray-800 rounded-sm overflow-hidden">
            <div className="relative" style={{ paddingBottom: '100%' }}>
              <Image
                src="https://images.unsplash.com/photo-1622288432450-277d0fef5ed6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                alt="Instagram Post"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-yellow-600 flex items-center justify-center mr-3">
                  <i className="fab fa-instagram text-white"></i>
                </div>
                <span className="text-white font-medium">
                  @willcuts_barbershop
                </span>
              </div>
              <p className="text-gray-400 mb-4">
                Nouveau look pour notre client fidèle. #barberlife #willcuts
                #luxurybarber
              </p>
              <div className="flex justify-between text-gray-500">
                <span>
                  <i className="far fa-heart mr-1"></i> 243
                </span>
                <span>
                  <i className="far fa-comment mr-1"></i> 12
                </span>
                <span>
                  <i className="far fa-bookmark"></i>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}