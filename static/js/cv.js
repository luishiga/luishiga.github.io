(function () {
  var form = document.getElementById("cv-form");
  if (!form) return;
  var success = document.getElementById("cv-success");
  var status = document.getElementById("cv-status");
  var button = form.querySelector("button");
  var KEY = "cv-unlocked";

  function unlock() {
    form.hidden = true;
    success.hidden = false;
    status.textContent = "";
  }

  try { if (localStorage.getItem(KEY) === "1") unlock(); } catch (e) {}

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    button.disabled = true;
    status.textContent = "Enviando…";

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        try { localStorage.setItem(KEY, "1"); } catch (e) {}
        unlock();
      })
      .catch(function () {
        status.textContent = "Não foi possível enviar agora. Tente novamente em instantes.";
        button.disabled = false;
      });
  });
})();
