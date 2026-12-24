(function () {
  if (!window.__openingEffectData || !window.__openingEffectData.shadowRoot) {
    console.warn("Hieu Ung Effect: No shadow root available");
    return;
  }

  const shadowRoot = window.__openingEffectData.shadowRoot;
  const templateData = window.__openingEffectData.templateData || {};
  const host = shadowRoot.host;

  const style = document.createElement("style");
  style.textContent = `
    *, *::before, *::after {
      box-sizing: border-box;
    }

    h1, h3, p {
      margin: 0;
    }

    @font-face {
      font-family: "UZOLVNpZhdGllLmZg";
      src: url("https://w.ladicdn.com/691804d3a89f3900120ca482/svn-signatie-20260916113147-3ni9l.otf");
    }

    :host {
      background: #fff url("https://w.ladicdn.com/s750x1250/691804d3a89f3900120ca482/_0026_clear-white-plaster-texture-pattern-copy-11-20251020184301-fkysx-20260531144422-dm9aa.png") center / cover no-repeat !important;
      font-family: "Open Sans", sans-serif;
      cursor: default;
    }

    :host(.away) {
      opacity: 0 !important;
      pointer-events: none !important;
    }

    .ladi-frame {
      position: relative;
      width: 420px;
      height: 936px;
      flex: 0 0 auto;
      overflow: hidden;
      background: #fff;
    }

    .ladi-stage {
      position: absolute;
      inset: 0 auto auto 0;
      width: 420px;
      height: 936px;
      transform-origin: top left;
    }

    .ladi-section,
    .ladi-container,
    .ladi-group,
    .ladi-element,
    .ladi-image,
    .ladi-image-background {
      position: absolute;
    }

    .ladi-section {
      inset: 0 auto auto 0;
      width: 420px;
      height: 935.6px;
      margin: 0 auto;
    }

    .ladi-container {
      inset: 0 auto auto 0;
      width: 100%;
      height: 100%;
      margin: 0 auto;
    }

    .ladi-element {
      margin: 0;
      padding: 0;
    }

    .ladi-group,
    .ladi-image {
      width: 100%;
      height: 100%;
    }

    .ladi-image {
      overflow: hidden;
    }

    .ladi-image-background {
      inset: 0 auto auto 0;
      width: 100%;
      height: 100%;
      background-repeat: no-repeat;
      background-position: center;
      background-size: cover;
      pointer-events: none;
    }

    .ladi-headline {
      display: inline-block;
      width: 100%;
      word-break: break-word;
    }

    .texture {
      width: 420px;
      height: 936.4px;
      top: -0.8px;
      left: 0;
    }

    .texture > .ladi-image > .ladi-image-background {
      background-image: url("https://w.ladicdn.com/s750x1250/691804d3a89f3900120ca482/_0026_clear-white-plaster-texture-pattern-copy-11-20251020184301-fkysx-20260531144422-dm9aa.png");
    }

    .back-flap {
      width: 420px;
      height: 1025.91px;
      top: -90.31px;
      left: -604px;
    }

    .back-flap > .ladi-image > .ladi-image-background {
      width: 426.124px;
      height: 940.91px;
      top: 86px;
      left: -3px;
      background-image: url("https://w.ladicdn.com/s750x1250/691804d3a89f3900120ca482/duoi-20260624033927-6b6ox.png");
    }

    .opening-half {
      transition: transform 2s ease-in-out;
      cursor: pointer;
      touch-action: manipulation;
      will-change: transform;
    }

    .opening-half:focus-visible {
      outline: 2px solid rgb(230 193 108 / 75%);
      outline-offset: -4px;
    }

    .envelope-bottom {
      width: 420px;
      height: 631.68px;
      top: 300.6px;
      left: 0;
    }

    .envelope-bottom.run {
      transform: translateY(100%);
    }

    .bottom-paper {
      width: 420px;
      height: 631.68px;
      top: 0;
      left: 0;
    }

    .bottom-paper > .ladi-image > .ladi-image-background {
      background-image: url("https://w.ladicdn.com/s750x950/691804d3a89f3900120ca482/duoi-20260924043850-5l1qx.png");
    }

    .invitation-copy {
      width: 379px;
      height: 106.5px;
      top: 276.9px;
      left: 20.97px;
    }

    .invite-line {
      width: 378px;
      top: 0;
      left: 0;
    }

    .invite-line .ladi-headline {
      color: rgb(195 163 115);
      font-size: 13px;
      line-height: 1.6;
      text-align: center;
      text-transform: uppercase;
    }

    .couple-name {
      width: 379px;
      top: 45.5px;
      left: 0;
    }

    .couple-name .ladi-headline {
      color: rgb(230 193 108);
      font-family: "UZOLVNpZhdGllLmZg", "Open Sans", sans-serif;
      font-size: 28px;
      line-height: 1.2;
      text-align: center;
    }

    .envelope-top {
      width: 419.94px;
      height: 629.926px;
      top: -82px;
      left: 0;
    }

    .envelope-top.run {
      transform: translateY(-100%);
    }

    .top-paper {
      width: 419.94px;
      height: 598.005px;
      top: 0;
      left: 0;
    }

    .top-paper > .ladi-image > .ladi-image-background {
      background-image: url("https://w.ladicdn.com/s750x900/691804d3a89f3900120ca482/mo-20260715020357-e3sv7.png");
    }

    .top-ribbon {
      width: 277.18px;
      height: 175.879px;
      top: 454.047px;
      left: 133px;
    }

    .top-ribbon > .ladi-image > .ladi-image-background {
      background-image: url("https://w.ladicdn.com/s600x500/691804d3a89f3900120ca482/la-20260624033938-lspqo.png");
    }

    .flower {
      width: 129.897px;
      height: 127.852px;
      top: 502.074px;
      left: 153px;
    }

    .flower > .ladi-image > .ladi-image-background {
      background-image: url("https://w.ladicdn.com/s450x450/691804d3a89f3900120ca482/dau2-20260624032858-rfjna.png");
    }

    .flower > .ladi-image {
      animation: phongbicachdieu-pulse 1s 0s infinite;
    }

    .monogram {
      width: 63.934px;
      height: 58.5484px;
      top: 564.924px;
      left: 218.963px;
    }

    .monogram > .ladi-image {
      filter: brightness(0%) invert(100%);
      animation: phongbicachdieu-pulse 1s 0s 1 both;
    }

    .monogram > .ladi-image > .ladi-image-background {
      background-image: url("https://w.ladicdn.com/s400x400/691804d3a89f3900120ca482/thiet-ke-chua-co-ten-20260619040321-d9gxg.png");
    }

    .invite-line.ladi-animation > .ladi-headline {
      animation: phongbicachdieu-fade-in-down 1s 1s 1 both;
    }

    .couple-name.ladi-animation > .ladi-headline {
      animation: phongbicachdieu-fade-in-left 1s 1s 1 both;
    }

    @keyframes phongbicachdieu-fade-in-down {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes phongbicachdieu-fade-in-left {
      from {
        opacity: 0;
        transform: translateX(-20px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @keyframes phongbicachdieu-pulse {
      0%, 100% {
        opacity: 1;
        transform: scale(1);
      }
      50% {
        transform: scale(1.1);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .opening-half {
        transition-duration: 0.01ms;
      }

      .invite-line.ladi-animation > .ladi-headline,
      .couple-name.ladi-animation > .ladi-headline,
      .flower > .ladi-image,
      .monogram > .ladi-image {
        animation: none;
      }
    }
  `;
  shadowRoot.appendChild(style);

  if (!document.querySelector('link[data-phongbicachdieu-fonts="true"]')) {
    const fontLink = document.createElement("link");
    fontLink.rel = "stylesheet";
    fontLink.href = "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&family=Open+Sans:wght@400;700&display=swap";
    fontLink.setAttribute("data-phongbicachdieu-fonts", "true");
    document.head.appendChild(fontLink);
  }

  const frame = document.createElement("div");
  frame.className = "ladi-frame";
  frame.innerHTML = `
    <div class="ladi-stage">
      <div class="ladi-section">
        <div class="ladi-container">
          <div class="ladi-element texture">
            <div class="ladi-image"><div class="ladi-image-background"></div></div>
          </div>
          <div class="ladi-element back-flap">
            <div class="ladi-image"><div class="ladi-image-background"></div></div>
          </div>
          <div class="ladi-element opening-half envelope-bottom" role="button" tabindex="0" aria-label="Mở thiệp">
            <div class="ladi-group">
              <div class="ladi-element bottom-paper">
                <div class="ladi-image"><div class="ladi-image-background"></div></div>
              </div>
              <div class="ladi-element invitation-copy">
                <div class="ladi-group">
                  <div class="ladi-element invite-line ladi-animation">
                    <h3 class="ladi-headline">trân trọng kính mời</h3>
                  </div>
                  <div class="ladi-element couple-name ladi-animation">
                    <h1 class="ladi-headline"></h1>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="ladi-element opening-half envelope-top" role="button" tabindex="0" aria-label="Mở thiệp">
            <div class="ladi-group">
              <div class="ladi-element top-paper">
                <div class="ladi-image"><div class="ladi-image-background"></div></div>
              </div>
              <div class="ladi-element top-ribbon">
                <div class="ladi-image"><div class="ladi-image-background"></div></div>
              </div>
              <div class="ladi-element flower">
                <div class="ladi-image"><div class="ladi-image-background"></div></div>
              </div>
              <div class="ladi-element monogram">
                <div class="ladi-image"><div class="ladi-image-background"></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const coupleName = frame.querySelector(".couple-name .ladi-headline");
  if (coupleName) {
    coupleName.textContent = templateData.coupleNames || "Lễ Thành Hôn";
  }
  shadowRoot.appendChild(frame);

  const stage = frame.querySelector(".ladi-stage");
  const topHalf = frame.querySelector(".envelope-top");
  const bottomHalf = frame.querySelector(".envelope-bottom");
  const designWidth = 420;
  const designHeight = 936;
  let opened = false;

  const fitEffect = () => {
    const viewportWidth = window.innerWidth || host.clientWidth || designWidth;
    const viewportHeight = window.innerHeight || host.clientHeight || designHeight;
    const scale = Math.min(viewportWidth / designWidth, viewportHeight / designHeight, 1);

    frame.style.width = `${Math.round(designWidth * scale)}px`;
    frame.style.height = `${Math.round(designHeight * scale)}px`;
    stage.style.transform = `scale(${scale})`;
  };

  const openEnvelope = () => {
    if (opened) return;
    opened = true;
    topHalf.classList.add("run");
    bottomHalf.classList.add("run");
    setTimeout(() => host.classList.add("away"), 1800);
  };

  [topHalf, bottomHalf].forEach((element) => {
    element.addEventListener("click", openEnvelope);
    element.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      openEnvelope();
    });
  });

  window.addEventListener("resize", fitEffect);
  fitEffect();
})();
