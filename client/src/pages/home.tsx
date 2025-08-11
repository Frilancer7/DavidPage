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
      <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-white">CR7</div>
            <div className="hidden md:flex space-x-8 text-white/80">
              <a href="#hero" className="hover:text-white transition-colors">Главная</a>
              <a href="#stats" className="hover:text-white transition-colors">Статистика</a>
              <a href="#trophies" className="hover:text-white transition-colors">Трофеи</a>
              <a href="#career" className="hover:text-white transition-colors">Карьера</a>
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
                <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/20">
                  <div className="text-2xl font-bold text-yellow-400">850+</div>
                  <div className="text-white/80 text-sm">Голов в карьере</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/20">
                  <div className="text-2xl font-bold text-yellow-400">32</div>
                  <div className="text-white/80 text-sm">Трофея</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/20">
                  <div className="text-2xl font-bold text-yellow-400">5x</div>
                  <div className="text-white/80 text-sm">Золотой мяч</div>
                </div>
              </div>
            </div>
            
            <div className="relative animate-slide-up-delayed">
              <div className="relative group">
                <img 
                  src="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=800&q=80" 
                  alt="Криштиану Роналду с мячом" 
                  className="w-full h-auto rounded-2xl shadow-2xl border-4 border-yellow-400/30 aspect-[3/4] object-cover"
                />
                <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400/20 to-green-400/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
                
                {/* Football overlay elements */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                  <div className="text-xl">⚽</div>
                </div>
                
                {/* CR7 badge */}
                <div className="absolute bottom-4 right-4 bg-yellow-400/90 backdrop-blur-sm rounded-lg px-3 py-1 shadow-lg">
                  <div className="text-black font-bold text-sm">CR7</div>
                </div>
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
            <div className="text-center bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="text-4xl font-bold text-yellow-400 mb-2">850+</div>
              <div className="text-white/80">Голы в карьере</div>
            </div>
            <div className="text-center bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="text-4xl font-bold text-yellow-400 mb-2">230+</div>
              <div className="text-white/80">Голевые передачи</div>
            </div>
            <div className="text-center bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="text-4xl font-bold text-yellow-400 mb-2">1100+</div>
              <div className="text-white/80">Матчи</div>
            </div>
            <div className="text-center bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="text-4xl font-bold text-yellow-400 mb-2">140+</div>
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
          
          {/* Ballon d'Or Highlight */}
          <div className="mb-16 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 backdrop-blur-sm rounded-2xl p-8 border border-yellow-400/30">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="text-6xl">🏆</div>
                  <div>
                    <h3 className="text-3xl font-bold text-yellow-400">Золотой мяч 2013</h3>
                    <p className="text-white/90 text-lg">Первый трофей в Реал Мадриде</p>
                  </div>
                </div>
                <p className="text-white/80 leading-relaxed">
                  В 2013 году Криштиану Роналду получил свой второй Золотой мяч, 
                  первый в составе Реал Мадрида. Этот момент стал началом золотой эры 
                  в мадридском клубе.
                </p>
                <div className="flex space-x-4 text-sm text-yellow-400">
                  <span>• 69 голов в сезоне</span>
                  <span>• Рекорд Реал Мадрида</span>
                  <span>• Лучший игрок года</span>
                </div>
              </div>
              
              <div className="relative">
                <div className="relative group">
                  <img 
                    src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Криштиану Роналду с Золотым мячом в Реал Мадриде" 
                    className="w-full h-auto rounded-xl shadow-2xl border-2 border-yellow-400/50"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-yellow-500/20 to-transparent rounded-xl" />
                  <div className="absolute -inset-2 bg-gradient-to-r from-yellow-400/30 to-white/20 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
                </div>
                
                {/* Trophy overlay icon */}
                <div className="absolute top-4 right-4 bg-yellow-400/90 rounded-full p-3 shadow-lg">
                  <div className="text-2xl">🏆</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Champions League */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-4xl">🏆</div>
                <div>
                  <h3 className="text-xl font-bold text-yellow-400">Лига чемпионов</h3>
                  <p className="text-white/80">5 раз (2008, 2014, 2016, 2017, 2018)</p>
                </div>
              </div>
            </div>
            
            {/* Ballon d'Or */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-4xl">⚽</div>
                <div>
                  <h3 className="text-xl font-bold text-yellow-400">Золотой мяч</h3>
                  <p className="text-white/80">5 раз (2008, 2013, 2014, 2016, 2017)</p>
                </div>
              </div>
            </div>
            
            {/* Premier League */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-4xl">🏅</div>
                <div>
                  <h3 className="text-xl font-bold text-yellow-400">Премьер-лига</h3>
                  <p className="text-white/80">3 раза (2007, 2008, 2009)</p>
                </div>
              </div>
            </div>
            
            {/* La Liga */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-4xl">👑</div>
                <div>
                  <h3 className="text-xl font-bold text-yellow-400">Ла Лига</h3>
                  <p className="text-white/80">2 раза (2012, 2017)</p>
                </div>
              </div>
            </div>
            
            {/* Serie A */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-4xl">⭐</div>
                <div>
                  <h3 className="text-xl font-bold text-yellow-400">Серия А</h3>
                  <p className="text-white/80">2 раза (2019, 2020)</p>
                </div>
              </div>
            </div>
            
            {/* Euro 2016 */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-4xl">🇵🇹</div>
                <div>
                  <h3 className="text-xl font-bold text-yellow-400">Евро 2016</h3>
                  <p className="text-white/80">Чемпион Европы</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Action Photo Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000&q=80" 
                alt="Криштиану Роналду в действии с мячом" 
                className="w-full h-auto rounded-2xl shadow-2xl border-3 border-yellow-400/40 aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl" />
              <div className="absolute bottom-6 left-6 text-white">
                <div className="text-2xl font-bold">В ДЕЙСТВИИ</div>
                <div className="text-yellow-400">Мастерство владения мячом</div>
              </div>
            </div>
            
            <div className="space-y-6">
              <h3 className="text-3xl md:text-4xl font-bold text-white">
                НЕВЕРОЯТНАЯ ТЕХНИКА
              </h3>
              <p className="text-white/90 text-lg leading-relaxed">
                Криштиану Роналду известен своей исключительной техникой владения мячом, 
                скоростью и точностью ударов. Его способность контролировать игру и 
                создавать голевые моменты делает его одним из величайших футболистов всех времен.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                  <div className="text-2xl font-bold text-yellow-400 mb-1">5.56</div>
                  <div className="text-white/80 text-sm">Ударов за матч</div>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                  <div className="text-2xl font-bold text-yellow-400 mb-1">2.9</div>
                  <div className="text-white/80 text-sm">Дриблинга за матч</div>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                  <div className="text-2xl font-bold text-yellow-400 mb-1">89%</div>
                  <div className="text-white/80 text-sm">Точность передач</div>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                  <div className="text-2xl font-bold text-yellow-400 mb-1">1.2</div>
                  <div className="text-white/80 text-sm">Голов за матч</div>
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
            <div className="flex items-center space-x-6 bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="text-2xl font-bold text-yellow-400 min-w-[80px]">2003-09</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white">Манчестер Юнайтед</h3>
                <p className="text-white/80">118 голов в 292 матчах • 3 Премьер-лиги • 1 Лига чемпионов</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="text-2xl font-bold text-yellow-400 min-w-[80px]">2009-18</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white">Реал Мадрид</h3>
                <p className="text-white/80">451 гол в 438 матчах • 2 Ла Лиги • 4 Лиги чемпионов</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="text-2xl font-bold text-yellow-400 min-w-[80px]">2018-21</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white">Ювентус</h3>
                <p className="text-white/80">101 гол в 134 матчах • 2 Серии А • 2 Кубка Италии</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="text-2xl font-bold text-yellow-400 min-w-[80px]">2021-22</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white">Манчестер Юнайтед</h3>
                <p className="text-white/80">24 гола в 38 матчах • Возвращение домой</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="text-2xl font-bold text-yellow-400 min-w-[80px]">2023-</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white">Аль-Насср</h3>
                <p className="text-white/80">Новая глава в Саудовской Аравии</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <div className="text-6xl font-bold text-yellow-400 mb-4">CR7</div>
          <p className="text-white/60">Величайший из всех времен</p>
        </div>
      </footer>
    </div>
  );
}
