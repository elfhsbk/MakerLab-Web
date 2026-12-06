$(function(){
  var U=MAKERLAB_URUNLER;

  function sepetSayacGuncelle() {
  var sepet = [];

  try {
    sepet = JSON.parse(localStorage.getItem('ml_sepet') || '[]');
  } catch(e) {
    sepet = [];
  }

  var toplam = sepet.reduce(function(sayi, urun) {
    return sayi + (parseInt(urun.adet, 10) || 0);
  }, 0);

  $('.sepet-sayac').text(toplam);
}

sepetSayacGuncelle();
  
  function kart(u) {
    return '<div class="col-lg-4 col-md-6 mb-4">' +
      '<a class="ml-card" href="urun-detay.html?id=' + u.id + '">' +
        '<img class="ml-card-img" src="' + (u.gorsel || '') + '" alt="' + u.ad + '">' +
        '<h4>' + u.ad + '</h4>' +
        '<div class="kat">' + u.ozet + '</div>' +
        '<div class="p">' + mlTL(u.fiyat) + '</div>' +
      '</a>' +
    '</div>';
  }


  var kat=$('body').data('kat');
  if(kat){
    var temel=U.filter(function(u){return u.kat===kat;});
    var ciz=function(){
      var q=$('#ara').val().toLowerCase(), s=$('#sirala').val();
      var l=temel.filter(function(u){return (u.ad+' '+u.ozet).toLowerCase().indexOf(q)>-1;});
      if(s==='art') l.sort(function(a,b){return a.fiyat-b.fiyat;});
      if(s==='azl') l.sort(function(a,b){return b.fiyat-a.fiyat;});
      $('#liste').html(l.length?l.map(kart).join(''):'<div class="col-12"><p>Aramanızla eşleşen ürün yok. Arama kutusunu temizleyin.</p></div>');
      $('#sayi').text(l.length+' ürün');
    };
    $('#ara,#sirala').on('input change',ciz); ciz();
  }

  if($('#detay').length){
    var id=new URLSearchParams(location.search).get('id');
    var u=U.filter(function(x){return x.id===id;})[0];
    if(!u){ $('#detay').html('<p>Bu ürün bulunamadı. <a href="urunler-kitler.html">Ürünlere dön</a></p>'); return; }
    document.title=u.ad+' - MakerLab';
    
    var paneller = {
      urun: '<div class="ml-urun-detay-gorsel">' +
        '<img src="' + (u.gorsel || '') + '" alt="' + u.ad + '">' +
        '</div>',

      kutu: '<ul class="ml-kutu">' +
        u.ozellikler.map(function(o) {
          return '<li><i class="fa fa-check" aria-hidden="true"></i> ' + o + '</li>';
        }).join('') +
        '</ul>'
    };

    var goster=function(k){ $('#sahne').html(paneller[k]); $('.ml-thumb').attr('aria-pressed','false').filter('[data-k="'+k+'"]').attr('aria-pressed','true'); };
    $('#detay').html(
      '<div class="col-lg-7"><div class="ml-stage" id="sahne" aria-live="polite"></div>'
      +'<div class="ml-thumbs"><button type="button" class="ml-thumb" data-k="urun">Ürün çizimi</button><button type="button" class="ml-thumb" data-k="kutu">Kutu içeriği</button></div></div>'
      +'<div class="col-lg-5"><div class="ml-kat">'+u.kat+'</div><h2 class="ml-d-baslik">'+u.ad+'</h2>'
      +'<div class="ml-d-fiyat">'+mlTL(u.fiyat)+'</div><p>'+u.aciklama+'</p>'
      +'<h3 class="ml-alt">Özellikler</h3><ul class="ml-ozellik">'+u.ozellikler.map(function(o){return '<li>'+o+'</li>';}).join('')+'</ul>'
      +'<div class="ml-adet"><label for="adet">Adet</label><button type="button" id="eksi" aria-label="Azalt">−</button><input type="number" id="adet" min="1" value="1"><button type="button" id="arti" aria-label="Artır">+</button></div>'
      +'<div class="ml-toplam">Toplam: <strong id="toplam">'+mlTL(u.fiyat)+'</strong></div>'
      +'<button type="button" class="ml-btn" id="sepeteEkle">Sepete ekle</button><p id="sepetMesaj" role="status" class="ml-mesaj"></p></div>');
    goster('urun');
    $('#detay').on('click','.ml-thumb',function(){goster($(this).data('k'));});
    var topla=function(){var n=Math.max(1,parseInt($('#adet').val(),10)||1);$('#adet').val(n);$('#toplam').text(mlTL(n*u.fiyat));return n;};
    $('#detay').on('click','#eksi',function(){$('#adet').val((parseInt($('#adet').val(),10)||1)-1);topla();})
      .on('click','#arti',function(){$('#adet').val((parseInt($('#adet').val(),10)||1)+1);topla();})
      .on('change','#adet',topla)
      .on('click','#sepeteEkle',function(){
        var n=topla(), sepet=[]; try{sepet=JSON.parse(localStorage.getItem('ml_sepet')||'[]');}catch(e){}
        var var_=sepet.filter(function(x){return x.id===u.id;})[0]; if(var_) var_.adet+=n; else sepet.push({id:u.id,adet:n});
        try{localStorage.setItem('ml_sepet',JSON.stringify(sepet));}catch(e){}
        sepetSayacGuncelle();
        $('#sepetMesaj').text(n+' adet '+u.ad+' sepete eklendi.');
      });
    var benzer=U.filter(function(x){return x.kat===u.kat&&x.id!==u.id;}).slice(0,3);
    $('#benzer').html(benzer.map(kart).join(''));
    if(!benzer.length) $('#benzerBaslik').hide();
  }


  // TÜM ÜRÜNLERDE GENEL ARAMA
  if($('#genelListe').length){
    var genelCiz=function(){
      var q=$('#genelAra').val().toLocaleLowerCase('tr-TR').trim();
      var k=$('#genelKat').val();
      var s=$('#genelSirala').val();

      var l=U.filter(function(u){
        var metin=[
          u.ad,
          u.ozet,
          u.aciklama,
          u.kat,
          (u.ozellikler||[]).join(' ')
        ].join(' ').toLocaleLowerCase('tr-TR');

        return metin.indexOf(q)>-1 && (!k || u.kat===k);
      });

      if(s==='art') l.sort(function(a,b){return a.fiyat-b.fiyat;});
      if(s==='azl') l.sort(function(a,b){return b.fiyat-a.fiyat;});

      $('#genelListe').html(
        l.length
          ? l.map(kart).join('')
          : '<div class="col-12"><p>Aramanızla eşleşen ürün bulunamadı.</p></div>'
      );

      $('#genelSayi').text(l.length+' ürün bulundu');
    };

    $('#genelAra,#genelKat,#genelSirala').on('input change',genelCiz);
    genelCiz();
  }

});