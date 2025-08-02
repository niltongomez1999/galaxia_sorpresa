window.onload = () => {
  const planeta = document.getElementById('mainPlanet');
  const msg1 = document.getElementById('msg1');
  const msg2 = document.getElementById('msg2');
  const msg3 = document.getElementById('msg3');
  const totoro = document.getElementById('totoroContainer');

  // 1. Planeta se mueve al centro
  setTimeout(() => {
    planeta.style.top = '40%';
    planeta.style.left = '45%';
  }, 1000);

  // 2. Planeta empieza a girar
  setTimeout(() => {
    planeta.style.animation = "girar 4s linear infinite";
  }, 4000);

  // 3. Primer mensaje (desde el planeta)
  setTimeout(() => {
    msg1.classList.remove('oculto');
    msg1.classList.add('mostrar');
  }, 4000);

  // 4. Oculta msg1 y muestra msg2 (Totoro habla)
  setTimeout(() => {
    msg1.classList.remove('mostrar');
    msg1.classList.add('oculto');

    msg2.classList.remove('oculto');
    msg2.classList.add('mostrar');
  }, 7000);

  // 5. Oculta msg2 y Totoro crece al frente
  setTimeout(() => {
    msg2.classList.remove('mostrar');
    msg2.classList.add('oculto');

    totoro.style.animation = "totoroZoomFrontal 2.5s ease forwards";
  }, 9500);

  // 6. Totoro dice "Estás muy hermosa"
  setTimeout(() => {
    msg3.classList.remove('oculto');
    msg3.classList.add('mostrar');
  }, 12000);
};
