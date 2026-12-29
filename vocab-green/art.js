const GLYPHS={
home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
book:'M12 6C9 4 5 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-3-1-7-1-10 1Zm0 0v14',
layers:'m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5',
cards:'M5 17 2 6l14-3 .5 2M8 8h13v12H8zM12 12h5m-5 4h3',
quiz:'M8 5H4v16h16V5h-4M8 3h8v4H8Zm0 11 3 3 5-6',
note:'M6 3h14v18H6zM3 7h5M3 12h5M3 17h5m5-10h4m-4 5h4',
chart:'M4 20v-7m6 7V4m6 16V9m5 11H2',
bookmark:'M6 3h12v18l-6-4-6 4Z',star:'m12 2 3 6.4 7 .9-5.1 5 .9 7-5.8-3.4-5.8 3.4.9-7L2 9.3l7-.9Z',
sound:'M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8m3-11q7 7 0 14',
check:'m4 12 5 5 11-11',close:'M5 5l14 14M5 19 19 5',search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
settings:'M3 6h8m5 0h5M3 12h2m5 0h11M3 18h11m5 0h2M16 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm-6 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm9 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
write:'m15 5 4 4M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1Zm-1 5h17',
target:'M20.6 9A9 9 0 1 1 15 3.4M17 12a5 5 0 1 1-5-5m0 5 5-5V4l4-3v4h3l-4 3-3-1',
spark:'M9 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9Zm9-3q.5 4 4 5-3.5.5-4 5-.5-4.5-4-5 3.5-1 4-5Z',
info:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-4v.2m0 3.8v4',
menu:'M3 5h18M3 12h18M3 19h18', calendar:'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4m-8 7h1m3 0h1m3 0h1m-9 3h1m3 0h1',
clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 6v6l4 2',
print:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6Zm11-2h1',
leaf:'M4 19C-1 8 11 3 21 3c0 10-5 20-17 16ZM3 22l12-13',
reverse:'M4 4h10a6 6 0 0 1 6 6v9M8 20h3M3 9v7a4 4 0 0 0 5 4m2-12 4 4-4 4',
play:'M7 4l13 8-13 8Z',down:'m6 9 6 6 6-6',headphones:'M3 14v-2a9 9 0 1 1 18 0v2M3 13h4v7H5q-2 0-2-2Zm18 0h-4v7h2q2 0 2-2Z',
grid:'M3 3h7v7H3Zm11 0h7v7h-7ZM3 14h7v7H3Zm11 0h7v7h-7Z'};
function icon(k,size=20,fill=false){return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+GLYPHS[k]+'"/></svg>'}
function unitArt(n){
 const disc=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const fruit=(x,y,r,c)=>disc(x,y,r,c)+disc(x-3,y-3,2.3,'#ffffff73');
 const a=[
 '<path d="M48 27Q50 11 62 8" fill="none" stroke="#67572f" stroke-width="4"/><path fill="#459455" d="M48 20Q32 2 12 13q7 19 32 15M50 24Q65 5 82 16Q76 34 50 30"/>'+[[28,38],[46,37],[64,39],[36,54],[56,55],[46,70]].map(([x,y],i)=>fruit(x,y,11,['#8061af','#694792','#9a79bf'][i%3])).join(''),
 '<path fill="#e7a053" d="M3 70 18 46l17 4 14-13 9-1 29 34"/><path fill="#516779" d="M4 82 43 50h8l34 32"/><path d="M47 56v8m-1 5v10" stroke="#fff1bc" stroke-width="3"/><g transform="rotate(-8 48 30)"><path fill="#fff9ea" stroke="#385770" stroke-width="4" d="M28 16q10 3 20-3 10 6 20 3l3 19q0 12-23 18Q25 47 25 35Z"/><text x="48" y="41" font-size="24" font-weight="900" text-anchor="middle" fill="#385770">66</text></g>',
 '<path fill="#327957" d="M49 65Q43 20 82 15Q85 49 49 65M46 59Q7 57 8 25Q44 26 46 59"/><path fill="#7fb64c" d="M49 65Q45 35 82 15M46 59Q7 57 8 25"/><path fill="none" stroke="#256b46" stroke-width="4" d="M47 75q-2-28 21-42M47 66Q40 48 26 41"/><path fill="#b47747" d="M20 80q29-26 56 0Z"/>',
 '<path d="M37 37Q11 24 17 6M58 37Q85 24 79 6M28 30 28 9M67 30V9M20 22 9 14M75 22l11-8" fill="none" stroke="#704b37" stroke-width="4"/><path fill="#b26c36" d="M30 46Q10 50 7 29Q23 26 30 38Q43 25 64 38Q73 26 89 29Q84 51 65 46Q62 81 47 80Q34 81 30 46"/><path fill="#fff1d0" d="m33 50 14 9 15-9Q61 80 47 80Q34 77 33 50"/>'+disc(36,49,3,'#432e29')+disc(58,49,3,'#432e29')+'<ellipse cx="47" cy="67" rx="7" ry="5" fill="#432e29"/>',
 '<g transform="rotate(-28 46 43)"><rect x="4" y="39" width="86" height="7" rx="3" fill="#879bad"/><path fill="#345f9c" d="M8 20h24v46H8zm55 0h24v46H63z"/><path stroke="#99b5d9" d="M8 31h24M8 43h24M8 54h24m31-23h24M63 43h24M63 54h24M20 20v46M75 20v46"/><rect x="36" y="30" width="22" height="27" rx="5" fill="#d4e2ec"/><path fill="#e4a447" d="M40 23h14v8H40zm0 34h14v8H40z"/></g>'+disc(78,12,6,'#f3b844'),
 '<path fill="#e9ad48" d="M7 70 54 9l35 61Z"/><path fill="#b67433" d="m54 9 5 61h30Z"/><path fill="#fbd57b" d="M0 77 24 42l27 35Z"/><path fill="#d69848" d="m24 42 2 35h25Z"/>'+disc(24,17,9,'#ed8b45'),
 '<path stroke="#7b502f" stroke-width="6" d="M14 16h66M41 16V7h12v9"/>'+disc(47,72,8,'#724122')+'<path d="M16 67q12-10 12-29 0-19 19-19t19 19q0 19 12 29Z" fill="#bd8445"/><path fill="#e8af60" d="M47 20q-14 3-14 28l-5 13h18Z"/><path d="M53 32 48 45l7 8-6 14M18 67h58" stroke="#744627" stroke-width="4" fill="none"/>',
 '<path fill="#a45e42" d="M16 80V59l17-9V25Q33 6 48 8q18 1 15 17v25l17 9v21Z"/><path fill="#d7916b" d="M33 22h30v17Q60 52 48 53Q36 52 33 39Z"/><path fill="#754c3b" d="M30 25q0-14 17-14t19 14M17 58l24 6 7 16 7-16 24-6v22H17Z"/><path d="M38 33h6m8 0h6M42 43h12M21 68l24 6M75 68l-24 6" stroke="#7b452e" stroke-width="3"/>'+disc(49,9,6,'#975d42'),
 '<g transform="rotate(32 48 42)"><path fill="#47465a" d="M36 39h24l-6 41H42Z"/>'+disc(48,28,19,'#7b78ad')+'<path d="M30 26h36M34 34h28M38 18h20" stroke="#c9c6ea" stroke-width="3"/></g><path fill="#cf7797" d="M14 18 17 26l8 3-8 3-3 8-3-8-8-3 8-3ZM77 50l3 6 7 3-7 3-3 7-2-7-7-3 7-3Z"/>',
 '<g stroke="#8e6797" stroke-width="2"><rect x="11" y="32" width="72" height="14" rx="7" fill="#a491d5"/><rect x="9" y="46" width="76" height="14" rx="7" fill="#f7be86"/><rect x="12" y="60" width="72" height="14" rx="7" fill="#d68aa3"/></g><path fill="#e1a43b" d="m29 8 12 8 6-13 8 13 12-8-4 18H32Z"/>'+disc(44,77,6,'#579646'),
 '<path fill="#306276" d="M3 58h84L74 74H20Z"/><path fill="#de8d48" d="M15 59l6 8h54l7-8Z"/><path d="M48 8v50" stroke="#6e4c3d" stroke-width="4"/><path fill="#d1694b" d="M51 9v43h31Z"/><path fill="#efb966" d="M43 19 10 52h33Z"/><path d="M8 78q9-6 19 0t19 0 19 0 19 0" stroke="#4a91a2" stroke-width="4" fill="none"/>',
 disc(23,25,13,'#cf692f')+disc(71,25,13,'#cf692f')+disc(47,47,34,'#ed913a')+'<path fill="#5a392a" d="m32 15 5 17 5-18h10l5 19 5-17M14 40l15 7-15 2m66-9-16 7 16 2M15 56l14 3-10 6m60-9-14 3 10 6"/>'+disc(35,46,3.5,'#452e27')+disc(59,46,3.5,'#452e27')+disc(39,63,11,'#fff0cd')+disc(55,63,11,'#fff0cd')+'<path fill="#493125" d="M39 54h16l-8 9Z"/>',
 '<path fill="#477ca6" d="M4 72 32 25l15 21L63 17l28 55Z"/><path fill="#fefefd" d="m20 45 12-20 13 21-12-6-6 4-2-5m23 6 15-28 16 30-16-8-6 7-4-9"/><g stroke="#72b2d1" stroke-width="3"><path d="M17 8v23m-10-6 20-12M7 13l20 12"/></g>',
 '<g transform="rotate(-15 47 44)"><path fill="#bc493d" d="m8 21 6 26 49 7q17 3 21-8 2-8-15-8l-46 1Z"/><path fill="#e3743c" d="m37 41 5-30 9 1 9 28-15 35H33l11-30Z"/><path d="M85 28v34" stroke="#52606b" stroke-width="3"/>'+disc(64,37,6,'#435e6c')+'</g>',
 '<path fill="#de6a53" d="M39 77H27V53Q8 46 10 26a5 5 0 0 1 10 0q0 12 8 14V13q6-8 11 0v37q9-4 9-14c0-9 11-8 11 1q0 20-20 25Z"/><path fill="#4d9e94" d="M67 79H55V57q-8-12 6-24 4 11 1 17Q75 40 78 36q14 17-11 27Z"/>'+disc(71,18,5,'#65b7c5')+disc(83,8,3,'#65b7c5'),
 disc(19,40,15,'#935836')+disc(75,40,15,'#935836')+disc(47,43,34,'#9c6445')+disc(34,40,15,'#f6c38d')+disc(60,40,15,'#f6c38d')+'<ellipse cx="47" cy="58" rx="25" ry="18" fill="#f6c38d"/>'+disc(35,40,3,'#49382c')+disc(59,40,3,'#49382c')+'<path fill="none" d="M38 60Q47 68 56 60M44 53h6" stroke="#62402a" stroke-width="3" stroke-linecap="round"/>',
 '<path fill="#478856" d="M6 45 18 33l5 6 5-11 8 8 10-12 13 16 27 3q7 16-6 24L22 64Z"/><path fill="#fefad4" d="M34 51h52l-6 8-7-8-5 8-7-8-5 8-5-8-7 7Z"/>'+disc(44,34,9,'#478856')+disc(44,34,5,'#ffecc1')+disc(45,34,3,'#1e4537')+disc(81,47,2,'#24493e')+'<path stroke="#77bdb7" stroke-width="4" d="M13 72h30m6 3h28"/>',
 '<path fill="#d08d29" d="m5 55 63-18 20 12-4 17-56 12L6 68Z"/><path fill="#f5bd47" d="m6 55 22 9 60-15-3 14-57 15-22-10Z"/><path fill="#fdcf58" d="m24 31 40-9 10 10-5 12-42 9-12-10Z"/><path fill="#ffe8a1" d="m24 31 40-9 10 10-41 9-18 2Z"/><path fill="#ea9730" d="m17 5 3 9 9 3-9 3-3 9-3-9-9-3 9-3Z"/>'
 ];
 return '<svg class="unitart" viewBox="0 0 94 88" aria-hidden="true">'+a[n-1]+'</svg>'
}
