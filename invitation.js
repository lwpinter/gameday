const $ = (s) => document.querySelector(s);
$("#url").value = CONFIG.invitationURL || (location.protocol==="https:" ? new URL("./",location.href).href : "");
function save(side, id) {
  const link = document.createElement("a");
  link.download = side + ".png";
  link.href = $(id).toDataURL();
  link.click();
}
$("#front").onclick = () => save("front", "#a");
$("#back").onclick = () => save("back", "#b");
$("#url").oninput = () => {
  $("#tools").hidden = true;
  for (let c of document.querySelectorAll("canvas")) c.style.display = "none";
};
$("#url").oninput();
$("#make").onclick = async () => {
  try {
    const url = new URL($("#url").value);
    if (
      url.protocol !== "https:" ||
      url.hash ||
      url.username ||
      url.password ||
      ["localhost", "127.0.0.1"].includes(url.hostname)
    )
      throw Error();
    const qr = qrcode(0, "M");
    qr.addData(url.href);
    qr.make();
    let img = new Image();
    img.src = "assets/images/postcard.svg";
    await img.decode();
    await Promise.all(["96px Pen", "84px Poster", "50px Round"].map((f) => document.fonts.load(f)));
    for (let c of document.querySelectorAll("canvas")) {
      let x = c.getContext("2d"),
        front = c.id === "a";
      c.style.display = "block";
      x.fillStyle = "#fff5e4";
      x.fillRect(0, 0, 1200, 1800);
      x.drawImage(img, 0, 0, 600, 194, 0, 0, 1200, 388);
      x.fillStyle = "#342e54";
      x.textAlign = "center";
      x.font = "50px Round";
      x.fillText("H O N O L U L U   ✦   O ʻ A H U", 600, 491);
      x.font = "96px Pen";
      if (front) {
        x.fillText("I made something for us.", 600, 650, 1060);
        let n = qr.getModuleCount(),
          step = Math.floor(760 / (n + 8)),
          offset = Math.floor(600 - (n * step) / 2);
        x.fillStyle = "white";
        x.fillRect(210, 729, 780, 780);
        x.fillStyle = "#342e54";
        for (let r = 0; r < n; r++)
          for (let col = 0; col < n; col++)
            if (qr.isDark(r, col))
              x.fillRect(offset + col * step, 520 + offset + r * step, step, step);
        x.font = "52px Round";
        x.fillText("Scan when you’re ready for an adventure.", 600, 1640, 1060);
      } else {
        x.fillText("Today’s itinerary is officially", 600, 925, 1080);
        x.fillText("out of my hands.", 600, 1050);
        x.font = "108px Poster";
        x.fillText("Good luck.", 600, 1360);
      }
      x.lineWidth = 8;
      x.strokeStyle = "#342e54";
      x.strokeRect(32, 32, 1136, 1736);
    }
    $("#tools").hidden = false;
    $("#status").textContent = "Scan to verify the address before printing.";
  } catch {
    $("#status").textContent = "Use the published HTTPS address without a # fragment.";
  }
};
if ($("#url").value) $("#make").click();
