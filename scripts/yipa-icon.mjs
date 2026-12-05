/**
 * 生成 Yipa 作品图标：1:1 的 W 标。
 *
 * 清单 /.well-known/yipa.json 的 icon 指向 public/yipa/icon.png；它只用在库页
 * 拼贴 46×46 和库行 56×56 的方形位，发现页/详情页的横幅仍用 cover。图标与站点
 * favicon、apple-touch-icon 同源，都由 public/avatar.svg 栅格化，避免维护两套。
 */
import sharp from 'sharp';

const SIZE = 1024;

await sharp('public/avatar.svg')
  .resize(SIZE, SIZE)
  .png({ compressionLevel: 9 })
  .toFile('public/yipa/icon.png');

console.log(`public/yipa/icon.png (${SIZE}x${SIZE})`);
