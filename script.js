const imgUrl = './assets/ripple.webp';
const feImage = document.querySelector('feImage');

toBase64(imgUrl).then(data => {
  feImage.setAttribute('href', data);

  const tl = gsap.timeline({
    repeat: -1,
    repeatDelay: 1
  });

  tl.from(
    '#displacement-map',
    {
      duration: 1.5,
      attr: { scale: 100 }
    },
    0
  ).to(
    'feImage',
    {
      duration: 1.5,
      attr: {
        x: -125,
        y: -125,
        width: '150%',
        height: '150%'
      }
    },
    0
  );
});

function toBase64(url) {
  return new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = function () {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      canvas.width = this.width;
      canvas.height = this.height;
      ctx.drawImage(this, 0, 0);

      resolve(canvas.toDataURL('image/png'));
    };

    img.src = url;
  });
}
