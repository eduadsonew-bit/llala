'use client'

import { useState, useCallback, useRef, useEffect } from 'react'

// Decoded at runtime only
function getPageUrl(): string {
  return atob('aHR0cHM6Ly9uMTg2dDM2eHgtLnNwYWNlLXouYWkv')
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  const handleLoad = useCallback(() => {
    setIsLoading(false)
  }, [])

  useEffect(() => {
    if (iframeRef.current) {
      iframeRef.current.src = getPageUrl()
    }
  }, [])

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      {isLoading && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/90 transition-opacity duration-500">
          <div className="w-10 h-10 border-2 border-white/20 border-t-white rounded-full animate-spin" />
        </div>
      )}

      <iframe
        ref={iframeRef}
        className="absolute inset-0 w-full h-full border-0"
        onLoad={handleLoad}
        allow="fullscreen; autoplay; clipboard-write; encrypted-media"
        sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-modals allow-downloads"
      />
    </div>
  )
}
