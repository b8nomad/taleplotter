export default function page() {
    return (
      <>
        <div className="flex flex-col items-center justify-center">
          <div className="flex justify-center text-center flex-col w-full sm:w-[80%] lg:w-[70%] min-h-[50vh] sm:min-h-[60vh] rounded-lg border border-primary/10 bg-accent p-6 sm:p-8 lg:p-12 relative overflow-hidden">
            <div className="absolute inset-0 opacity-5">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
                </pattern>
                <rect width="100" height="100" fill="url(#grid)" />
              </svg>
            </div>
  
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: 'url("/images/city-background.jpg")',
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            />
  
            <div className="relative z-10">
              <div className="flex flex-col gap-6 sm:gap-8 bg-card shadow-lg rounded-xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 max-w-3xl mx-auto">
                <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Soon™</h1>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
  