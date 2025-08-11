export default function Home() {
  return (
    <div className="font-inter min-h-screen">
      {/* Background Elements */}
      <div className="fixed inset-0 -z-10 opacity-[0.02]">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, #3182CE 0%, transparent 50%), radial-gradient(circle at 75% 75%, #2D3748 0%, transparent 50%)`
          }}
        />
      </div>

      {/* Main Container */}
      <main className="min-h-screen flex items-center justify-center px-4 py-8">
        <div className="max-w-4xl mx-auto w-full">
          
          {/* Hero Section */}
          <section className="text-center space-y-8 animate-fade-in">
            
            {/* Name Display */}
            <div className="space-y-4 animate-slide-up">
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-light tracking-tight text-site-primary mb-4 dark:text-white">
                Давид
              </h1>
              <div className="w-24 h-1 bg-site-accent mx-auto rounded-full" />
            </div>
            
            {/* Image Container */}
            <div className="relative max-w-2xl mx-auto mt-12 animate-slide-up-delayed">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800" 
                alt="Давид - Professional Portrait" 
                className="w-full h-auto rounded-2xl shadow-2xl hover:shadow-3xl transition-shadow duration-300 aspect-square object-cover"
              />
              
              {/* Subtle overlay gradient for depth */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
            </div>
            
            {/* Subtle Details */}
            <div className="mt-16 space-y-6 animate-slide-up-delayed-more">
              {/* Decorative elements */}
              <div className="flex justify-center items-center space-x-4">
                <div className="w-2 h-2 bg-site-accent rounded-full" />
                <div className="w-3 h-3 bg-site-secondary rounded-full opacity-60" />
                <div className="w-2 h-2 bg-site-accent rounded-full" />
              </div>
              
              {/* Optional tagline area */}
              <p className="text-site-secondary dark:text-gray-300 text-lg md:text-xl font-light max-w-md mx-auto leading-relaxed">
                Personal & Professional
              </p>
            </div>
            
          </section>
          
        </div>
      </main>
    </div>
  );
}
