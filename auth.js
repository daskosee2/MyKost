/* My Kost - auth.js : Login menggunakan Supabase Auth */

/* Profil pemilik */
function profile(){
  const n=(S.auth&&S.auth.u)||'Fadhil';
  const w=n.split(/\s+/).filter(Boolean);
  const ini=((w[0]||'P')[0]+(w[1]?w[1][0]:'')).toUpperCase();

  return `<div class="pf">
    <div class="av" aria-hidden="true">${esc(ini)}</div>
    <div class="pn">
      <span class="nm" title="${esc(n)}">${esc(n)}</span>
      <small>Pemilik</small>
    </div>
    <button type="button" class="sout" data-a="logout"
      aria-label="Keluar" title="Keluar">
      <svg width="17" height="17" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" stroke-width="1.8"
        stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>
      </svg>
    </button>
  </div>`;
}

/* Tombol tampilkan kata sandi */
const EYE=`<button type="button" class="eye"
  aria-label="Tampilkan kata sandi" aria-pressed="false">
  <svg width="18" height="18" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
</button>`;

/* Pengaturan tema */
const THEMETG=`<div class="tg" role="group" aria-label="Pilih tema">
  <button type="button" data-th="light" aria-label="Mode terang"
    title="Mode terang" aria-pressed="true">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <circle cx="12" cy="12" r="4"/>
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>
    </svg>
  </button>
  <button type="button" data-th="dark" aria-label="Mode gelap"
    title="Mode gelap" aria-pressed="false">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" stroke-width="1.8"
      stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/>
    </svg>
  </button>
</div>`;

/* Ilustrasi halaman login */
const HERO=`<span class="orb o1"></span>
<span class="orb o2"></span>
<b class="lb2">My <i>Kost</i></b>
<h2 class="ht">Kelola kontrakan, lebih tenang.</h2>
<p class="hp">Pantau pembayaran, penyewa, dan keuangan dari satu tempat.</p>
<svg class="scene" viewBox="0 0 520 330" role="img"
  aria-label="Ilustrasi deretan kontrakan">
  <circle class="sun" cx="430" cy="72" r="34"/>
  <circle class="tw" style="--w:0s" cx="60" cy="30" r="2.4"/>
  <circle class="tw" style="--w:.9s" cx="210" cy="24" r="2"/>
  <circle class="tw" style="--w:1.7s" cx="372" cy="20" r="2.4"/>
  <circle class="tw" style="--w:.5s" cx="494" cy="150" r="2"/>
  <circle class="tw" style="--w:1.3s" cx="22" cy="132" r="2.2"/>
  <g class="cl c1">
    <ellipse cx="90" cy="74" rx="38" ry="13"/>
    <ellipse cx="118" cy="66" rx="26" ry="12"/>
  </g>
  <g class="cl c2">
    <ellipse cx="290" cy="42" rx="30" ry="10"/>
    <ellipse cx="312" cy="36" rx="20" ry="9"/>
  </g>
  <rect class="gr" x="0" y="292" width="520" height="38"/>
  <g class="hs" style="--d:.15s">
    <rect class="wl" x="40" y="190" width="100" height="102" rx="6"/>
    <path class="rf" d="M30 194L90 146L150 194Z"/>
    <rect class="dr" x="78" y="246" width="24" height="46" rx="3"/>
    <rect class="wn" style="--w:0s" x="52" y="208" width="20" height="20" rx="3"/>
    <rect class="wn" style="--w:1.6s" x="108" y="208" width="20" height="20" rx="3"/>
  </g>
  <g class="hs" style="--d:.3s">
    <rect class="wl" x="160" y="170" width="100" height="122" rx="6"/>
    <path class="rf" d="M150 174L210 124L270 174Z"/>
    <rect class="dr" x="198" y="250" width="24" height="42" rx="3"/>
    <rect class="wn" style="--w:.8s" x="172" y="188" width="20" height="20" rx="3"/>
    <rect class="wn" style="--w:2.4s" x="228" y="188" width="20" height="20" rx="3"/>
  </g>
  <g class="hs" style="--d:.45s">
    <rect class="wl" x="280" y="200" width="100" height="92" rx="6"/>
    <path class="rf" d="M270 204L330 158L390 204Z"/>
    <rect class="dr" x="318" y="254" width="24" height="38" rx="3"/>
    <rect class="wn" style="--w:2s" x="292" y="216" width="20" height="20" rx="3"/>
    <rect class="wn" style="--w:.4s" x="348" y="216" width="20" height="20" rx="3"/>
  </g>
  <g class="hs" style="--d:.6s">
    <rect class="wl" x="400" y="180" width="100" height="112" rx="6"/>
    <path class="rf" d="M390 184L450 134L510 184Z"/>
    <rect class="dr" x="438" y="250" width="24" height="42" rx="3"/>
    <rect class="wn" style="--w:1.2s" x="412" y="198" width="20" height="20" rx="3"/>
    <rect class="wn" style="--w:3s" x="468" y="198" width="20" height="20" rx="3"/>
  </g>
</svg>
<ul class="chips">
  <li style="--i:0">Pembayaran</li>
  <li style="--i:1">Data penyewa</li>
  <li style="--i:2">Pengingat WhatsApp</li>
  <li style="--i:3">Laporan keuangan</li>
</ul>`;

/* Halaman login Supabase */
function gate(){
  const L=$('#lk');

  L.hidden=false;
  L.innerHTML=`
    <div class="lw">
      <aside class="lh">${HERO}</aside>
      <div class="lr">
        ${THEMETG}
        <form id="lf" class="lc" novalidate>
          <b class="lb">My <i>Kost</i></b>
          <h1>Masuk</h1>
          <p class="sub">Masuk untuk membuka dashboard.</p>

          <label>Nama pengguna
            <input name="u" autocomplete="username" required>
          </label>

          <label>Kata sandi
            <span class="pw">
              <input name="p" type="password"
                autocomplete="current-password" required>
              ${EYE}
            </span>
          </label>

          <p id="le" class="le" role="alert"></p>
          <button class="btn" type="submit">Masuk</button>
        </form>
      </div>
    </div>`;

  /* Tampilkan/sembunyikan password */
  L.querySelectorAll('.eye').forEach(b=>{
    b.onclick=()=>{
      const i=b.previousElementSibling;
      i.type=i.type==='password'?'text':'password';
      b.setAttribute('aria-pressed',String(i.type==='text'));
    };
  });

  setTheme(document.documentElement.getAttribute('data-theme')||'light');

  /* Proses login */
  $('#lf').onsubmit=async e=>{
    e.preventDefault();

    const f=new FormData(e.target);
    const u=(f.get('u')||'').trim();
    const p=f.get('p')||'';

    const err=m=>{
      const el=$('#le');
      if(el)el.textContent=m;

      const form=$('#lf');
      if(form){
        form.classList.remove('sh');
        void form.offsetWidth;
        form.classList.add('sh');
      }
    };

    if(!u||!p){
      return err('Isi nama pengguna dan kata sandi');
    }

    if(gate.t&&Date.now()<gate.t){
      return err('Terlalu banyak percobaan. Coba lagi dalam 30 detik.');
    }

    /* Validasi username */
    if(u.toLowerCase()!=='fadhil'){
      return err('Nama pengguna atau kata sandi salah');
    }

    const btn=e.target.querySelector('button[type="submit"]');
    btn.disabled=true;
    btn.textContent='Memproses...';

    /* Tahap 1: Autentikasi Supabase */
    try{
      const {data,error}=await supabaseClient.auth.signInWithPassword({
        email:'dhilzplee@gmail.com',
        password:p
      });

      if(error)throw error;

    }catch(x){
      console.error('Gagal autentikasi:',x);

      gate.n=(gate.n||0)+1;

      if(gate.n>=5){
        gate.t=Date.now()+30000;
        gate.n=0;
      }

      err('Nama pengguna atau kata sandi salah');

      btn.disabled=false;
      btn.textContent='Masuk';
      return;
    }

    /* Tahap 2: Login sudah berhasil */
    gate.n=0;
    gate.t=0;

    try{
      /* Muat state dari Supabase */
      const loaded=await load();

      /* Siapkan state akun */
      S=loaded
        ?normalizeState(loaded)
        :normalizeState({
          demo:false,
          units:[],
          tenants:[],
          payments:[],
          tx:[],
          maint:[],
          tpl:TPL
        });

      /* Pastikan template tersedia */
      S.tpl=S.tpl||TPL;

      /* Muat foto unit */
      await loadPhotos();

      /* Sinkronisasi status unit */
      syncUnits();

      /* Profil pemilik */
      S.auth={u:'Fadhil'};

      /* Penanda sesi */
      try{
        sessionStorage.setItem('kk-ok','1');
      }catch(x){
        console.warn('Session storage tidak tersedia:',x);
      }

      /* Tahap 3: Buka dashboard */
      L.hidden=true;
      L.innerHTML='';

      nav();
      toast('Selamat datang');

    }catch(x){
      console.error('Login berhasil, gagal memuat dashboard:',x);

      err('Login berhasil, tetapi data gagal dimuat. Coba refresh halaman.');

      btn.disabled=false;
      btn.textContent='Masuk';
    }
  };

  setTimeout(()=>{
    const i=$('#lf input');
    if(i)i.focus();
  },50);
}
