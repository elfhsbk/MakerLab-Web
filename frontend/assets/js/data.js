/* MakerLab veri katmanı: sunucu kodu yok. Admin paneli aynı anahtarlarla localStorage'a yazar. */
var MAKERLAB_URUNLER = [
  {id:"esp32-baslangic", ad:"ESP32 Başlangıç Kiti", kat:"Hazır Proje Kitleri", fiyat:749, ikon:"fa-wifi",
   ozet:"Wi-Fi ve Bluetooth'lu ilk IoT projeniz için eksiksiz set.",
   aciklama:"ESP32 DevKit kartı, 0.96\" OLED ekran, DHT11 sensörü, breadboard ve jumper kablolarla gelir. Hava istasyonu ve akıllı priz gibi 8 örnek proje anlatımı pakete dahildir.",
   ozellikler:["Çift çekirdek 240 MHz","Wi-Fi + Bluetooth 4.2","OLED I2C ekran","DHT11 sıcaklık/nem sensörü","Arduino IDE ve MicroPython uyumlu"]},
  {id:"lojik-devre", ad:"Lojik Devre Seti", kat:"Entegreler", fiyat:329, ikon:"fa-microchip",
   ozet:"7400 serisi kapılar, 555 timer ve sayıcı entegreleri.",
   aciklama:"Sayısal elektronik derslerindeki deneylerin tamamını breadboard üzerinde kurmanız için seçilmiş 74LS entegreleri, LED'ler ve dirençler.",
   ozellikler:["74LS00, 02, 04, 08, 32, 74","NE555 timer x3","JK flip-flop ve sayıcı","LED ve direnç paketi","Deney föyü (PDF)"]},
  {id:"robotik-set", ad:"Arduino Robotik Set", kat:"Hazır Proje Kitleri", fiyat:1190, ikon:"fa-cogs",
   ozet:"Çizgi izleyen ve engel aşan robot platformu.",
   aciklama:"Şase, iki DC motor, L298N sürücü, HC-SR04 mesafe sensörü ve çizgi sensörü ile iki farklı robotu aynı setle yapabilirsiniz.",
   ozellikler:["L298N motor sürücü","HC-SR04 ultrasonik sensör","IR çizgi sensörü x3","Akülü güç yuvası","Adım adım montaj kılavuzu"]},
  {id:"sensor-seti", ad:"Sensör Modülü Seti", kat:"Sensörler ve Modüller", fiyat:459, ikon:"fa-thermometer-half",
   ozet:"Mesafe, sıcaklık, nem, ışık ve hareket sensörleri.",
   aciklama:"37 sensörün en çok kullanılan 12 tanesi tek kutuda. Her modül için pin bağlantı şeması ve örnek kod bağlantısı verilir.",
   ozellikler:["DHT22, HC-SR04, PIR, LDR","BMP280 basınç sensörü","3.3 V / 5 V uyumlu","Pin bağlantı şemaları","Kalıcı saklama kutusu"]}
];
var MAKERLAB_DUYURULAR = [
  {id:1, baslik:"ESP32-S3 modülleri stokta", tarih:"2026-11-28", ozet:"TinyML destekli yeni nesil modüller satışta.",
   icerik:"Çift çekirdekli ESP32-S3 modüllerimiz stoklarımıza eklendi. Yapay zeka ve görüntü işleme projeleriniz için kamera destekli sürümleri de bulabilirsiniz.",
   dosyalar:[{tip:"resim",ad:"esp32-s3.jpg"},{tip:"pdf",ad:"ESP32_Datasheet.pdf"}]},
  {id:2, baslik:"Hafta sonu lehim atölyesi", tarih:"2026-11-25", ozet:"Uygulamalı devre kurulumu eğitimi için kayıtlar başladı.",
   icerik:"Cumartesi 10:00-16:00 arasında lehimleme ve prototipleme atölyesi yapılacak. Kontenjan 15 kişidir; başvuru formunu doldurup bize iletin.",
   dosyalar:[{tip:"word",ad:"Basvuru_Formu.docx"}]},
  {id:3, baslik:"Kış indirimi başladı", tarih:"2026-11-20", ozet:"Sensör kitlerinde ve modüllerde %20 indirim.",
   icerik:"Sepette %20 indirim otomatik uygulanır. DHT11, HC-SR04 ve PIR gibi temel sensör kitlerinde, 31 Aralık'a kadar geçerlidir.", dosyalar:[]},
  {id:4, baslik:"TÜBİTAK 4006 proje rehberi", tarih:"2026-11-12", ozet:"Lise öğrencileri için proje fikirleri rehberi yayınlandı.",
   icerik:"Bilim fuarı başvurularında kullanabileceğiniz 20 proje fikrini ve malzeme listelerini rehberde bulabilirsiniz.",
   dosyalar:[{tip:"pdf",ad:"Proje_Rehberi.pdf"}]},
  {id:5, baslik:"7400 serisi entegre stokları yenilendi", tarih:"2026-11-05", ozet:"Kapı ve sayıcı entegreleri yeniden stokta.",
   icerik:"74LS serisi AND, OR, NOT kapıları ile JK flip-flop ve sayıcı entegrelerimizin stokları yenilendi.", dosyalar:[]}
];
(function(){ try{
  var u=localStorage.getItem('ml_urunler'), d=localStorage.getItem('ml_duyurular');
  if(u) MAKERLAB_URUNLER=JSON.parse(u); if(d) MAKERLAB_DUYURULAR=JSON.parse(d);
}catch(e){} })();
function mlTL(n){return n.toLocaleString('tr-TR')+' ₺';}
function mlTarih(s){return new Date(s).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});}