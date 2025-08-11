export default function Home() {
  return (
    <div className="font-inter min-h-screen bg-gradient-to-br from-green-900 via-emerald-800 to-green-900">
      {/* Football Stadium Background */}
      <div className="fixed inset-0 -z-10">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1522778119026-d647f0596c20?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/80 via-emerald-800/60 to-green-900/80" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-md border-b border-red-500/20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-red-500">CR7</div>
            <div className="hidden md:flex space-x-8 text-white/80">
              <a href="#hero" className="hover:text-red-400 transition-colors border-b-2 border-transparent hover:border-red-400">Главная</a>
              <a href="#stats" className="hover:text-red-400 transition-colors border-b-2 border-transparent hover:border-red-400">Статистика</a>
              <a href="#trophies" className="hover:text-red-400 transition-colors border-b-2 border-transparent hover:border-red-400">Трофеи</a>
              <a href="#career" className="hover:text-red-400 transition-colors border-b-2 border-transparent hover:border-red-400">Карьера</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-20 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-slide-up">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight">
                  CRISTIANO
                  <span className="block text-4xl md:text-6xl lg:text-7xl text-yellow-400">RONALDO</span>
                </h1>
                <div className="flex items-center space-x-4">
                  <div className="text-6xl font-bold text-yellow-400">7</div>
                  <div className="text-white/80">
                    <div className="text-xl font-semibold">THE GOAT</div>
                    <div className="text-sm">Greatest of All Time</div>
                  </div>
                </div>
              </div>
              
              <p className="text-xl text-white/90 leading-relaxed">
                Португальский футболист, нападающий клуба «Аль-Насср» и капитан сборной Португалии. 
                Признан одним из лучших футболистов в истории.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <div className="bg-red-500/20 backdrop-blur-sm rounded-lg px-6 py-3 border border-red-400/40 hover:bg-red-500/30 transition-all duration-300 cursor-pointer">
                  <div className="text-2xl font-bold text-red-400">850+</div>
                  <div className="text-white/80 text-sm">Голов в карьере</div>
                </div>
                <div className="bg-red-500/20 backdrop-blur-sm rounded-lg px-6 py-3 border border-red-400/40 hover:bg-red-500/30 transition-all duration-300 cursor-pointer">
                  <div className="text-2xl font-bold text-red-400">32</div>
                  <div className="text-white/80 text-sm">Трофея</div>
                </div>
                <div className="bg-red-500/20 backdrop-blur-sm rounded-lg px-6 py-3 border border-red-400/40 hover:bg-red-500/30 transition-all duration-300 cursor-pointer">
                  <div className="text-2xl font-bold text-red-400">5x</div>
                  <div className="text-white/80 text-sm">Золотой мяч</div>
                </div>
              </div>
            </div>
            
            <div className="relative animate-slide-up-delayed">
              <div className="relative group flex justify-center">
                {/* Main image container */}
                <div className="relative">
                  <img 
                    src="@assets/Ronaldo-removebg-preview_1754898897304.png" 
                    alt="Криштиану Роналду в форме Манчестер Юнайтед" 
                    className="w-full h-auto max-w-md mx-auto drop-shadow-2xl group-hover:scale-105 transition-all duration-500 filter brightness-110"
                  />
                  
                  {/* Glowing red background effect */}
                  <div className="absolute inset-0 bg-gradient-radial from-red-500/20 via-red-600/10 to-transparent rounded-full blur-3xl opacity-70 group-hover:opacity-90 transition-opacity duration-500 -z-10" />
                  
                  {/* Manchester United themed decoration */}
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full border border-white/30">
                    MANCHESTER UNITED
                  </div>
                  
                  {/* CR7 Badge */}
                  <div className="absolute top-8 -right-6 bg-gradient-to-r from-red-500 to-red-600 text-white font-bold text-lg px-4 py-2 rounded-full border-2 border-white/30 shadow-lg animate-pulse">
                    CR7
                  </div>
                  
                  {/* Number 7 decoration */}
                  <div className="absolute bottom-8 -left-6 bg-gradient-to-r from-yellow-400 to-yellow-500 text-red-600 font-black text-3xl w-12 h-12 rounded-full flex items-center justify-center border-2 border-white/50 shadow-xl">
                    7
                  </div>
                </div>
                
                {/* Floating football elements */}
                <div className="absolute -top-8 -right-8 text-3xl animate-bounce opacity-80" style={{ animationDelay: '0.5s' }}>⚽</div>
                <div className="absolute -bottom-8 -left-8 text-2xl animate-bounce opacity-80" style={{ animationDelay: '1.5s' }}>🏆</div>
                <div className="absolute top-1/3 -left-12 text-xl animate-pulse opacity-60" style={{ animationDelay: '2s' }}>🔥</div>
                <div className="absolute bottom-1/3 -right-12 text-xl animate-pulse opacity-60" style={{ animationDelay: '2.5s' }}>⭐</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-16 px-4 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-12">
            СТАТИСТИКА КАРЬЕРЫ
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center bg-red-500/10 backdrop-blur-sm rounded-xl p-6 border border-red-400/30 hover:bg-red-500/20 hover:border-red-400/50 transition-all duration-300 cursor-pointer">
              <div className="text-4xl font-bold text-red-400 mb-2">850+</div>
              <div className="text-white/80">Голы в карьере</div>
            </div>
            <div className="text-center bg-red-500/10 backdrop-blur-sm rounded-xl p-6 border border-red-400/30 hover:bg-red-500/20 hover:border-red-400/50 transition-all duration-300 cursor-pointer">
              <div className="text-4xl font-bold text-red-400 mb-2">230+</div>
              <div className="text-white/80">Голевые передачи</div>
            </div>
            <div className="text-center bg-red-500/10 backdrop-blur-sm rounded-xl p-6 border border-red-400/30 hover:bg-red-500/20 hover:border-red-400/50 transition-all duration-300 cursor-pointer">
              <div className="text-4xl font-bold text-red-400 mb-2">1100+</div>
              <div className="text-white/80">Матчи</div>
            </div>
            <div className="text-center bg-red-500/10 backdrop-blur-sm rounded-xl p-6 border border-red-400/30 hover:bg-red-500/20 hover:border-red-400/50 transition-all duration-300 cursor-pointer">
              <div className="text-4xl font-bold text-red-400 mb-2">140+</div>
              <div className="text-white/80">Голы за сборную</div>
            </div>
          </div>
        </div>
      </section>

      {/* Trophies Section */}
      <section id="trophies" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-12">
            ТРОФЕИ И ДОСТИЖЕНИЯ
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Champions League */}
            <div className="bg-red-500/10 backdrop-blur-sm rounded-xl p-6 border border-red-400/30 hover:bg-red-500/20 hover:border-red-400/50 transition-all duration-300 cursor-pointer">
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-4xl">🏆</div>
                <div>
                  <h3 className="text-xl font-bold text-red-400">Лига чемпионов</h3>
                  <p className="text-white/80">5 раз (2008, 2014, 2016, 2017, 2018)</p>
                </div>
              </div>
            </div>
            
            {/* Ballon d'Or */}
            <div className="bg-red-500/10 backdrop-blur-sm rounded-xl p-6 border border-red-400/30 hover:bg-red-500/20 hover:border-red-400/50 transition-all duration-300 cursor-pointer">
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-4xl">⚽</div>
                <div>
                  <h3 className="text-xl font-bold text-red-400">Золотой мяч</h3>
                  <p className="text-white/80">5 раз (2008, 2013, 2014, 2016, 2017)</p>
                </div>
              </div>
            </div>
            
            {/* Premier League */}
            <div className="bg-red-500/10 backdrop-blur-sm rounded-xl p-6 border border-red-400/30 hover:bg-red-500/20 hover:border-red-400/50 transition-all duration-300 cursor-pointer">
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-4xl">🏅</div>
                <div>
                  <h3 className="text-xl font-bold text-red-400">Премьер-лига</h3>
                  <p className="text-white/80">3 раза (2007, 2008, 2009)</p>
                </div>
              </div>
            </div>
            
            {/* La Liga */}
            <div className="bg-red-500/10 backdrop-blur-sm rounded-xl p-6 border border-red-400/30 hover:bg-red-500/20 hover:border-red-400/50 transition-all duration-300 cursor-pointer">
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-4xl">👑</div>
                <div>
                  <h3 className="text-xl font-bold text-red-400">Ла Лига</h3>
                  <p className="text-white/80">2 раза (2012, 2017)</p>
                </div>
              </div>
            </div>
            
            {/* Serie A */}
            <div className="bg-red-500/10 backdrop-blur-sm rounded-xl p-6 border border-red-400/30 hover:bg-red-500/20 hover:border-red-400/50 transition-all duration-300 cursor-pointer">
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-4xl">⭐</div>
                <div>
                  <h3 className="text-xl font-bold text-red-400">Серия А</h3>
                  <p className="text-white/80">2 раза (2019, 2020)</p>
                </div>
              </div>
            </div>
            
            {/* Euro 2016 */}
            <div className="bg-red-500/10 backdrop-blur-sm rounded-xl p-6 border border-red-400/30 hover:bg-red-500/20 hover:border-red-400/50 transition-all duration-300 cursor-pointer">
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-4xl">🇵🇹</div>
                <div>
                  <h3 className="text-xl font-bold text-red-400">Евро 2016</h3>
                  <p className="text-white/80">Чемпион Европы</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Career Timeline */}
      <section id="career" className="py-16 px-4 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-12">
            КАРЬЕРА
          </h2>
          
          <div className="space-y-8">
            <div className="flex items-center space-x-6 bg-red-500/10 backdrop-blur-sm rounded-xl p-6 border border-red-400/30 hover:bg-red-500/20 hover:border-red-400/50 transition-all duration-300 cursor-pointer">
              <div className="text-2xl font-bold text-red-400 min-w-[80px]">2003-09</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white">Манчестер Юнайтед</h3>
                <p className="text-white/80">118 голов в 292 матчах • 3 Премьер-лиги • 1 Лига чемпионов</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 bg-red-500/10 backdrop-blur-sm rounded-xl p-6 border border-red-400/30 hover:bg-red-500/20 hover:border-red-400/50 transition-all duration-300 cursor-pointer">
              <div className="text-2xl font-bold text-red-400 min-w-[80px]">2009-18</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white">Реал Мадрид</h3>
                <p className="text-white/80">451 гол в 438 матчах • 2 Ла Лиги • 4 Лиги чемпионов</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 bg-red-500/10 backdrop-blur-sm rounded-xl p-6 border border-red-400/30 hover:bg-red-500/20 hover:border-red-400/50 transition-all duration-300 cursor-pointer">
              <div className="text-2xl font-bold text-red-400 min-w-[80px]">2018-21</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white">Ювентус</h3>
                <p className="text-white/80">101 гол в 134 матчах • 2 Серии А • 2 Кубка Италии</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 bg-red-500/10 backdrop-blur-sm rounded-xl p-6 border border-red-400/30 hover:bg-red-500/20 hover:border-red-400/50 transition-all duration-300 cursor-pointer">
              <div className="text-2xl font-bold text-red-400 min-w-[80px]">2021-22</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white">Манчестер Юнайтед</h3>
                <p className="text-white/80">24 гола в 38 матчах • Возвращение домой</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 bg-red-500/10 backdrop-blur-sm rounded-xl p-6 border border-red-400/30 hover:bg-red-500/20 hover:border-red-400/50 transition-all duration-300 cursor-pointer">
              <div className="text-2xl font-bold text-red-400 min-w-[80px]">2023-</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white">Аль-Насср</h3>
                <p className="text-white/80">Новая глава в Саудовской Аравии</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-red-500/20">
        <div className="max-w-7xl mx-auto text-center">
          <div className="text-6xl font-bold text-red-500 mb-4">CR7</div>
          <p className="text-white/60">Величайший из всех времен</p>
          <div className="mt-4 flex justify-center space-x-4">
            <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
            <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
          </div>
        </div>
      </footer>
    </div>
  );
}
