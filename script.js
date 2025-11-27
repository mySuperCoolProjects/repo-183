let tessellationEl = document.querySelector('.tessellation');
let colorApiEndpoint = 'https://www.thecolorapi.com/scheme?format=json';
let colorApiMode = 'quad';

let duration = 2;

let scaleValue = getComputedStyle(document.documentElement)
  .getPropertyValue('--scale')
  .trim();
let rotateValue = getComputedStyle(document.documentElement)
  .getPropertyValue('--rotate')
  .trim();

gsap.from('.tessellation', { '--scale': '5' });
gsap.from('.tessellation', { '--rotate': '60deg' });
gsap.from('.tessellation', { webkitFilter: 'blur(5px)' });

gsap.to('.tessellation', { '--scale': scaleValue, duration: duration });
gsap.to('.tessellation', { '--rotate': rotateValue, duration: duration });
gsap.to('.tessellation', { webkitFilter: 'blur(0px)', duration: duration });

async function getColorScheme() {
  const randomColor = Math.floor(Math.random() * 16777215).toString(16);
  response = await fetch(
    `${colorApiEndpoint}&mode=${colorApiMode}&count=4&hex=${randomColor}`
  );
  data = await response.json();
  let shuffledColors = data.colors.sort(() => Math.random() - 0.5);
  for (let i = 0; i < shuffledColors.length; i++) {
    let varprop = `--color${i + 1}`;
    let rgb = shuffledColors[i].hex.value;
    gsap.to('.tessellation', {
      [`--color${i + 1}`]: rgb,
      duration: 1
    });
    // tessellationEl.style.setProperty(prop, rgb);
  }
}
