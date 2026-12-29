// Tu nuevo enlace oficial de afiliado / producto
const TARGET_URL = "https://meli.la/1sgftxK";

// 1. Botón para abrir en la web oficial
document.getElementById("btn-web").addEventListener("click", function () {
  window.open(TARGET_URL, "_blank", "noopener,noreferrer");
});

// 2. Botón para abrir en la App de Android (Intent con respaldo web)
document.getElementById("btn-android").addEventListener("click", function () {
  const isAndroid = /Android/i.test(navigator.userAgent);

  if (isAndroid) {
    // Intenta abrir usando el intent de Android para Mercado Libre
    const intentUrl =
      "intent://meli.la/1sgftxK#Intent;scheme=https;package=com.mercadolibre;S.browser_fallback_url=" +
      encodeURIComponent(TARGET_URL) +
      ";end";
    window.location.href = intentUrl;
  } else {
    // Si no está en Android, abre la web oficial
    window.open(TARGET_URL, "_blank", "noopener,noreferrer");
  }
});

// 3. Botón para abrir en la App de iPhone (iOS)
document.getElementById("btn-ios").addEventListener("click", function () {
  const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);

  if (isIOS) {
    // Intenta abrir el esquema nativo de la app y hace fallback al link web si no abre
    const now = Date.now();
    window.location.href = TARGET_URL;

    setTimeout(function () {
      if (Date.now() - now < 1500) {
        window.location.href = TARGET_URL;
      }
    }, 1000);
  } else {
    // Si no está en iPhone, abre la web oficial
    window.open(TARGET_URL, "_blank", "noopener,noreferrer");
  }
});