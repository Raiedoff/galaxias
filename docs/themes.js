'use strict'
// The same validated list is used by the main process and the local settings page.
const themes={
  night:['Тёмная','080a0f','14171e','b8c8ff','radial-gradient(ellipse at 50% 110%,#233355,transparent 65%),linear-gradient(130deg,#050608,#0e121a)'],
  black:['Чёрная','000000','0d0d0e','dddded','linear-gradient(#000,#000)'],
  galaxy:['Галактика','090d1b','101426','ff83b7','url(assets/galaxy.webp)'],
  aurora:['Сияние','05171d','0c2229','67efcc','radial-gradient(ellipse 85% 90% at 12% -25%,#affffa 0%,#1a9f90 36%,#243370 55%,transparent 70%),radial-gradient(ellipse at 90% 15%,#386f89,transparent 59%),linear-gradient(175deg,#053e51,#071321 78%)'],
  eclipse:['Затмение','130e19','23172c','f9ae8c','radial-gradient(circle at 54% 91%,#070819 0 37%,#ffd7ac 37.2%,#e97e5c 37.6%,#9d4265 39.5%,#372046 44%,#120e22 56%,#05040d 80%)'],
  lilac:['Сирень','171128','251a40','c6a6ff','radial-gradient(ellipse at 84% 12%,#c681ea,transparent 50%),radial-gradient(ellipse at 0% 90%,#6848a3,transparent 60%),linear-gradient(155deg,#171035,#3b2876 60%,#110d24)'],
  mars:['Марс','1e0c11','32151a','ff8876','radial-gradient(ellipse 95% 56% at 47% 119%,#290e1d 25%,#ae4834 70%,#ffb478 74%,#ed6443 74.6%,transparent 84%),linear-gradient(165deg,#210e1c 16%,#762031 75%,#f97756)'],
  ocean:['Океан','041325','0d233d','62c8ff','repeating-radial-gradient(ellipse 100% 85% at 90% -20%,transparent 0 9%,#64c2fa24 9.3%,transparent 9.5% 13%),linear-gradient(160deg,#035e96,#083867 36%,#001631 73%,#071326)'],
  forest:['Хвоя','081613','14251e','a0e99a','radial-gradient(ellipse at 23% -30%,#cadc82,transparent 64%),repeating-linear-gradient(112deg,#11392d 0%,#11392d66 14%,transparent 14.1% 20%),linear-gradient(120deg,#1a5848,#071e20)'],
  neon:['Неон','110a23','211435','ff7cde','radial-gradient(circle at 52% 38%,#ffcd9f 0%,#ff588e 17%,#f328a3 21%,transparent 21.2%),linear-gradient(#1d0751 4%,#662698 51%,#2d185f 57%,#140923 80%)'],
  amber:['Янтарь','1c130c','2e2014','ffca78','radial-gradient(ellipse at 19% 35%,#d57831,transparent 55%),radial-gradient(ellipse at 80% 73%,#914222,transparent 49%),linear-gradient(160deg,#412413,#170d16)'],
  sakura:['Сакура','200e1c','35172c','ff9fcd','radial-gradient(circle at 85% 19%,#ffe5ca 0 8%,transparent 8.2%),radial-gradient(ellipse at 4% 106%,#572040 0 33%,transparent 33.4%),radial-gradient(ellipse at 84% 110%,#7a3452 0 45%,transparent 45.4%),linear-gradient(130deg,#5e2851,#ed869d 90%)'],
  polar:['Полюс','071422','102437','a0e5ff','linear-gradient(138deg,transparent 55%,#5477a7 55.2%,#172c58 78%,transparent 78.2%),linear-gradient(40deg,#193657 34%,transparent 34.2%),linear-gradient(165deg,#0f3158,#5db5cf 64%,#bdd7fb)'],
  graphite:['Графит','141516','212326','c0ccd2','repeating-linear-gradient(145deg,#ffffff06 0 1px,transparent 1px 20px),linear-gradient(137deg,#272a31,#0d1014 50%,#373c42)'],
  plum:['Слива','200d2b','31173a','ef9bff','repeating-radial-gradient(ellipse at 100% 100%,transparent 0 9%,#ff8dda1e 9.1% 9.4%,transparent 9.5% 11%),radial-gradient(ellipse at 85% 95%,#ac489d,#4c175f 44%,#190c35)'],
  day:['Светлая','e0e6f3','f6f8ff','5744b6','radial-gradient(ellipse at 16% 112%,#787de2,transparent 57%),radial-gradient(ellipse at 85% -10%,#ffb9c7,transparent 58%),linear-gradient(135deg,#9ae0f3,#d2ccff 74%)']
}
if(typeof module!=='undefined')module.exports=themes
