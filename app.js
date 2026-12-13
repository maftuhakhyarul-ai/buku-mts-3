const $=s=>document.querySelector(s),ar=t=>`<span class="ar" lang="ar" dir="rtl">${t}</span>`;
const say=t=>{if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="ar-SA";u.rate=.75;speechSynthesis.speak(u)};
const mix=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const spk=t=>`<button class="np" data-say="${t}" aria-label="Dengarkan">🔊</button>`;
const pages=[
()=>`<h1>Aku Cinta Bahasa Arab</h1><p class="ar">أُحِبُّ اللُّغَةَ الْعَرَبِيَّةَ</p><p>Bahan ajar pendamping Kelas III Madrasah Ibtidaiyah (Fase B), tahun 2026.</p><div style="font-size:5em">📗🕌🌳</div><p>Nama: ____________<br>Kelas: ____________</p><h3>Cara memakai buku</h3><p>Pahami kosakata dan percakapan, terapkan lewat aktivitas, lalu renungkan di akhir bab. Ketuk gambar atau 🔊 untuk mendengar.</p>`,
()=>`<h2>Daftar isi</h2>${BAB.map((b,i)=>`<p><a href="#${i+2}">Bab ${i+1}. ${b.t}</a><br><small>Semester ${i<3?1:2}</small></p>`).join("")}<p><a href="#8">Kamus kecil</a></p><h3>Untuk guru dan orang tua</h3><p>Rujukan: KMA 1503 Tahun 2025 dan Kepdirjen Pendis 9941 Tahun 2025. Saran alokasi: 72 JP per tahun, sekitar 12 JP per bab. Tema diadaptasi dari Buku Siswa Bahasa Arab MI Kelas III (Kementerian Agama RI, 2020). Buku ini bukan terbitan resmi Kemenag.</p>`,
...BAB.map((b,i)=>()=>`<p>Bab ${i+1}</p><h2>${b.t}</h2><p>${ar(b.a)}</p><p>Setelah belajar, aku dapat ${b.g}.</p>
<h3>Kosakata (mufradat)</h3><div class="grid">${b.v.map(v=>`<button data-say="${v[1]}"><b>${v[0]}</b>${ar(v[1])}<small class="t">${v[2]}</small></button>`).join("")}</div>
<h3>Percakapan (hiwar)</h3>${b.d.map(d=>`<div class="line">${spk(d[0])} ${ar(d[0])}<small class="t">${d[1]}</small></div>`).join("")}
<h3>Pola kalimat</h3><p dir="auto">${b.p}</p>
<h3>Membaca (qira’ah)</h3><div class="line">${spk(b.r[0])}<p class="ar" dir="rtl">${b.r[0]}</p><small class="t">${b.r[1]}</small></div>
<h3>Ayo lakukan</h3><p>${b.x}</p>
<h3>Latihan</h3>${mix(b.v).slice(0,5).map((q,n)=>`<p>${n+1}. ${q[0]} Apa bahasa Arab “${q[2]}”?<br>${mix([q,...mix(b.v.filter(v=>v!==q)).slice(0,2)]).map(o=>`<button data-ok="${o===q?1:0}">${ar(o[1])}</button> `).join("")}</p>`).join("")}
<h3>Menulis</h3><p>Salin satu kalimat dari bacaan di buku tulismu dengan huruf sambung.</p>
<h3>Refleksiku: ${b.c}</h3><p>Apa yang sudah aku bisa? Kebaikan apa yang akan aku lakukan?</p><textarea rows="3" aria-label="Refleksi"></textarea><p>😀 Paham 🙂 Cukup 🤔 Perlu bantuan</p>`),
()=>`<h2>Kamus kecil</h2>${BAB.flatMap(b=>b.v).map(v=>`<div class="line">${spk(v[1])} ${ar(v[1])}<small>${v[2]}</small></div>`).join("")}`];
let n=0;
function show(){n=Math.min(Math.max(+location.hash.slice(1)||0,0),pages.length-1);$("#book").innerHTML=`<main>${pages[n]()}</main>`;$("#toc").value=n;$("#prev").disabled=!n;$("#next").disabled=n==pages.length-1;scrollTo(0,0)}
$("#toc").innerHTML=["Sampul","Daftar isi",...BAB.map((b,i)=>"Bab "+(i+1)),"Kamus"].map((t,i)=>`<option value="${i}">${t}</option>`).join("");
$("#toc").onchange=e=>location.hash=e.target.value;
$("#prev").onclick=()=>location.hash=n-1;$("#next").onclick=()=>location.hash=n+1;
$("#tr").onclick=()=>document.body.classList.toggle("hide");
$("#pr").onclick=()=>{$("#book").innerHTML=pages.map(p=>`<main>${p()}</main>`).join("");print();show()};
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.say)say(b.dataset.say);if(b.dataset.ok){b.className=b.dataset.ok=="1"?"ok":"no"}});
onhashchange=show;show();
