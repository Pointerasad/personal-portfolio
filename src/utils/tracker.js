export const trackVisit = async () => {
  try {
    await fetch('https://api.asadinfo.com/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          page: window.location.pathname,
          fullUrl: window.location.href,
          referrer: document.referrer || "Direct Visit",
          language: navigator.language,
          platform: navigator.platform,
          screen: `${window.screen.width}x${window.screen.height}`,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
        })
    });
  } catch (error) {
    console.log('Tracking failed')
  }
}
