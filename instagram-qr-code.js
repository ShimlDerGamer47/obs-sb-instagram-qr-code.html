document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;

  const fontFamilyVar = "--font-family-var";
  const robotoBold = getComputedStyle(html)
    .getPropertyValue(fontFamilyVar)
    .trim();

  const rootBgColor = "--background-color-var";
  const cssBgColor = getComputedStyle(html)
    .getPropertyValue(rootBgColor)
    .trim();

  const body = document.body;

  function mainPropertyBodyToken() {
    const eventArray = ["copy", "dragstart", "keydown", "select"];

    (function mainBodyPropertyToken() {
      const bodyMainPropertyToken = () => {
        if (robotoBold && cssBgColor) {
          Object.assign(body.style, {
            fontFamily: robotoBold,
            background: cssBgColor || "rgba(0, 0, 0, 0)",
            width: "100vw",
            height: "100vh",
            overflow: "hidden",
            margin: "0px",
            webkitUserSelect: "none",
            userSelect: "none",
            cursor: "default",
            pointerEvents: "none",
          });
        }

        eventArray.forEach((event) => {
          if (!event) return;

          body.addEventListener(event, (e) => e.preventDefault());
        });
      };
      bodyMainPropertyToken();
    })();
  }
  mainPropertyBodyToken();

  const $ = (id) =>
    document.getElementById(id) || document.querySelector("#" + id);

  const mainDiv = $("mainContainerId");

  function mainDivToken() {
    const eventArray = ["copy", "dragstart", "keydown", "select"];

    eventArray.forEach((event) => {
      if (!event) return;

      mainDiv.addEventListener(event, (e) => e.preventDefault());
    });

    if (robotoBold) {
      Object.assign(mainDiv.style, {
        fontFamily: robotoBold,
        webkitUserSelect: "none",
        userSelect: "none",
        cursor: "default",
        pointerEvents: "none",
      });
    }
  }
  mainDivToken();

  const backgroundImgDiv = $("backgroundImgContainerId");
  const backgroundImg = $("backgroundImgId");

  function bgImgToken() {
    const elementArray = [backgroundImgDiv, backgroundImg];
    const eventArray = ["copy", "dragstart", "keydown", "select"];

    const none = "none";
    const def = "default";

    const dataStyle = {
      fontFamily: robotoBold,
      webkitUserSelect: none,
      userSelect: none,
      cursor: def,
      pointerEvents: none,
    };

    elementArray.forEach((element) => {
      if (!element) return;

      eventArray.forEach((event) => {
        if (!event) return;

        element.addEventListener(event, (e) => e.preventDefault());

        if (robotoBold) Object.assign(element.style, dataStyle);
      });
    });
  }
  bgImgToken();

  const instagramImgDiv = $("instagramImgContainerId");
  const instagramImg = $("instagramImgId");

  function instagramImgToken() {
    const elementArray = [instagramImgDiv, instagramImg];
    const eventArray = ["copy", "dragstart", "keydown", "select"];

    const none = "none";
    const def = "default";

    const dataStyle = {
      fontFamily: robotoBold,
      webkitUserSelect: none,
      userSelect: none,
      cursor: def,
      pointerEvents: none,
    };

    elementArray.forEach((element) => {
      if (!element) return;

      eventArray.forEach((event) => {
        if (!event) return;

        element.addEventListener(event, (e) => e.preventDefault());

        if (robotoBold) Object.assign(element.style, dataStyle);
      });
    });
  }
  instagramImgToken();

  const instagramMainDiv = $("instagramMainContainerId");
  const instagramQrCodeDiv = $("instagramQrCodeContainerId");
  const instagramIconDiv = $("instagramIconContainerId");

  function instagramQrCodeToken() {
    const elementArray = [
      instagramMainDiv,
      instagramQrCodeDiv,
      instagramIconDiv,
    ];
    const eventArray = ["copy", "dragstart", "keydown", "select"];

    const none = "none";
    const def = "default";

    const dataStyle = {
      fontFamily: robotoBold,
      webkitUserSelect: none,
      userSelect: none,
      cursor: def,
      pointerEvents: none,
    };

    elementArray.forEach((element) => {
      if (!element) return;

      eventArray.forEach((event) => {
        if (!event) return;

        element.addEventListener(event, (e) => e.preventDefault());
      });

      if (robotoBold) Object.assign(element.style, dataStyle);
    });

    const instagramQrCode = new QRCode(instagramQrCodeDiv, {
      text: "https://www.instagram.com/shiml_der_gamer47/",
      width: 280,
      height: 280,
      colorDark: "rgb(255, 255, 255)",
      colorLight: "rgb(0, 0, 0)",
      correctLevel: QRCode.CorrectLevel.H,
    });

    setTimeout(() => {
      instagramIconDiv.style.cssText = `
          background: linear-gradient(135deg, rgb(240, 148, 51), rgb(188, 24, 136));
          border-radius: 12px;
          box-shadow: 0 0 20px rgba(240, 148, 51, 0.8),
          0 0 40px rgba(188, 24, 136, 0.6),
          0 4px 12px rgba(0, 0, 0, 0.3);
        `;

      instagramIconDiv.innerHTML = `
          <svg width="38" height="38" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter: drop-shadow(0 0 2px rgb(240, 148, 51)) drop-shadow(0 0 2px rgb(188, 24, 136))">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" fill="rgb(255, 255, 255)"/>
          </svg>
        `;
    }, 100);
  }
  instagramQrCodeToken();

  const infoInstagramDiv = $("infoInstagramContainerId");
  const infoInstagram = $("infoInstagramId");

  function infoInstagramToken() {
    const elementArray = [infoInstagramDiv, infoInstagram];
    const eventArray = ["copy", "dragstart", "keydown", "select"];

    const none = "none";
    const def = "default";

    const dataStyle = {
      fontFamily: robotoBold,
      webkitUserSelect: none,
      userSelect: none,
      cursor: def,
      pointerEvents: none,
    };

    elementArray.forEach((element) => {
      if (!element) return;

      eventArray.forEach((event) => {
        if (!event) return;

        element.addEventListener(event, (e) => e.preventDefault());

        if (robotoBold) Object.assign(element.style, dataStyle);
      });
    });
  }
  infoInstagramToken();
});
