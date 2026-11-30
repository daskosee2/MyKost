
/* My Kost - main.js : Inisialisasi aplikasi dan sesi Supabase */

(async()=>{
  try{
    /* Periksa sesi login Supabase */
    const {data,error}=await supabaseClient.auth.getSession();

    if(error)throw error;

    if(data.session){
      /* Muat state dari database */
      const loaded=await load();

      /* Akun baru menggunakan data kosong */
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

      /* Muat foto setelah state siap */
      await loadPhotos();

      /* Sinkronisasi status unit */
      syncUnits();

      /* Profil pemilik */
      S.auth={u:'Fadhil'};

      /* Buka Dashboard */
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
