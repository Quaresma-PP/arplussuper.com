(function () {
  // Fecha de hoy (dd/mm/aaaa)
  var d = new Date();
  var hoy = ("0" + d.getDate()).slice(-2) + "/" + ("0" + (d.getMonth() + 1)).slice(-2) + "/" + d.getFullYear();
  document.querySelectorAll(".js-hoje").forEach(function (el) { el.textContent = hoy; });

  // Checkout de Shopify por kit, manteniendo los UTMs de la URL
  var CHECKOUT = {
    "1": "https://shops.arplussuper.com/cart/45202335465550:1",
    "2": "https://shops.arplussuper.com/cart/45625069502542:1",
    "3": "https://shops.arplussuper.com/cart/45625069731918:1"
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
})();
