// 第二章的網頁和第一章是同一份 index.html，只差在 body 上寫的章節，所以建置時自動產生
import fs from 'node:fs';
const page = fs.readFileSync('public/index.html', 'utf8'), out = page.replace('data-chapter="forest"', 'data-chapter="village"').replace(/<title>.*?<\/title>/, '<title>魔法世界與機械堡壘：村莊試玩</title>').replace(/<meta name="claude:search" content="[^"]*">/, '<meta name="claude:search" content="Second chapter trial of a top-down 3D browser stealth game for keyboard and mouse or phone touch controls. The player sneaks a wheeled spider truck into a dark wizard village at night, hides from patrolling guards and their view cones, cracks a locked blueprint chest that gets louder the longer it takes, then flees with it to a hidden base while bells ring and a grand wizard hunts, to fit a new jumping-legs upgrade. Lantern-lit houses, tiled roofs, mist.">');
if (out === page) throw new Error('index.html 裡找不到 data-chapter');
fs.writeFileSync('public/village.html', out);
