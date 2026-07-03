export function ConceptBFontOverrides() {
  return <style>{`
@import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=Sora:wght@400;500;600;700&display=swap');
/* The wordmark is a custom lockup; Chakra Petch provides the closest live type companion. */
.cvs-logo{gap:13px}.cvs-logo__mark{width:58px;height:39px;filter:drop-shadow(0 0 13px rgba(91,101,255,.42))}.cvs-logo__wordmark{gap:.46em;font-family:'Chakra Petch',sans-serif;font-size:.82rem;font-weight:700;letter-spacing:.115em;line-height:1;white-space:nowrap}.cvs-logo__word{display:inline-block;transform:skewX(-7deg)}.cvs-logo__word--code,.cvs-logo__word--studios{color:#f4f7ff}.cvs-logo__word--vibe{background:linear-gradient(90deg,#3ad9ff,#a04cff);background-clip:text;color:transparent}.site-header nav{font-family:Sora,Inter,sans-serif;font-size:.78rem;font-weight:500;letter-spacing:0}.site-header .button{font-family:Sora,Inter,sans-serif}
.hero .hero-title{font-family:'Chakra Petch',sans-serif!important;font-weight:600!important;text-transform:none!important;letter-spacing:-.047em!important;line-height:1.06!important}.hero .hero-title span{font-kerning:normal}.hero .hero-title em{font-weight:700}.hero .lead{font-family:Sora,Inter,sans-serif}.eyebrow{font-family:Sora,Inter,sans-serif;letter-spacing:.11em}.desktop-copy,.desktop-copy p,.desktop-copy strong,.device-nav,.device-logo,.insight-top,.floating-panel b{font-family:'Chakra Petch',sans-serif!important}.product-device{border-color:rgba(104,139,255,.62)}
@media(max-width:620px){.cvs-logo__mark{width:42px;height:31px}.cvs-logo__wordmark{font-size:.61rem;letter-spacing:.09em}.hero .hero-title{letter-spacing:-.04em!important}}
`}</style>;
}
