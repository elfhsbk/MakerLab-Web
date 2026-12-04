/* MakerLab veri katmanı: sunucu kodu yok. Admin paneli aynı anahtarlarla localStorage'a yazar. */

var MAKERLAB_URUNLER = [
  {
    id: "esp32-baslangic",
    ad: "ESP32 Başlangıç Kiti",
    kat: "Hazır Proje Kitleri",
    fiyat: 749,
    ikon: "fa-wifi",
    slider: true,
    gorsel: "assets/images/urunler/esp32-baslangic.jpg",
    ozet: "Wi-Fi ve Bluetooth'lu ilk IoT projeniz için eksiksiz set.",
    aciklama: "ESP32 DevKit kartı, 0.96\" OLED ekran, DHT11 sensörü, breadboard ve jumper kablolarla gelir. Hava istasyonu ve akıllı priz gibi 8 örnek proje anlatımı pakete dahildir.",
    ozellikler: ["ESP32 DevKit kartı", "0.96\" I2C OLED ekran", "DHT11 sıcaklık/nem sensörü", "Breadboard ve jumper kablo seti", "8 proje anlatımı (PDF)"]
  },
  {
    id: "lojik-devre",
    ad: "Lojik Devre Seti",
    kat: "Entegreler",
    fiyat: 329,
    ikon: "fa-microchip",
    slider: true,
    gorsel: "assets/images/urunler/lojik-devre.jpg",
    ozet: "7400 serisi kapılar, 555 timer ve sayıcı entegreleri.",
    aciklama: "Sayısal elektronik derslerindeki deneylerin tamamını breadboard üzerinde kurmanız için seçilmiş 74LS entegreleri, LED'ler ve dirençler.",
    ozellikler: ["74LS00, 02, 04, 08, 32, 74", "NE555 timer x3", "JK flip-flop ve sayıcı", "LED ve direnç paketi", "Deney föyü (PDF)"]
  },
  {
    id: "robotik-set",
    ad: "Arduino Robotik Set",
    kat: "Hazır Proje Kitleri",
    fiyat: 1190,
    ikon: "fa-cogs",
    slider: true,
    gorsel: "assets/images/urunler/robotik-set.jpg",
    ozet: "Çizgi izleyen ve engel aşan robot platformu.",
    aciklama: "Şase, iki DC motor, L298N sürücü, HC-SR04 mesafe sensörü ve çizgi sensörü ile iki farklı robotu aynı setle yapabilirsiniz.",
    ozellikler: ["Şase ve 2 DC motor", "L298N motor sürücü", "HC-SR04 ultrasonik sensör", "IR çizgi sensörü x3", "Adım adım montaj kılavuzu"]
  },
  {
    id: "sensor-seti",
    ad: "Sensör Modülü Seti",
    kat: "Sensörler ve Modüller",
    fiyat: 459,
    ikon: "fa-thermometer-half",
    slider: true,
    gorsel: "assets/images/urunler/sensor-seti.jpg",
    ozet: "Mesafe, sıcaklık, nem, ışık ve hareket sensörleri.",
    aciklama: "37 sensörün en çok kullanılan 12 tanesi tek kutuda. Her modül için pin bağlantı şeması ve örnek kod bağlantısı verilir.",
    ozellikler: ["DHT22, HC-SR04, PIR, LDR", "BMP280 basınç sensörü", "3.3 V / 5 V uyumlu", "Pin bağlantı şemaları", "Kalıcı saklama kutusu"]
  },
  {
    id: "esp32-devkit",
    ad: "ESP32 DevKit V1",
    kat: "ESP32 ve Mikrodenetleyiciler",
    fiyat: 289,
    ikon: "fa-microchip",
    gorsel: "assets/images/urunler/esp32-devkit.jpg",
    ozet: "30 pinli, Wi-Fi ve Bluetooth destekli geliştirme kartı.",
    aciklama: "Çift çekirdekli ESP32-WROOM-32 modülü taşıyan, breadboard'a uygun geliştirme kartı. Arduino IDE, MicroPython ve ESP-IDF ile programlanır.",
    ozellikler: ["240 MHz çift çekirdek", "Wi-Fi + Bluetooth 4.2", "30 pin, 3.3 V mantık", "USB-C programlama", "Arduino IDE uyumlu"]
  },
  {
    id: "esp32-s3",
    ad: "ESP32-S3 Geliştirme Kartı",
    kat: "ESP32 ve Mikrodenetleyiciler",
    fiyat: 449,
    ikon: "fa-bolt",
    gorsel: "assets/images/urunler/esp32-s3.jpg",
    ozet: "TinyML ve kamera projeleri için yapay zeka komutlu kart.",
    aciklama: "Vektör komutlarıyla sinir ağı çıkarımını hızlandıran ESP32-S3 kartı. Kamera ve ekran arayüzleri sayesinde görüntü işleme projeleri için uygundur.",
    ozellikler: ["Çift çekirdek 240 MHz", "8 MB PSRAM", "Kamera arayüzü", "Yerleşik USB OTG", "TinyML desteği"]
  },
  {
    id: "arduino-uno",
    ad: "Arduino Uno R3 (uyumlu)",
    kat: "ESP32 ve Mikrodenetleyiciler",
    fiyat: 219,
    ikon: "fa-cube",
    gorsel: "assets/images/urunler/arduino-uno.jpg",
    ozet: "Öğrenmeye başlamak için en yaygın mikrodenetleyici kartı.",
    aciklama: "ATmega328P tabanlı Uno uyumlu kart. Eğitim kitlerinin ve çoğu robotik projenin standart kartıdır.",
    ozellikler: ["ATmega328P, 16 MHz", "14 dijital, 6 analog pin", "USB-B bağlantı", "5 V mantık seviyesi", "Shield uyumlu"]
  },
  {
    id: "hcsr04",
    ad: "HC-SR04 Ultrasonik Mesafe Sensörü",
    kat: "Sensörler ve Modüller",
    fiyat: 49,
    ikon: "fa-arrows-h",
    gorsel: "assets/images/urunler/hcsr04.jpg",
    ozet: "2 cm ile 400 cm arası mesafe ölçer.",
    aciklama: "Engel algılama ve seviye ölçümü projelerinde kullanılan ultrasonik sensör. Trig ve Echo olmak üzere iki sinyal pini vardır.",
    ozellikler: ["Ölçüm aralığı 2-400 cm", "5 V çalışma gerilimi", "Trig/Echo arayüzü", "3 mm hassasiyet", "15° ölçüm açısı"]
  },
  {
    id: "dht22",
    ad: "DHT22 Sıcaklık ve Nem Sensörü",
    kat: "Sensörler ve Modüller",
    fiyat: 89,
    ikon: "fa-tint",
    gorsel: "assets/images/urunler/dht22.jpg",
    ozet: "Dijital çıkışlı, hassas sıcaklık ve nem sensörü.",
    aciklama: "Hava istasyonu ve sera otomasyonu projeleri için DHT11'e göre daha geniş aralıklı ve daha hassas sensör.",
    ozellikler: ["-40 / +80 °C aralığı", "%0-100 nem ölçümü", "±0.5 °C hassasiyet", "Tek hat dijital çıkış", "3.3-5 V çalışma"]
  },
  {
    id: "ne555",
    ad: "NE555 Timer Entegresi (10'lu)",
    kat: "Entegreler",
    fiyat: 59,
    ikon: "fa-clock-o",
    gorsel: "assets/images/urunler/ne555.jpg",
    ozet: "Zamanlayıcı ve osilatör devreleri için klasik entegre.",
    aciklama: "Monostable, astable ve bistable çalışma modlarıyla LED yakıp söndürmeden PWM üretimine kadar birçok devrede kullanılır.",
    ozellikler: ["DIP-8 kılıf", "4.5-16 V çalışma aralığı", "200 mA çıkış akımı", "10 adetlik paket", "Devre şeması kartı"]
  },
  {
    id: "l293d",
    ad: "L293D Motor Sürücü Entegresi",
    kat: "Entegreler",
    fiyat: 79,
    ikon: "fa-random",
    gorsel: "assets/images/urunler/l293d.jpg",
    ozet: "İki DC motoru çift yönlü sürebilen H-köprü entegresi.",
    aciklama: "Mikrodenetleyici pinleriyle küçük DC motorları ve step motorları yönetmenizi sağlayan, dahili koruma diyotlu sürücü.",
    ozellikler: ["Çift H-köprü", "600 mA kanal başına", "4.5-36 V motor gerilimi", "Dahili koruma diyotları", "DIP-16 kılıf"]
  }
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
   icerik:"74LS serisi AND, OR, NOT kapıları ile JK flip-flop ve sayıcı entegrelerimizin stokları yenilendi.", dosyalar:[]},
  {id:6, baslik:"Arduino ile robotik atölyesi sonuçlandı", tarih:"2026-10-18", ozet:"24 katılımcı kendi çizgi izleyen robotunu yaptı.",
   icerik:"İki günlük atölyede katılımcılar şase montajından sensör kalibrasyonuna kadar tüm adımları uyguladı. Atölye fotoğrafları ekte.",
   dosyalar:[{tip:"resim",ad:"robotik-atolye.jpg"}]},
  {id:7, baslik:"Yeni ürün: DHT22 sıcaklık ve nem sensörü", tarih:"2026-09-30", ozet:"Hava istasyonu projeleri için hassas sensör stokta.",
   icerik:"DHT11'e göre daha geniş ölçüm aralığı ve daha yüksek hassasiyete sahip DHT22 sensörü mağazamıza eklendi.", dosyalar:[]},
  {id:8, baslik:"Eğitim laboratuvarımız açıldı", tarih:"2026-09-12", ozet:"Uygulamalı elektronik eğitimleri başlıyor.",
   icerik:"Yeni eğitim laboratuvarımızda lehim, Arduino ve ESP32 atölyeleri düzenli olarak yapılacak. Takvim için duyuruları takip edin.",
   dosyalar:[{tip:"pdf",ad:"Egitim_Takvimi.pdf"}]}
];
(function(){ try{
  var u=localStorage.getItem('ml_urunler'), d=localStorage.getItem('ml_duyurular');
  if(u) MAKERLAB_URUNLER=JSON.parse(u); if(d) MAKERLAB_DUYURULAR=JSON.parse(d);
}catch(e){} })();
function mlTL(n){return n.toLocaleString('tr-TR')+' ₺';}
function mlTarih(s){return new Date(s).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});}

function mlChip(ad){return '<svg viewBox="0 0 200 200" role="img" aria-label="'+ad+' çizimi"><g stroke="#F2C230" stroke-width="6">'
 +[40,70,100,130,160].map(function(p){return '<line x1="'+p+'" y1="14" x2="'+p+'" y2="40"/><line x1="'+p+'" y1="160" x2="'+p+'" y2="186"/><line x1="14" y1="'+p+'" x2="40" y2="'+p+'"/><line x1="160" y1="'+p+'" x2="186" y2="'+p+'"/>';}).join('')
 +'</g><rect x="40" y="40" width="120" height="120" rx="6" fill="#12503d" stroke="#F2C230" stroke-width="3"/><circle cx="56" cy="56" r="5" fill="#F2C230"/><text x="100" y="106" text-anchor="middle" fill="#fff" font-family="Space Grotesk" font-size="14" font-weight="700">'+ad.split(' ')[0]+'</text></svg>';}