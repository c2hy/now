/**
 * 生成 Yipa 详情页头图：不带文字的 Monet 画作。
 *
 * 清单 background 指向 public/yipa/background.jpg；发现卡的 cover 仍是带标题的
 * OG 图。头图会铺在详情页顶部（约 1.2:1），底部再压一张资料卡，所以主体要留在
 * 画面中上部。
 */
import sharp from 'sharp';

const SRC = 'public/art/bassin-argenteuil-1874/monet-1874-2880.avif';

const info = await sharp(SRC)
  .resize({ width: 1600 })
  .jpeg({ quality: 84, mozjpeg: true, chromaSubsampling: '4:4:4' })
  .toFile('public/yipa/background.jpg');

console.log(
  `public/yipa/background.jpg (${info.width}x${info.height}, ${(info.size / 1024).toFixed(1)} KB)`,
);
