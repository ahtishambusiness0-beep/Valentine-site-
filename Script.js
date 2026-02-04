yesBtn.addEventListener("click", () => {
  message.innerHTML = `I love you sooo much <span style="font-size: 22px;">Kashaf Zahra 🎀</span><br>Thank you for being in my life 💖`;
  message.style.opacity = 1;

  noBtn.style.display = "none";
  yesBtn.style.display = "none";
  noMessage.style.display = "none";

  // Falling rose petals
  const petalChars = ["🌹","🌸","💐"];
  const colors = ["#ff4d6d","#ff85a2","#ffc1cc"];
  const interval = setInterval(() => {
    const petal = document.createElement("div");
    petal.className = "petal";
    petal.innerHTML = petalChars[Math.floor(Math.random()*petalChars.length)];
    petal.style.left = Math.random() * window.innerWidth + "px";
    petal.style.fontSize = 15 + Math.random()*25 + "px";
    petalsContainer.appendChild(petal);

    setTimeout(() => petal.remove(), 4000);
  }, 200);

  // Colorful bokeh
  for(let i=0;i<10;i++){
    const bokeh = document.createElement("div");
    bokeh.className = "bokeh";
    bokeh.style.width = 20 + Math.random()*30 + "px";
    bokeh.style.height = 20 + Math.random()*30 + "px";
    bokeh.style.background = colors[Math.floor(Math.random()*colors.length)];
    bokeh.style.left = Math.random()*window.innerWidth + "px";
    bokeh.style.top = Math.random()*window.innerHeight + "px";
    bokehContainer.appendChild(bokeh);
  }
});