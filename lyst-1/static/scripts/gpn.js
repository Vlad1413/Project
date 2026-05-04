const фото1 = document.getElementById('icon1');

// Створюємо підказку
const tooltip = document.createElement('div');
tooltip.textContent = 'Моя візітівка';
tooltip.style.cssText = `
  position: fixed;
  background: rgba(0,0,0,0.75);
  color: white;
  padding: 5px 10px;
  border-radius: 6px;
  font-size: 14px;
  pointer-events: none;
  display: none;
  z-index: 999;
`;
document.body.appendChild(tooltip);

// При наведенні — показуємо
фото1.addEventListener('mouseenter', () => {
  tooltip.style.display = 'block';
});

// Рухаємо підказку за мишею
фото1.addEventListener('mousemove', (e) => {
  tooltip.style.left = e.clientX + 12 + 'px';
  tooltip.style.top  = e.clientY + 12 + 'px';
});

// Ховаємо коли миша пішла
фото1.addEventListener('mouseleave', () => {
  tooltip.style.display = 'none';
});


