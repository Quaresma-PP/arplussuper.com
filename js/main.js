(function () {
  // Fecha de hoy (dd/mm/aaaa)
  var d = new Date();
  var hoy = ("0" + d.getDate()).slice(-2) + "/" + ("0" + (d.getMonth() + 1)).slice(-2) + "/" + d.getFullYear();
  document.querySelectorAll(".js-hoje").forEach(function (el) { el.textContent = hoy; });

  // Checkout de Shopify por kit, manteniendo los UTMs de la URL
  var CHECKOUT = {
    "1": "https://tienda.arplussuper.com/cart/68922594164957:1?locale=es",
    "2": "https://tienda.arplussuper.com/cart/68922594197725:1?locale=es",
    "3": "https://tienda.arplussuper.com/cart/68922594230493:1?locale=es"
  };
  var btn = document.getElementById("btn-comprar");
  function kitActual() {
    var r = document.querySelector('input[name="kit"]:checked');
    return r ? r.value : "2";
  }
  function urlCheckout(kit) {
    var u = new URL(CHECKOUT[kit] || CHECKOUT["2"]);
    var q = new URLSearchParams(window.location.search);
    q.forEach(function (v, k) { if (!u.searchParams.has(k)) u.searchParams.append(k, v); });
    return u.toString();
  }
  var kitImg = document.getElementById("kit-img");
  var kitAlt = { "1": "1 ArPlus 3 en 1", "2": "Kit con 2 ArPlus 3 en 1", "3": "Kit con 3 ArPlus 3 en 1" };
  ["1", "2", "3"].forEach(function (n) { var im = new Image(); im.src = "media/kit" + n + ".jpg"; });
  function actualiza() {
    var kit = kitActual();
    if (btn) btn.href = urlCheckout(kit);
    if (kitImg && kitAlt[kit]) { kitImg.src = "media/kit" + kit + ".jpg"; kitImg.alt = kitAlt[kit]; }
    document.querySelectorAll(".kit").forEach(function (k) {
      var i = k.querySelector("input");
      k.classList.toggle("is-on", !!(i && i.checked));
    });
  }
  document.querySelectorAll('input[name="kit"]').forEach(function (r) { r.addEventListener("change", actualiza); });
  if (btn) btn.addEventListener("click", function () { btn.href = urlCheckout(kitActual()); });
  actualiza();

  // Videos en loop: solo se reproducen cuando están en pantalla (ahorra datos en el celular)
  var vids = document.querySelectorAll("video.loop");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else { v.pause(); }
      });
    }, { rootMargin: "200px 0px" });
    vids.forEach(function (v) { io.observe(v); });
  }
  // Precio aproximado en moneda local (tasas del propio Shopify; si algo falla, queda solo en USD)
  var TZ = {
    "America/Mexico_City":"MXN","America/Monterrey":"MXN","America/Merida":"MXN","America/Cancun":"MXN","America/Chihuahua":"MXN","America/Ciudad_Juarez":"MXN","America/Hermosillo":"MXN","America/Mazatlan":"MXN","America/Tijuana":"MXN","America/Matamoros":"MXN","America/Bahia_Banderas":"MXN","America/Ojinaga":"MXN",
    "America/Bogota":"COP","America/Lima":"PEN","America/Santiago":"CLP","America/Punta_Arenas":"CLP",
    "America/Argentina/Buenos_Aires":"ARS","America/Buenos_Aires":"ARS","America/Argentina/Cordoba":"ARS","America/Argentina/Mendoza":"ARS","America/Argentina/Salta":"ARS","America/Argentina/Tucuman":"ARS",
    "America/Guatemala":"GTQ","America/Costa_Rica":"CRC","America/Tegucigalpa":"HNL","America/Managua":"NIO","America/Santo_Domingo":"DOP",
    "America/Asuncion":"PYG","America/Montevideo":"UYU","America/La_Paz":"BOB","America/Caracas":"VES"
  };
  var moneda = null;
  try { moneda = TZ[Intl.DateTimeFormat().resolvedOptions().timeZone] || null; } catch (e) {}
  if (moneda) {
    var sc = document.createElement("script");
    sc.src = "https://tienda.arplussuper.com/services/javascripts/currencies.js";
    sc.async = true;
    sc.onload = function () {
      try {
        var r = window.Currency && Currency.rates && Currency.rates[moneda];
        if (!r) return;
        var fmt = new Intl.NumberFormat("es-MX", { style: "currency", currency: moneda, currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 });
        document.querySelectorAll(".kit__preco, .preco__big b").forEach(function (el) {
          var usd = parseFloat((el.textContent.match(/[\d.]+/) || [])[0]);
          if (!usd) return;
          var local = Math.ceil(usd / r * 1.02);
          var tag = document.createElement("small");
          tag.className = "moneda-local";
          var txt = fmt.format(local); if (txt.indexOf(moneda) < 0) txt += " " + moneda; tag.textContent = "≈ " + txt;
          el.appendChild(tag);
        });
      } catch (e) {}
    };
    document.head.appendChild(sc);
  }
})();
