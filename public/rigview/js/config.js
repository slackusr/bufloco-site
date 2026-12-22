/* RigView site settings. Edit this file, not the page code.
   Anything left null is simply not shown, so there are no dead links. */
window.RIGVIEW_CONFIG = {
  /* Footer links. Add a URL to show the link; leave null to hide it. */
  /* Interactive demo component (built separately). Leave src null to keep the placeholder.
     mode 'iframe': src is a page URL (relative or absolute). If same-origin, 'theme' (a CSS file) is injected and the height follows the content; otherwise it may post
       {type:'rigview-demo:height', height:<px>} to the parent to auto-size.
     mode 'script': src is a JS file that defines window.RigViewDemo.mount(element, options). */
  demo: { mode: 'iframe', src: 'demo/rigview-sim.html?v=4', theme: 'demo/rigview-demo-theme.css', title: 'RigView interactive demo', instruction: 'Use the controls below to simulate your pedalboard.', options: {} },

  footerLinks: {
    support: null,
    contact: null,
    privacy: null,
    terms: null,
    releaseNotes: null
  }
};
