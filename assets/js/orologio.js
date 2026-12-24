// Mette l'ora di chi guarda sull'orologio della home.
(() => {
  const lancetta = (id, gradi) =>
    document.getElementById(id).setAttribute('transform', `rotate(${gradi})`);
  const segna = () => {
    const d = new Date();
    const s = d.getSeconds();
    const m = d.getMinutes() + s / 60;
    lancetta('ore', (d.getHours() % 12) * 30 + m / 2);
    lancetta('minuti', m * 6);
    lancetta('secondi', s * 6);
    setTimeout(segna, 1000 - (Date.now() % 1000));
  };
  segna();
})();
