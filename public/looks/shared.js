// Shared by the direction samples: look up an episode by guest, and the listening links.
const by=n=>episodes.find(e=>e.guest.startsWith(n));
const LINKS=[['YouTube','https://www.youtube.com/@shippingwithai'],['Apple Podcasts','https://podcasts.apple.com/in/podcast/shipping-with-ai/id1896728829'],['Spotify','https://open.spotify.com/show/033eT5uCcMCsbVtv2iczAA']];
const SUB='https://shippingwithai.substack.com';
document.querySelectorAll('[data-links]').forEach(n=>n.innerHTML=`<a class="b" href="${SUB}">${n.dataset.links}</a>`+LINKS.map(([t,u])=>`<a href="${u}">${t}</a>`).join(''));
