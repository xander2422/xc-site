// Runs before the page paints (see layout.js): plays the intro once per visit,
// never for people who prefer reduced motion, and never without JavaScript.
export const SPLASH_SCRIPT = `try{var d=document.documentElement;if(!sessionStorage.getItem("xc-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.splash="play";sessionStorage.setItem("xc-intro","1")}}catch(e){}`;
