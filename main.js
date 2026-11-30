
/* My Kost - js/main.js : Inisialisasi aplikasi dan sesi Supabase */

function normalizeState(state){
  state=state&&typeof state==='object'?state:{};

  /* Pastikan semua data utama berbentuk array */
  if(!Array.isArray(state.units))state.units=[];
  if(!Array.isArray(state.tenants))state.tenants=[];
  if(!Array.isArray(state.payments))state.payments=[];
  if(!Array.isArray(state.tx))state.tx=[];
  if(!Array.isArray(state.maint))state.maint=[];

  /* Pastikan template pesan tersedia */
  if(!state.tpl)state.tpl=TPL;

  return state;
}

(async()=>{
  try{
    /* Periksa sesi login Supabase */
    const {data,error}=await supabaseClient.auth.getSession();

    if(error)throw error;

    if(data.session){
      S=await load();

      /* Akun baru menggunakan data kosong */
      if(!S){
        S={
          demo:false,
          units:[],
          tenants:[],
          payments:[],
          tx:[],
          maint:[],
          tpl:TPL
        };
      }

      /* Normalisasi sebelum fungsi lain memakai data */
      S=normalizeState(S);

      /* Muat foto hanya jika data unit tersedia */
      try{
        await loadPhotos();
      }catch(photoError){
        console.error('Gagal memuat foto unit:',photoError);
      }

      S.tpl=S.tpl||TPL;

      /* Sinkronkan status unit */
      try{
        syncUnits();
      }catch(syncError){
        console.error('Gagal sinkronisasi unit:',syncError);
      }

      S.auth={u:'Fadhil'};

      /* Buka dashboard */
      nav();

    }else{
      S=null;
      gate();
    }

  }catch(e){
    console.error('Gagal menginisialisasi aplikasi:',e);
    S=null;
    gate();
  }
})();
