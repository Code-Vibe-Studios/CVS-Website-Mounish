export function ProductHeroVisual() {
  return (
    <div className="product-hero" aria-label="Website, mobile app, AI and data product visuals">
      <div className="product-hero__grid" />
      <div className="product-hero__halo product-hero__halo--one" />
      <div className="product-hero__halo product-hero__halo--two" />
      <div className="product-hero__orbit product-hero__orbit--one" />
      <div className="product-hero__orbit product-hero__orbit--two" />
      <div className="product-hero__spark product-hero__spark--one" />
      <div className="product-hero__spark product-hero__spark--two" />
      <div className="product-hero__spark product-hero__spark--three" />

      <article className="product-device product-device--desktop">
        <div className="device-topbar"><span className="device-logo">CVS</span><i /><i /><i /></div>
        <div className="device-nav"><span>HOME</span><span>SERVICES</span><span>WORK</span><span>ABOUT</span></div>
        <div className="desktop-copy"><p>DIGITAL SOLUTIONS</p><strong>THAT SCALE</strong><small>Websites, mobile products, AI automation, and dependable delivery.</small><button type="button">Explore services</button></div>
        <div className="desktop-spectrum"><i /><i /><i /><i /></div>
        <div className="desktop-cards"><span>Web development</span><span>UI/UX design</span><span>Cloud & DevOps</span><span>AI systems</span></div>
      </article>

      <article className="product-device product-device--phone">
        <div className="phone-notch" />
        <p>TRAVEL</p><strong>DISCOVER<br />THE WORLD</strong>
        <div className="phone-landscape"><i /><b /></div>
        <small>TOP DESTINATIONS</small>
        <div className="phone-card"><span>Swiss Alps</span><b>4.8</b></div>
      </article>

      <article className="product-device product-device--insight">
        <div className="insight-top"><span>AI INSIGHTS</span><i>⌁</i></div>
        <div className="brain">◌</div>
        <div className="chart"><i /><i /><i /><i /><i /><i /><i /></div>
        <small>Live model performance</small>
      </article>

      <article className="floating-panel floating-panel--ai"><b>AI ENGINE</b><span>Neural workflows</span><small>Active</small></article>
      <article className="floating-panel floating-panel--status"><b>99.9%</b><span>System uptime</span></article>
      <article className="floating-panel floating-panel--secure"><b>⌑</b><span>Secure delivery</span></article>
    </div>
  );
}
