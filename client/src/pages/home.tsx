export default function Home() {
  return (
    <div className="font-inter min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Modern Background Elements */}
      <div className="fixed inset-0 -z-10">
        {/* Gradient mesh background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-purple-50/30 dark:from-blue-950/30 dark:via-transparent dark:to-purple-950/20" />
        
        {/* Floating geometric shapes */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-200/20 dark:bg-blue-800/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-200/20 dark:bg-purple-800/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Main Container */}
      <main className="min-h-screen flex items-center justify-center px-4 py-8 relative">
        <div className="max-w-4xl mx-auto w-full">
          
          {/* Hero Section */}
          <section className="text-center space-y-8 animate-fade-in">
            
            {/* Name Display */}
            <div className="space-y-6 animate-slide-up">
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-extralight tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 dark:from-white dark:via-blue-300 dark:to-white mb-4">
                Давид
              </h1>
              <div className="flex justify-center">
                <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent rounded-full" />
              </div>
            </div>
            
            {/* Image Container */}
            <div className="relative max-w-md mx-auto mt-12 animate-slide-up-delayed">
              <div className="relative group">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" 
                  alt="Давид - Professional Portrait" 
                  className="w-full h-auto rounded-3xl shadow-xl group-hover:shadow-2xl transition-all duration-500 aspect-square object-cover border-4 border-white/10 dark:border-gray-800/30"
                />
                
                {/* Modern gradient overlay */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/5 via-transparent to-purple-600/5 pointer-events-none" />
                
                {/* Subtle glow effect */}
                <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-blue-400/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10" />
              </div>
            </div>
            
            {/* Modern Details */}
            <div className="mt-16 space-y-8 animate-slide-up-delayed-more">
              {/* Modern decorative elements */}
              <div className="flex justify-center items-center space-x-3">
                <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full animate-pulse" />
                <div className="w-1 h-8 bg-gradient-to-b from-blue-400 to-purple-500 rounded-full opacity-40" />
                <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
              </div>
              
              {/* Modern tagline */}
              <div className="space-y-2">
                <p className="text-gray-600 dark:text-gray-300 text-lg md:text-xl font-light tracking-wide">
                  Creative • Professional • Modern
                </p>
                <div className="w-16 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto" />
              </div>
            </div>
            
          </section>
          
        </div>
      </main>
    </div>
  );
}
