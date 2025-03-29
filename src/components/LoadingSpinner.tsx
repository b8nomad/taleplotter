const LoadingSpinner = ({ fullScreen = true, size = 'md', color = '', message = '' }) => {
    // Size mapping
    const sizeClasses = {
      sm: 'w-8 h-8',
      md: 'w-12 h-12',
      lg: 'w-16 h-16',
    }
  
    // Color mapping
    const colorClasses = {
      primary: 'border-primary',
      blue: 'border-blue-500',
      white: 'border-white',
      accent: 'border-accent',
    }
  
    const spinnerSize = sizeClasses[size] || sizeClasses.md
    const spinnerColor = colorClasses[color] || colorClasses.primary
  
    if (fullScreen) {
      return (
        <div className='fixed inset-0 flex flex-col items-center justify-center bg-primary/10 z-50'>
          <div className={`relative ${spinnerSize}`}>
            <div
              className={`absolute top-0 left-0 w-full h-full border-4 ${spinnerColor} rounded-full opacity-25 animate-ping`}
            ></div>
            <div
              className={`absolute top-0 left-0 w-full h-full border-4 border-t-transparent ${spinnerColor} rounded-full animate-spin`}
            ></div>
          </div>
          {message && <p className='mt-4 text-white'>{message}</p>}
        </div>
      )
    }
  
    return (
      <div className='flex flex-col items-center justify-center'>
        <div className={`relative ${spinnerSize}`}>
          <div
            className={`absolute top-0 left-0 w-full h-full border-4 ${spinnerColor} rounded-full opacity-25 animate-ping`}
          ></div>
          <div
            className={`absolute top-0 left-0 w-full h-full border-4 border-t-transparent ${spinnerColor} rounded-full animate-spin`}
          ></div>
        </div>
        {message && <p className='mt-2'>{message}</p>}
      </div>
    )
  }
  
  export default LoadingSpinner
  