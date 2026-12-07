import Script from "next/script";
import AnalyticsTracker from "./AnalyticsTracker";

export default function Analytics() {
  const measurementId = process.env.NEXT_PUBLIC_GA_ID;
  if (!measurementId) return null;

  // The "internal" check runs before gtag('config') so the very first page view of the owner or of /admin is not counted.
  const init =
    `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());` +
    `try{var q=location.search;if(/[?&]internal=1/.test(q))localStorage.setItem('anbu_internal','1');if(/[?&]internal=0/.test(q))localStorage.removeItem('anbu_internal');` +
    `if(localStorage.getItem('anbu_internal')==='1'||/\\/admin(\\/|$)/.test(location.pathname))window['ga-disable-${measurementId}']=true}catch(e){}` +
    `gtag('config','${measurementId}',{anonymize_ip:true});`;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
      <Script id="anbu-google-analytics" strategy="afterInteractive">
        {init}
      </Script>
      <AnalyticsTracker measurementId={measurementId} />
    </>
  );
}
