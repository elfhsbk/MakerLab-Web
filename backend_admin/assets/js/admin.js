/* MakerLab yönetim paneli: sunucu yok, veriler tarayıcıda (localStorage) tutulur. */
(function(){
  var $=window.jQuery, sayfa=document.body.getAttribute('data-sayfa');
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function temiz(s){return String(s||'').replace(/[<>]/g,'').trim();}
  function kaydet(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){alert('Kayıt yapılamadı: tarayıcı depolaması kapalı veya dolu.');return false;}}
  function mesajlar(){try{return JSON.parse(localStorage.getItem('ml_mesajlar')||'[]');}catch(e){return [];}}
  function bilgi(m,t){$('#bilgi').attr('class','alert alert-'+(t||'success')).text(m);}
  function tip(ad){var e=ad.split('.').pop().toLowerCase();
    if(e==='pdf')return 'pdf'; if(e==='doc'||e==='docx')return 'word';
    if(['jpg','jpeg','png','gif','webp'].indexOf(e)>-1)return 'resim'; return null;}
  
function dosyaOku(dosya) {
  return new Promise(function(resolve, reject) {
    var okuyucu = new FileReader();

    okuyucu.onload = function() {
      resolve({
        tip: tip(dosya.name),
        ad: dosya.name,
        veri: okuyucu.result
      });
    };

    okuyucu.onerror = function() {
      reject(new Error(dosya.name + ' okunamadı.'));
    };

    okuyucu.readAsDataURL(dosya);
  });
}
  function rozet(t){return t==='pdf'?'danger':(t==='word'?'info':'success');}
  function slug(s){var m={ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u'};
    return s.toLowerCase().replace(/[çğıöşü]/g,function(c){return m[c];}).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
}

  $('#cikis').on('click',function(e){e.preventDefault();localStorage.removeItem('ml_admin');location.href='giris.html';});

  /* ---------- PANEL ---------- */
  if(sayfa==='panel'){
    var ms=mesajlar();
    $('#sUrun').text(MAKERLAB_URUNLER.length); $('#sDuyuru').text(MAKERLAB_DUYURULAR.length);
    $('#sMesaj').text(ms.length);
    $('#sSlider').text(MAKERLAB_URUNLER.filter(function(u){return u.slider;}).length);
    
    // Ürün kategorilerine göre dağılım
    var kategoriler = {};

    MAKERLAB_URUNLER.forEach(function(u) {
      var kategori = u.kat || 'Diğer';

      kategoriler[kategori] = (kategoriler[kategori] || 0) + 1;
    });

    var grafikHTML = '';

    Object.keys(kategoriler).forEach(function(kategori) {
      var yuzde = (kategoriler[kategori] / MAKERLAB_URUNLER.length) * 100;

      grafikHTML += `
        <div class="mb-3">
          <div class="d-flex justify-content-between mb-1">
            <span>${esc(kategori)}</span>
            <strong>${kategoriler[kategori]} ürün</strong>
          </div>
          <div class="progress" style="height: 10px;">
            <div class="progress-bar" role="progressbar"
              style="width: ${yuzde}%"
              aria-valuenow="${yuzde}"
              aria-valuemin="0"
              aria-valuemax="100">
            </div>
          </div>
        </div>
      `;
    });

    $('#kategoriGrafik').html(
      grafikHTML || '<p class="text-muted mb-0">Henüz ürün eklenmemiş.</p>'
    );

    // Duyuruların aylara göre dağılımı
    var aylikDuyurular = {};

    MAKERLAB_DUYURULAR.forEach(function(d) {
      if (!d.tarih) return;

      var tarih = d.tarih.split('-');
      if (tarih.length < 2) return;

      var ay = tarih[0] + '-' + tarih[1];
      aylikDuyurular[ay] = (aylikDuyurular[ay] || 0) + 1;
    });

    var duyuruHTML = '';
    var aylar = Object.keys(aylikDuyurular).sort();

    aylar.forEach(function(ay) {
      var parcalar = ay.split('-');
      var ayAdi = new Date(
        Number(parcalar[0]),
        Number(parcalar[1]) - 1
      ).toLocaleDateString('tr-TR', {
        month: 'long',
        year: 'numeric'
      });

      var yuzde = (aylikDuyurular[ay] / MAKERLAB_DUYURULAR.length) * 100;

      duyuruHTML += `
        <div class="mb-3">
          <div class="d-flex justify-content-between mb-1">
            <span>${ayAdi}</span>
            <strong>${aylikDuyurular[ay]} duyuru</strong>
          </div>
          <div class="progress" style="height: 10px;">
            <div class="progress-bar bg-success"
              role="progressbar"
              style="width: ${yuzde}%"
              aria-valuenow="${yuzde}"
              aria-valuemin="0"
              aria-valuemax="100">
            </div>
          </div>
        </div>
      `;
    });

    $('#duyuruGrafik').html(
      duyuruHTML || '<p class="text-muted mb-0">Henüz duyuru bulunmuyor.</p>'
    );

    $('#sonMesajlar').html(ms.length?ms.slice(0,5).map(function(m){
      return '<tr><td>'+new Date(m.tarih).toLocaleDateString('tr-TR')+'</td><td><span class="badge bg-label-'+(m.tur==='Şikayet'?'danger':'success')+'">'+esc(m.tur)+'</span></td><td>'+esc(m.baslik)+'</td></tr>';
    }).join(''):'<tr><td colspan="3" class="text-center text-muted py-4">Henüz mesaj yok. İletişim formundan gelen şikayet ve öneriler burada görünür.</td></tr>');
  }

  /* ---------- DUYURULAR ---------- */
  if(sayfa==='duyurular'){
    var duzenle=null;
    $('#tarih').val(new Date().toISOString().slice(0,10));
    var ciz=function(){
      var l=MAKERLAB_DUYURULAR.slice().sort(function(a,b){return b.tarih.localeCompare(a.tarih);});
      $('#dTablo').html(l.length?l.map(function(d){
        return '<tr><td class="text-nowrap">'+mlTarih(d.tarih)+'</td><td><strong>'+esc(d.baslik)+'</strong><br><small class="text-muted">'+esc(d.ozet)+'</small></td><td>'
          +(d.dosyalar||[]).map(function(f){return '<span class="badge bg-label-'+rozet(f.tip)+' me-1">'+esc(f.ad)+'</span>';}).join('')
          +'</td><td class="text-nowrap"><button class="btn btn-sm btn-outline-primary me-1" data-duzenle="'+d.id+'">Düzenle</button><button class="btn btn-sm btn-outline-danger" data-sil="'+d.id+'">Sil</button></td></tr>';
      }).join(''):'<tr><td colspan="4" class="text-center text-muted py-4">Henüz duyuru yok. Soldaki formdan ilk duyuruyu ekleyin.</td></tr>');
    };
    var sifirla=function(){duzenle=null;$('#dForm')[0].reset();$('#tarih').val(new Date().toISOString().slice(0,10));$('#kaydetBtn').text('Duyuruyu yayınla');$('#iptal').addClass('d-none');$('#formBaslik').text('Yeni duyuru');};
    ciz();
    
$('#dForm').on('submit', async function(e) {
  e.preventDefault();

  var b = temiz($('#baslik').val());
  var ic = temiz($('#icerik').val());

  if (!b || !ic) {
    bilgi('Başlık ve içerik zorunludur.', 'danger');
    return;
  }

  var secilenler = Array.from($('#dosyalar')[0].files);
  var hatali = secilenler.some(function(f) {
    return !tip(f.name);
  });

  if (hatali) {
    bilgi('Yalnızca PDF, Word ve resim dosyaları eklenebilir.', 'danger');
    return;
  }

  // Tarayıcı depolamasını korumak için dosya başına 1 MB sınırı.
  if (secilenler.some(function(f) {
    return f.size > 1024 * 1024;
  })) {
    bilgi('Her dosya en fazla 1 MB olabilir.', 'danger');
    return;
  }

  try {
    var yeniDosyalar = await Promise.all(
      secilenler.map(dosyaOku)
    );

    var kayit = duzenle
      ? MAKERLAB_DUYURULAR.find(function(x) {
          return x.id === duzenle;
        })
      : null;

    var eskiDosyalar = kayit ? (kayit.dosyalar || []) : [];
    var tumDosyalar = eskiDosyalar.concat(yeniDosyalar);

    var toplamBoyut = JSON.stringify(tumDosyalar).length;

    if (toplamBoyut > 2500000) {
      bilgi('Duyuru ekleri çok büyük. Daha küçük dosyalar seçin.', 'danger');
      return;
    }

    if (kayit) {
      kayit.baslik = b;
      kayit.icerik = ic;
      kayit.ozet = ic.slice(0, 90);
      kayit.tarih = $('#tarih').val();
      kayit.dosyalar = tumDosyalar;
    } else {
      var id = MAKERLAB_DUYURULAR.reduce(function(m, x) {
        return Math.max(m, x.id);
      }, 0) + 1;

      MAKERLAB_DUYURULAR.push({
        id: id,
        baslik: b,
        tarih: $('#tarih').val(),
        ozet: ic.slice(0, 90),
        icerik: ic,
        dosyalar: yeniDosyalar
      });
    }

    if (kaydet('ml_duyurular', MAKERLAB_DUYURULAR)) {
      bilgi(
        kayit ? 'Duyuru güncellendi.' : 'Duyuru yayınlandı.'
      );

      sifirla();
      ciz();
    }

  } catch (hata) {
    bilgi('Dosyalar kaydedilemedi: ' + hata.message, 'danger');
  }
});

$('#dTablo').on('click', '[data-sil]', function() {
  var id = +$(this).data('sil');

  if (!confirm('Bu duyuru silinsin mi?')) return;

  MAKERLAB_DUYURULAR = MAKERLAB_DUYURULAR.filter(function(x) {
    return x.id !== id;
  });

  kaydet('ml_duyurular', MAKERLAB_DUYURULAR);
  bilgi('Duyuru silindi.');
  ciz();

}).on('click', '[data-duzenle]', function() {
  var id = +$(this).data('duzenle');

  var d = MAKERLAB_DUYURULAR.find(function(x) {
    return x.id === id;
  });

  duzenle = id;

  $('#baslik').val(d.baslik);
  $('#icerik').val(d.icerik);
  $('#tarih').val(d.tarih);

  $('#kaydetBtn').text('Değişiklikleri kaydet');
  $('#iptal').removeClass('d-none');
  $('#formBaslik').text('Duyuruyu düzenle');
  $('#baslik').focus();
  });

  $('#iptal').on('click', sifirla);
}

  /* ---------- ÜRÜNLER ---------- */
  if(sayfa==='urunler'){
    var uduz=null;
    var uciz=function(){
      $('#uTablo').html(MAKERLAB_URUNLER.length?MAKERLAB_URUNLER.map(function(u){
        return '<tr><td><strong>'+esc(u.ad)+'</strong></td><td>'+esc(u.kat)+'</td><td class="text-nowrap">'+mlTL(u.fiyat)+'</td><td>'+(u.slider?'<span class="badge bg-label-success">Slider\'da</span>':'<span class="badge bg-label-secondary">Yok</span>')
          +'</td><td class="text-nowrap"><button class="btn btn-sm btn-outline-primary me-1" data-duzenle="'+esc(u.id)+'">Düzenle</button><button class="btn btn-sm btn-outline-danger" data-sil="'+esc(u.id)+'">Sil</button></td></tr>';
      }).join(''):'<tr><td colspan="5" class="text-center text-muted py-4">Henüz ürün yok. Soldaki formdan ilk ürünü ekleyin.</td></tr>');
    };
    var usifirla=function(){uduz=null;$('#uForm')[0].reset();$('#ukaydet').text('Ürünü kaydet');$('#uiptal').addClass('d-none');$('#uBaslik').text('Yeni ürün');};
    uciz();
    $('#uForm').on('submit',function(e){
      e.preventDefault();
      var ad=temiz($('#ad').val()), fiyat=parseFloat($('#fiyat').val());
      if(!ad||isNaN(fiyat)||fiyat<0){bilgi('Ürün adı ve geçerli bir fiyat girin.','danger');return;}
      var oz=temiz($('#ozellikler').val()).split(/\n/).map(function(x){return x.trim();}).filter(Boolean);
      var veri={ad:ad,kat:$('#kat').val(),fiyat:fiyat,ikon:$('#ikon').val(),ozet:temiz($('#ozet').val()),aciklama:temiz($('#aciklama').val()),ozellikler:oz,slider:$('#slider').is(':checked')};
      if(uduz){var u=MAKERLAB_URUNLER.filter(function(x){return x.id===uduz;})[0]; $.extend(u,veri);}
      else{var id=slug(ad)||('urun-'+Date.now()); while(MAKERLAB_URUNLER.some(function(x){return x.id===id;}))id+='-2'; veri.id=id; MAKERLAB_URUNLER.push(veri);}
      if(kaydet('ml_urunler',MAKERLAB_URUNLER)){bilgi(uduz?'Ürün güncellendi.':'Ürün eklendi. İlgili kategori sayfasında görünür.');usifirla();uciz();}
    });
    $('#uTablo').on('click','[data-sil]',function(){
      var id=$(this).data('sil'); if(!confirm('Bu ürün silinsin mi?'))return;
      MAKERLAB_URUNLER=MAKERLAB_URUNLER.filter(function(x){return x.id!==id;}); kaydet('ml_urunler',MAKERLAB_URUNLER); bilgi('Ürün silindi.'); uciz();
    }).on('click','[data-duzenle]',function(){
      var id=$(this).data('duzenle'), u=MAKERLAB_URUNLER.filter(function(x){return x.id===id;})[0]; uduz=id;
      $('#ad').val(u.ad);$('#kat').val(u.kat);$('#fiyat').val(u.fiyat);$('#ikon').val(u.ikon);$('#ozet').val(u.ozet);$('#aciklama').val(u.aciklama);
      $('#ozellikler').val((u.ozellikler||[]).join('\n'));$('#slider').prop('checked',!!u.slider);
      $('#ukaydet').text('Değişiklikleri kaydet');$('#uiptal').removeClass('d-none');$('#uBaslik').text('Ürünü düzenle');$('#ad').focus();
    });
    $('#uiptal').on('click',usifirla);
  }

  /* ---------- SLIDER ---------- */
  if(sayfa==='slider'){
    var sciz=function(){
      var n=MAKERLAB_URUNLER.filter(function(u){return u.slider;}).length;
      $('#sSay').text(n);
      $('#sUyari').toggleClass('d-none',n>=3);
      $('#sTablo').html(MAKERLAB_URUNLER.map(function(u){
        return '<tr><td><strong>'+esc(u.ad)+'</strong><br><small class="text-muted">'+esc(u.kat)+'</small></td><td class="text-nowrap">'+mlTL(u.fiyat)+'</td><td><div class="form-check form-switch mb-0"><input class="form-check-input" type="checkbox" role="switch" id="sw-'+esc(u.id)+'" data-id="'+esc(u.id)+'"'+(u.slider?' checked':'')+'><label class="form-check-label" for="sw-'+esc(u.id)+'">Slider\'da göster</label></div></td></tr>';
      }).join(''));
    };
    sciz();
    $('#sTablo').on('change','input',function(){
      var u=MAKERLAB_URUNLER.filter(function(x){return x.id===$(this).data('id');}.bind(this))[0]; u.slider=this.checked;
      kaydet('ml_urunler',MAKERLAB_URUNLER); sciz();
    });
  }

  /* ---------- MESAJLAR ---------- */
  if(sayfa==='mesajlar'){
    var mciz=function(){
      var l=mesajlar();
      $('#mTablo').html(l.length?l.map(function(m,i){
        return '<tr><td class="text-nowrap">'+new Date(m.tarih).toLocaleString('tr-TR')+'</td><td><span class="badge bg-label-'+(m.tur==='Şikayet'?'danger':'success')+'">'+esc(m.tur)+'</span></td><td>'+esc(m.baslik)+'</td><td>'+esc(m.ad||'Belirtilmedi')+'<br><small class="text-muted">'+esc(m.eposta||'')+'</small></td>'
          +'<td class="text-nowrap"><button class="btn btn-sm btn-outline-primary me-1" data-bs-toggle="modal" data-bs-target="#mModal" data-i="'+i+'">Oku</button><button class="btn btn-sm btn-outline-danger" data-sil="'+i+'">Sil</button></td></tr>';
      }).join(''):'<tr><td colspan="5" class="text-center text-muted py-4">Mesaj kutusu boş. Sitenin İletişim sayfasından gönderilen şikayet ve öneriler burada listelenir.</td></tr>');
    };
    mciz();
    document.getElementById('mModal').addEventListener('show.bs.modal',function(e){
      var m=mesajlar()[$(e.relatedTarget).data('i')]; if(!m)return;
      $('#mBaslik').text('['+m.tur+'] '+m.baslik); $('#mKim').text((m.ad||'Belirtilmedi')+(m.eposta?' ('+m.eposta+')':'')+' · '+new Date(m.tarih).toLocaleString('tr-TR')); $('#mIcerik').text(m.icerik);
    });
    $('#mTablo').on('click','[data-sil]',function(){
      if(!confirm('Bu mesaj silinsin mi?'))return; var l=mesajlar(); l.splice(+$(this).data('sil'),1); kaydet('ml_mesajlar',l); mciz();
    });
    $('#hepsiniSil').on('click',function(){ if(confirm('Tüm mesajlar silinsin mi?')){kaydet('ml_mesajlar',[]);mciz();} });
  }
})();
