// Server-safe (no "use client"), so layouts can inline it.

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-WKCZRW5K';

/**
 * Google Tag Manager, loaded on every public page right after the consent defaults.
 * Skipped on /admin so staff visits never reach analytics or ad platforms.
 */
export const GTM_JS = `(function(w,d,s,l,i){if(location.pathname.indexOf('/admin')===0)return;w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');gtag('js',new Date());`;
/** Inline script for <head>: sets Consent Mode defaults to "denied" before any tag can load. */
export const CONSENT_DEFAULTS_JS = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'denied',personalization_storage:'denied',security_storage:'granted',wait_for_update:500});gtag('set','ads_data_redaction',true);try{var m=document.cookie.match(/(?:^|; )ilyana_consent=([^;]+)/);if(m){var c=JSON.parse(decodeURIComponent(m[1]));var gpc=navigator.globalPrivacyControl===true;var g=function(v){return v?'granted':'denied'};gtag('consent','update',{analytics_storage:g(c.analytics),ad_storage:g(c.advertising&&!gpc),ad_user_data:g(c.advertising&&!gpc),ad_personalization:g(c.advertising&&!gpc),functionality_storage:g(c.functional),personalization_storage:g(c.functional)});}}catch(e){}`;
