/* RigView site settings. Edit this file, not the page code.
   Anything left null is simply not shown, so there are no dead links. */
window.RIGVIEW_CONFIG = {
  /* Real Apple TestFlight public link, e.g. 'https://testflight.apple.com/join/XXXXXXXX'.
     While null, the beta buttons scroll to the signup section and the QR code points at
     https://buflo.co/RigView/#beta (a real, working address). When you set this, also run
     tools/make_qr.py with the same URL to regenerate the QR code in index.html. */
  testflightUrl: null,

  /* Footer links. Add a URL to show the link; leave null to hide it. */
  /* Interactive demo component (built separately). Leave src null to keep the placeholder.
     mode 'iframe': src is a page URL (relative or absolute). If same-origin, 'theme' (a CSS file) is injected and the height follows the content; otherwise it may post
       {type:'rigview-demo:height', height:<px>} to the parent to auto-size.
     mode 'script': src is a JS file that defines window.RigViewDemo.mount(element, options). */
  demo: { mode: 'iframe', src: 'demo/rigview-sim.html', theme: 'demo/rigview-demo-theme.css', title: 'RigView interactive demo', options: {} },

  footerLinks: {
    support: null,
    contact: null,
    privacy: null,
    terms: null
  }
};
