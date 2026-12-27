var e=`sightings`,t=null,n=e=>!!e&&typeof e.id==`string`&&typeof e.name==`string`&&Number.isFinite(e.at);function r(){if(!t)try{let r=JSON.parse(localStorage.getItem(e)??`[]`);t=Array.isArray(r)?r.filter(n):[]}catch{t=[]}return t}function i(n){t=n;try{return localStorage.setItem(e,JSON.stringify(n)),navigator.storage?.persist?.().catch(()=>!1),!0}catch{return!1}}function a(e){let t=new Date(e);return t.setHours(t.getHours()-12),`${t.getFullYear()}-${t.getMonth()+1}-${t.getDate()}`}var o=e=>r().filter(t=>t.id===e).at(-1)??null,s=(e,t)=>r().some(n=>n.id===e&&a(n.at)===a(t));function c(e,t,n){return s(e,n)?!0:i([...r(),{id:e,name:t,at:n}])}var l=e=>i(r().filter(t=>t!==e));function u(e,t){return e.note=t.trim()||void 0,i([...r()])}function d(e=r()){return[`My sky log`,``,...[...e].reverse().map(e=>`${(e=>new Date(e).toLocaleString([],{dateStyle:`medium`,timeStyle:`short`}))(e.at)}: ${e.name}${e.note?`. ${e.note}`:``}`)].join(`
`)}var f=`# Challenges, one per line: title | how many | what counts | what to do
# "What counts" is a list of ids from the cards. A semicolon starts another list, and each list needs its own number.
# "con *" means any constellation. "nights 4" means the same thing on four different nights.
Moon watcher | nights 4 | Moon | See the Moon on four different nights. What changes about its shape and where it is?
Planet spotter | 1 | Mercury, Venus, Mars, Jupiter, Saturn | Find a planet. Clue: planets usually shine steadily, while stars twinkle.
Three in a row | 3 | Alnitak, Alnilam, Mintaka | Find all three stars of Orion's Belt.
Star colours | 1 | Rigel, Spica, Vega, Sirius, Regulus, Achernar; Betelgeuse, Antares, Aldebaran, Arcturus | Find a blue-white star and an orange or red one. Blue stars are hotter.
Seven Sisters | 1 | M45 | Find the Pleiades. How many stars can you count with just your eyes?
Double vision | 2 | Mizar, Alcor | Find Mizar, in the Plough's handle. Can you see its faint partner, Alcor, right beside it?
Star nursery | 1 | M42, M8, NGC 3372 | Find a glowing cloud where new stars are being born.
Find your way | 1 | Polaris, con Crux | Sailors used these. Polaris shows which way is north. The Southern Cross helps you find south.
Winter Triangle | 3 | Sirius, Procyon, Betelgeuse | Find three bright stars from three different constellations.
Summer Triangle | 3 | Vega, Deneb, Altair | Find three bright stars that make a huge triangle.
Another galaxy | 1 | M31, M33, LMC, SMC | Find a galaxy outside our own. You'll need a dark place, and binoculars help.
Ball of stars | 1 | M2, M3, M4, M5, M13, M15, M22, M92, NGC 104, NGC 5139 | Use binoculars to find a globular cluster, a ball of very old stars.
Space rock | 1 | (1), (2), (3), (4), (6), (7), (10) | Use binoculars to find Ceres or an asteroid. It looks just like a star, so check it again a few nights later. Has it moved?
Constellation collector | 5 | con * | Find five different constellations.
The five wanderers | 5 | Mercury, Venus, Mars, Jupiter, Saturn | Find every planet that's easy to see without a telescope. This could take months!
Constellation master | 15 | con * | Find fifteen different constellations. You'll need more than one season.
`.split(`
`).filter(e=>e&&!e.startsWith(`#`)).map(e=>{let[t,n,r,i]=e.split(` | `);return{title:t,text:i,nights:n.startsWith(`nights `),needed:Number(n.replace(`nights `,``)),groups:r.split(`;`).map(e=>e.split(`,`).map(e=>e.trim()))}}),p=(e,t)=>e.endsWith(`*`)?t.startsWith(e.slice(0,-1)):e===t;function m(e,t=r()){let n=0,i=[];for(let r of e.groups){let o=t.filter(e=>r.some(t=>p(t,e.id))),s=new Set(o.map(t=>e.nights?a(t.at):t.id));n+=Math.min(e.needed,s.size),s.size<e.needed&&i.push(...r.filter(t=>e.nights||!s.has(t)))}let o=e.needed*e.groups.length;return{have:n,need:o,done:n>=o,left:i}}var h=e=>f.filter(t=>m(t,e).done).map(e=>e.title);function g(e){if(`closedBy`in HTMLDialogElement.prototype)return;let t=t=>{let n=e.getBoundingClientRect();return t.clientX<n.left||t.clientX>n.right||t.clientY<n.top||t.clientY>n.bottom},n=!1;e.addEventListener(`pointerdown`,e=>{n=t(e)}),e.addEventListener(`pointerup`,r=>{n&&t(r)&&e.close()})}export{h as a,m as c,u as d,r as i,l,f as n,o,c as r,d as s,g as t,s as u};