const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const publicProjects = path.join(__dirname, '..', 'public', 'projects');

// Map: output banner filename → source file
const banners = [
  { src: 'cover-aurelia-cosmetics.png',  out: 'banner-aurelia-cosmetics.webp' },
  { src: 'cover-kophie-coffee.webp',     out: 'banner-kophie-coffee.webp' },
  { src: 'cover-elite-badminton.png',    out: 'banner-elite-badminton.webp' },
  { src: 'cover-vitalcare-clinic.webp',  out: 'banner-vitalcare-clinic.webp' },
  { src: 'cover-maison-apparel.webp',    out: 'banner-maison-apparel.webp' },
  { src: 'cover-sole-society.webp',      out: 'banner-sole-society.webp' },
];

async function cropBanners() {
  for (const { src, out } of banners) {
    const srcPath = path.join(publicProjects, src);
    const outPath = path.join(publicProjects, out);

    try {
      const meta = await sharp(srcPath).metadata();
      const { width, height } = meta;

      // Crop a 3:1 banner from the top of the image (full width, top 33%)
      const cropHeight = Math.round(width / 3);
      const actualCropHeight = Math.min(cropHeight, height);

      await sharp(srcPath)
        .extract({ left: 0, top: 0, width, height: actualCropHeight })
        .resize(1400, Math.round(1400 / 3), { fit: 'fill' })
        .webp({ quality: 90 })
        .toFile(outPath);

      console.log(`✓ ${out}  (${width}×${actualCropHeight} → 1400×${Math.round(1400/3)})`);
    } catch (err) {
      console.error(`✗ ${src}:`, err.message);
    }
  }
  console.log('\nDone!');
}

cropBanners();
