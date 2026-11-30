
/* My Kost - js/store.js
   Lapisan data: Supabase, localStorage, foto, dan sinkronisasi unit
*/

/* ---------- data demo ---------- */

function seed(){
  const U=[
    ['Kontrakan 01',1200000,'Jl. Melati No. 1 (alamat demo)'],
    ['Kontrakan 02',1350000,'Jl. Melati No. 2 (alamat demo)'],
    ['Kontrakan 03',1500000,'Jl. Melati No. 3 (alamat demo)'],
    ['Kontrakan 04',1250000,'Jl. Melati No. 4 (alamat demo)']
  ];

  const units=U.map((u,i)=>({
    id:'u'+(i+1),
    nama:u[0],
    harga:u[1],
    alamat:u[2],
    status:i<3?'Terisi':'Kosong',
    fasilitas:'2 kamar tidur, kamar mandi dalam, listrik 900 VA',
    catatan:'',
    renovasi:''
  }));

  const T=[
    ['t1','Penyewa Demo A','081200000001','u1',5,1200000],
    ['t2','Penyewa Demo B','081200000002','u2',10,1350000],
    ['t3','Penyewa Demo C','081200000003','u3',25,1500000]
  ];

  const tenants=T.map((t,i)=>({
    id:t[0],
    nama:t[1],
    wa:t[2],
    nik:'',
    asal:'',
    unitId:t[3],
    mulai:mo(-6)+'-01',
    selesai:i==1?addD(TODAY,20):addD(TODAY,200),
    harga:t[5],
    tempo:t[4],
    status:'Aktif',
    catatan:'',
    hist:[]
  }));

  const payments=[];

  tenants.forEach((t,i)=>{
    for(let k=-4;k<=0;k++){
      const p=mo(k);
      let paid=t.harga;

      if(k==0)paid=i==0?t.harga:i==1?400000:0;

      payments.push({
        id:uid(),
        tenantId:t.id,
        unitId:t.unitId,
        period:p,
        due:t.harga,
        paid,
        date:paid?p+'-'+pad(Math.min(t.tempo,+TODAY.slice(8)||t.tempo)):'',
        method:['Transfer','Cash','QRIS'][i],
        note:''
      });
    }
  });

  const tx=[
    {
      id:uid(),
      date:mo(-1)+'-12',
      type:'out',
      cat:'Listrik',
      amount:180000,
      unitId:'u1',
      desc:'Token listrik (demo)'
    },
    {
      id:uid(),
      date:mo(0)+'-03',
      type:'out',
      cat:'Kebersihan',
      amount:100000,
      unitId:'',
      desc:'Iuran kebersihan (demo)'
    },
    {
      id:uid(),
      date:mo(-2)+'-20',
      type:'in',
      cat:'Pemasukan lainnya',
      amount:150000,
      unitId:'u2',
      desc:'Denda listrik (demo)'
    }
  ];

  const maint=[
    {
      id:uid(),
      unitId:'u2',
      date:addD(TODAY,-9),
      desc:'Keran dapur bocor (demo)',
      biaya:85000,
      status:'Selesai',
      teknisi:'Tukang langganan'
    },
    {
      id:uid(),
      unitId:'u3',
      date:addD(TODAY,-2),
      desc:'Lampu teras mati (demo)',
      biaya:0,
      status:'Belum Diperbaiki',
      teknisi:''
    }
  ];

  return{
    demo:true,
    units,
    tenants,
    payments,
    tx,
    maint,
    tpl:TPL
  };
}

/* ---------- memuat data aplikasi ---------- */

function normalizeState(data){
  const s=data&&typeof data==='object'?data:{};

  if(!Array.isArray(s.units))s.units=[];
  if(!Array.isArray(s.tenants))s.tenants=[];
  if(!Array.isArray(s.payments))s.payments=[];
  if(!Array.isArray(s.tx))s.tx=[];
  if(!Array.isArray(s.maint))s.maint=[];

  s.tpl=s.tpl||TPL;

  return s;
}
async function load(){
  try{
    const {data,error}=await supabaseClient.auth.getSession();

    if(error)throw error;

    const session=data.session;

    if(session){
      const {data:cloudData,error:cloudError}=await supabaseClient
        .from('app_state')
        .select('state')
        .eq('owner_id',session.user.id)
        .maybeSingle();

      if(cloudError)throw cloudError;

      if(cloudData&&cloudData.state){
  mode='cloud';
  return normalizeState(cloudData.state);
}

       

      // Migrasi data lokal jika tersedia
      const local=localStorage.getItem('kontrakanku');

      if(local){
        const state=JSON.parse(local);

        const {error:saveError}=await supabaseClient
          .from('app_state')
          .upsert({
            owner_id:session.user.id,
            state:state
          });

        if(saveError)throw saveError;

        mode='cloud';
return normalizeState(state);
      }

      mode='cloud';
      return null;
    }

  }catch(e){
    console.error('Gagal memuat data Supabase:',e);
    mode='local';
  }

  // Cadangan data lokal
  try{
    const j=localStorage.getItem('kontrakanku');

    if(j)return normalizeState(JSON.parse(j));

  }catch(e){
    console.error('Gagal membaca data lokal:',e);
  }

  return null;
}

/* ---------- menyimpan data aplikasi ---------- */

function persist(){
  S=normalizeState(S);
  clearTimeout(tmr);

  tmr=setTimeout(async()=>{
    const j=JSON.stringify(S,(k,v)=>k==='foto'?undefined:v);

    try{
      const {data,error:sessionError}=await supabaseClient.auth.getSession();

      if(sessionError)throw sessionError;

      const session=data.session;

      if(!session){
        localStorage.setItem('kontrakanku',j);
        mode='local';
        return;
      }

      const {error}=await supabaseClient
        .from('app_state')
        .upsert({
          owner_id:session.user.id,
          state:JSON.parse(j),
          updated_at:new Date().toISOString()
        });

      if(error)throw error;

      mode='cloud';

      await savePhotos();

    }catch(e){
      console.error('Gagal menyimpan data:',e);

      try{
        localStorage.setItem('kontrakanku',j);
      }catch(localError){
        console.error('Gagal menyimpan cadangan lokal:',localError);
      }

      toast('Gagal menyimpan ke Supabase: '+(e.message||e),1);
    }

  },400);
}

/* ---------- menyimpan foto ke Supabase Storage ---------- */

async function savePhotos(){
  S=normalizeState(S);
   
  const {data,error:sessionError}=await supabaseClient.auth.getSession();

  if(sessionError)throw sessionError;

  const session=data.session;

  if(!session)return;

  const ownerId=session.user.id;

  for(const u of S.units){
    const f=u.foto||'';
    const old=PHV[u.id]||'';

    if(f===old)continue;

    const path=ownerId+'/'+u.id+'.jpg';

    // Hapus foto dari Storage
    if(!f){
      const {error}=await supabaseClient.storage
        .from('unit-photo')
        .remove([path]);

      if(error)throw error;

      PHV[u.id]='';
      localStorage.removeItem('kk-foto-'+u.id);
      continue;
    }

    // Ubah foto menjadi file JPEG
    const blob=await fetch(f).then(response=>{
      if(!response.ok)throw new Error('Gagal membaca foto');
      return response.blob();
    });

    const {error}=await supabaseClient.storage
      .from('unit-photo')
      .upload(path,blob,{
        contentType:'image/jpeg',
        upsert:true
      });

    if(error)throw error;

    PHV[u.id]=f;
    localStorage.removeItem('kk-foto-'+u.id);
  }
}

/* ---------- memuat foto dari Supabase Storage ---------- */

async function loadPhotos(){
  const {data,error:sessionError}=await supabaseClient.auth.getSession();

  if(sessionError)throw sessionError;

  const session=data.session;

  if(!session)return;

  /* Pastikan struktur state tersedia */
  S=normalizeState(S);

  const ownerId=session.user.id;

  await Promise.all(S.units.map(async u=>{
    try{
      const path=ownerId+'/'+u.id+'.jpg';

      const {data,error}=await supabaseClient.storage
        .from('unit-photo')
        .createSignedUrl(path,3600);

      if(error){
        console.warn('Foto unit belum tersedia:',u.nama);
        return;
      }

      if(data&&data.signedUrl){
        u.foto=data.signedUrl;
        PHV[u.id]=data.signedUrl;
      }

    }catch(e){
      console.error('Gagal memuat foto:',u.nama,e);
    }
  }));
}

/* ---------- kompresi foto ---------- */

function shrink(f){
  return new Promise((ok,no)=>{
    const r=new FileReader();

    r.onerror=no;

    r.onload=()=>{
      const im=new Image();

      im.onerror=no;

      im.onload=()=>{
        const k=Math.min(1,720/Math.max(im.width,im.height));
        const c=document.createElement('canvas');

        c.width=Math.round(im.width*k);
        c.height=Math.round(im.height*k);

        c.getContext('2d').drawImage(im,0,0,c.width,c.height);

        let q=.78;
        let d=c.toDataURL('image/jpeg',q);

        while(d.length>90000&&q>.4){
          q-=.1;
          d=c.toDataURL('image/jpeg',q);
        }

        d.length>200000
          ?no(new Error('Ukuran foto terlalu besar'))
          :ok(d);
      };

      im.src=r.result;
    };

    r.readAsDataURL(f);
  });
}

/* ---------- tampilan foto unit ---------- */

const ph=u=>u.foto
  ?`<div class="ph im"><img src="${u.foto}" alt="Foto ${esc(u.nama)}"></div>`
  :`<div class="ph">${esc(u.nama)}</div>`;

/* ---------- commit perubahan ---------- */

function commit(msg){
  syncUnits();
  persist();
  render();

  if(msg)toast(msg);
}

/* ---------- sinkronisasi status unit ---------- */

function syncUnits(){
  S=normalizeState(S);

  S.units.forEach(u=>{
    if(u.status!=='Maintenance'){
      u.status=S.tenants.some(t=>
        t.unitId===u.id&&t.status==='Aktif'
      )?'Terisi':'Kosong';
    }
  });
}
