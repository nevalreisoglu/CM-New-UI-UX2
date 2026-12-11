# ECM yeni arayüz — geliştirme ekibine anlatım rehberi

Bu rehber, prototipi geliştirme ekibine anlatırken izlenecek sırayı ve her
ekranda söylenecekleri içerir. Ekran ve buton adları ekranda göründüğü gibi
İngilizce bırakıldı; gerisi sade Türkçedir.

Önerilen süre: 45–60 dakika. Sıra: neden değiştirdik → kim kullanıyor →
kampanya → journey → segment → program → sonuç ekranları → anket → yönetim →
prototipte gerçek olmayanlar → ekipten beklediğimiz cevaplar.

---

## 1. Açılış: neyi, neden değiştirdik

Söylenecek ana fikir: **veri modeline dokunmadık; kimin neyi, hangi sırayla
gördüğünü yeniden düzenledik.**

Eski ekranların sorunları:

- Kampanya tek ve uzun bir formdu; kullanılmayan alanlar da oradaydı.
- Neyin eksik olduğunu kimse söylemiyordu; yarım kampanyayı onaylayan fark
  ediyordu.
- Herkes her şeyi görüyordu; yönetici de admin ile aynı ekrana düşüyordu.
- Kampanyayı kurduktan sonra gönderim için ayrı bir "delivery" nesnesi
  aranıyordu.
- Tasarım ile metin aynı nesneydi; bir kelime değişince yeni şablon gerekiyordu.

Prototip hakkında baştan söylenecekler:

- Tek bir dosyadır, tarayıcıda açılır. **Ürün kodu değil, tasarım
  referansıdır**: ekran düzeni, akış sırası, kurallar ve metinler bağlayıcı;
  kodun yazılış şekli değil.
- Hiçbir şey kaydedilmez ve gönderilmez; sayfa yenilenince örnek veriye döner.

---

## 2. Kim kullanıyor

Sağ üstteki **Role view** seçicisini değiştirerek gösterin; menü role göre
kısalır.

| Rol | Ne yapar | Ne görür |
| --- | --- | --- |
| Marketer | Kampanya, journey, segment, anket kurar | Kurma ve izleme ekranları |
| Approver | Marketer'ın gönderdiğini inceler, onaylar | Aynı ekranlar; segment ve anket yazamaz |
| Admin | Sistemi ayarlar | Her şey, artı yönetim ekranları |
| CMO | Sonucu izler | Yalnızca Dashboard, Program, Reports, Journey Monitor |

Vurgulanacak kural: **kuran kişi etkinleştiremez.** Marketer onaya gönderir,
approver onaylar. Kampanyayı durdurmak ve journey'yi duraklatmak da yalnızca
approver ve admin'e açıktır.

---

## 3. Temel kavramlar (bir dakikada)

- **Program**: bir iş hedefi. Kampanyalar ve journey'ler onun üyesidir.
- **Campaign**: tek teklif ya da mesaj, tek kitle, tek dönem.
- **Journey**: müşterinin zaman içinde adım adım ilerlediği akış.
- **Segment**: kayıtlı kitle tanımı; bir segment grubuna aittir.
- **Template ve content ayrıdır**: template tasarımdır ve admin'e aittir;
  content o tasarıma yazılan metindir ve kampanyanın içinde yazılır.
- **Delivery ayrı bir modül değildir**; kampanyanın bir adımıdır.
- **Survey bir kampanya tipi değildir**; mesaja eklenen bir içeriktir.

---

## 4. Kampanya

En uzun bölüm budur; baştan sona yeni bir kampanya kurarak anlatın.

### 4.1 Liste

**Campaign** menüsü listeyi açar. Gösterilecekler: arama, tip ve durum
filtreleri, her satırdaki "ne kadar hazır" çubuğu.

Satırdaki işlemler: **Open**, **Results** (çalışmış kampanyanın sonuçlarına
gider) ve **More** altında Copy, Stop campaign, Delete campaign.

- Yalnızca taslak (Draft) silinebilir.
- Durdurulan kampanya yeniden başlatılmaz; kopyalanarak tekrar çalıştırılır.

### 4.2 Oluşturma ekranı

**+ New campaign** uzun bir form değil, kısa bir ekran açar.

- **Yalnızca ad zorunludur.**
- *What is it for?* (amaç) isteğe bağlıdır. Seçilen amaç, kampanya tipini ve
  kategorisini kendisi doldurur; kullanıcıya bunlar tekrar sorulmaz.
- *Campaign type* isteğe bağlıdır: Offer, Information, Loyalty, Universal.
  Amaç bir tip önerir, kullanıcı değiştirebilir.
- *How will it reach people?* isteğe bağlıdır ve hiçbir şey önceden seçili
  gelmez.

Neden böyle: önceden seçili gelen bir değer, kimsenin seçmediği bir karardır.
Bu ilke ileride iki yerde daha karşımıza çıkacak.

**Start building** taslağı oluşturur ve editörü açar.

### 4.3 Sekiz adım

`Info · Targeting · Offer · Channel & content · Communication rules ·
Schedule · Approval · Summary`

Önce iki genel kuralı söyleyin:

1. **Sıra zorunlu değildir.** Her adıma tıklanarak geçilir ve kaydetmek hiçbir
   zaman engellenmez. Çünkü kampanyanın parçalarını farklı kişiler farklı
   günlerde tamamlar.
2. **Geçerli olmayan adım yoldan kalkar.** Information kampanyasında teklif
   olmadığı için Offer adımı görünmez. Universal kampanya herkese açık olduğu
   için Targeting adımı görünmez.

Sonra adımları sırayla gezin:

| Adım | Ne yapılır | Dikkat çekilecek nokta |
| --- | --- | --- |
| Info | Ad, tarih aralığı, kontrol grubu, program, kanallar, etiketler | Kanallar üç grupta (aşağıda). Bazı alanlar admin açarsa görünür |
| Targeting | Segment ekle (Include) ya da çıkar (Exclude) | Sağda kalan müşteri sayısı canlı güncellenir |
| Offer | Teklifi elle seç ya da Next Best Offer'a bırak | Promo code yalnızca elle seçimde vardır |
| Channel & content | Her kanal için bir kart: şablon seç, metni yaz | Yazarken yanda canlı önizleme |
| Communication rules | Standart kuralları uygula ya da bu kampanya için özelleştir | Hiçbiri önceden seçili değil; kullanıcı seçmek zorunda |
| Schedule | Hemen gönder ya da zamanla | Hiçbiri önceden seçili değil. Yanda gönderim takvimi var |
| Approval | Onaylayanı seç, onaya gönder | Kimin ne zaman ne yaptığı altında listelenir |
| Summary | Kampanyanın tamamı tek sayfada | En üstte eksikler listesi |

### 4.4 Kanalların üç türü

Bu ayrım geliştirme için önemlidir, çünkü her türün davranışı farklıdır.

| Tür | Kanallar | Nasıl çalışır |
| --- | --- | --- |
| **Push** — biz göndeririz | SMS, MMS, e-posta, WhatsApp, mobil ve web push | Zamanlama (Schedule) bunlara uygulanır |
| **Pull** — müşteri geldiğinde gösterilir | Telemarketing, uygulama içi kart, self-care banner, chatbot | Gönderim yoktur; kampanya süresince gösterilir. Aynı yere birden çok kampanya adaysa **Priority** belirler |
| **Action** — müşteri adına yapılır | Order | Mesaj yoktur. Bir ürün ve bir indirim seçilir; sipariş kampanyanın zamanında verilir |

Bir kampanya üç türü birlikte kullanabilir.

### 4.5 Promo code

Offer adımında, yalnızca teklif elle seçildiyse görünür. (Next Best Offer'da
her müşteriye farklı teklif gittiği için tek bir kod anlamlı olmaz.)

Üç tür vardır:

- **Personal**: her müşteriye ayrı, tek kullanımlık kod; bir kod havuzundan
  gelir. Havuzdaki kod sayısı kitleden azsa ekran uyarır.
- **Generic**: bütün kitleye tek kod. Kodun bir kullanım limiti vardır.
  **Quantity** alanı bu kampanyanın koddan kaç adet kullanacağını söyler.
- **Hybrid**: tek kampanya kodu, arkasında kişisel kod havuzu.

Kod elle yazılmaz; tanımlı kodlardan seçilir.

### 4.6 "Ne eksik?" — Ready to submit

Eski üründe olmayan en önemli yenilik budur.

Ekran, kampanyayı kuranın tamamlaması gereken altı şeyi sayar:

1. Ad, tarih aralığı ve en az bir kanal
2. İçinde müşteri kalan bir hedef kitle
3. Bir teklif (ya da Next Best Offer)
4. Her kanalın zorunlu metinleri
5. İletişim kuralları için yapılmış bir seçim
6. Zamanlama için yapılmış bir seçim

Söylenecekler:

- Bu sayım **tavsiyedir, engel değildir**. Kullanıcı eksikle de adım
  değiştirebilir ve kaydedebilir.
- Adım kalkınca sayı da düşer: Information ve Universal kampanyada altı değil
  beş kalem vardır.
- **Onay bu listede yoktur**, çünkü onu marketer tamamlayamaz. Onay bir
  durumdur: gönderilmedi, bekliyor, onaylandı, reddedildi.
- Eksikler üç yerde görünür: üstteki adım çubuğunun renklerinde, adımın
  üzerine gelince çıkan açıklamada ve Summary'nin başındaki listede.
- Adım çubuğunun renkleri: yeşil = tamam, turuncu = şu an buradasın, sarı =
  bakıldı ama eksik, gri = başlanmadı.
- Eksik varken **Submit for approval** göndermez; eksik listesini açar ve her
  satır ilgili alana götürür.

### 4.7 Kampanyanın durumları

Tahtaya çizilebilecek hali:

```
Draft ──onaya gönder──▶ Pending approval ──onayla──▶ Active
  ▲                          │                         │
  └────────reddet────────────┘                         ├─ durdur ──▶ Stopped
                                                       └─ bitiş tarihi ──▶ Expired
```

Ek kurallar:

- Başlangıç tarihi ileride olan onaylı kampanya **Waiting for start date**
  durumunda bekler, o gün Active olur.
- Reddedilen kampanya, approver'ın notuyla Draft'a döner.
- Admin, onaya göndermeden doğrudan etkinleştirebilir.
- Stopped ve Expired son durumlardır.

### 4.8 Send test

Editörün başlığındaki **Send test**, kampanyanın tek bir test alıcısına nasıl
göründüğünü dört yüzeyde yan yana gösterir: telefon mesajları, bildirim ve
uygulama, e-posta kutusu, web sitesi. Alıcıyı değiştirince isim, paket ve dil
de değişir; kişiselleştirmeyi göstermenin en kolay yolu budur.

---

## 5. Journey

Söylenecek ana fikir: **kampanya ile journey eşit düzeyde iki nesnedir ve aynı
şekilde başlar.**

### 5.1 Liste ve oluşturma

- **Journey Builder** menüsü, kampanyadaki gibi bir liste açar: arama, durum
  filtreleri, satırda doğrulama çubuğu.
- **+ New journey**, kampanyadakiyle aynı kısa oluşturma ekranını açar: ad ve
  journey'yi neyin başlattığı. Üç seçenek vardır:
  - bir olay olduğunda (örneğin bakiye azaldı),
  - müşteri bir segmente girdiğinde,
  - bir takvime göre.
- **Start building** taslağı oluşturur ve giriş adımı yerleştirilmiş tuvali
  açar.

### 5.2 Tuval

Soldaki paletten adım sürüklenir, adımlar çizgiyle bağlanır, adıma tıklanınca
sağda ayarları açılır.

Adım tipleri: giriş, gönderim (delivery), zamanlayıcı, olay bekleme, koşul,
teklif, Next Best Offer, paralel, dış servis çağrısı, çıkış.

Vurgulanacaklar:

- Gönderim adımının kanalı ve metni **adımın içinde** yazılır.
- Olay bekleme adımından iki yol çıkar: olay geldi / süre doldu.
- Yeniden giriş ve hedef ayarları giriş adımındadır.

### 5.3 Müşteri ne zaman içeri alınmaz

- Müşteri journey'de hâlâ aktifse.
- Son girişinden bu yana tanımlı bekleme süresi dolmamışsa.

Bu durumlarda olay "reddedildi" olarak kaydedilir ve Journey Monitor'de
görünür. Taslak durumundaki journey olayları hiç dikkate almaz.

### 5.4 Doğrulama ve etkinleştirme

**Validate** beş şeyi kontrol eder:

1. Girişin bir kitlesi ya da olayı var mı
2. Her yol bir çıkışla bitiyor mu
3. Her adıma girişten ulaşılabiliyor mu
4. Her gönderim adımının metni var mı
5. Bağlı teklifler aktif mi

Journey'lerde **onay adımı yoktur**; Activate doğrudan etkinleştirir.

Durumlar: `Draft → Active ⇄ Paused → Ended`. Aktif bir journey değiştirilip
yeniden etkinleştirilince sürüm numarası artar.

### 5.5 Journey Monitor

Müşteri bazında durumu gösterir: kimler içeride, kim hangi adımda, kaç gönderim
yapıldı, kaç kişi hedefe ulaştı, hangi olaylar reddedildi.

Uyarı: Builder ve Monitor'deki *Send event* ve *Advance 1 day* düğmeleri
yalnızca gösterim içindir. Üründe saat gerçektir ve olaylar sistemlerden gelir.

---

## 6. Segment

### 6.1 Liste ve gruplar

Segments ekranında iki sekme vardır: **Segments** ve **Groups**. Grup, segmentin
kurulduğu yerde oluşturulur; bunun için admin'e ya da başka bir sayfaya
gitmek gerekmez. Yalnızca boş grup silinebilir.

### 6.2 Editör

İki kolon: solda tanım, sağda kitle. Sağ taraf filtre değiştikçe canlı
güncellenir: müşteri sayısı, dağılım grafikleri, kanal bazında ulaşılabilirlik.

Kitle üç yoldan tanımlanır: filtrelerle, dosya yükleyerek ya da SQL ile.

### 6.3 Filtre kurucu

Geliştirme ekibinin ekranındaki yapıyla aynıdır:

- Her satır bir koşuldur: *kolon · operatör · değer*.
- Koşullar **AND / OR** ile birleşir; **NOT** uymayanları seçer.
- **+ Add group** ile iç içe grup açılır. Örnek: *ön ödemeli VE (Kyiv VEYA
  Odesa)*. Gruplar iki seviye iç içe girebilir.
- Satır sürüklenerek taşınır, kopyalanır, silinir.
- Admin'in "kategori" olarak işaretlediği kolonda değer elle yazılmaz,
  listeden seçilir.

**✦ Assistant**: kitle bir cümleyle anlatılır, ekran bunu filtrelere çevirir.
Kullanıcı her filtreyi görür ve düzeltir; kara kutu değildir.

### 6.4 Hariç tutma listeleri

Bir segment hariç tutma listesi olarak işaretlenebilir ve hangi kanallarda
geçerli olacağı seçilir. **Kanal bazlıdır**: SMS için hariç tutulan müşteri
e-posta kampanyasından düşmez.

---

## 7. Program

Program bir klasör değildir; bir hedefi, dönemi, sahibi ve müşteri başına
temas sınırı olan iş girişimidir.

Dört sekme: **Overview** (hedefe ne kadar yaklaşıldı), **Timeline** (üyelerin
zaman çizelgesi), **Members** (kampanya ve journey ekleme), **Settings**.

---

## 8. Sonuçlar nerede görülür

Üç ekran, üç farklı soru:

| Ekran | Hangi soruya cevap verir |
| --- | --- |
| **Dashboard** | "Genel durum ne?" — role göre değişen özet |
| **Reports** | "Toplamda ne oldu?" — grafik ağırlıklı |
| **Operation analysis** | "Tam olarak ne gitti, kime gitmedi, neden?" — satır satır |

Dashboard için söylenecekler:

- Yönetici görünümünde yalnızca iş sonucu vardır: kampanya sayısı, dönüşen
  müşteri, gelir, ROI, kampanyalar sayesinde kazanılan ek dönüşüm.
- Marketer görünümünde kendi işinin durumu vardır: benden bekleyenler, onay
  bekleyenler, bu hafta çıkacaklar.
- Delivered / Opened / Clicked toplamları üst şeritte **yoktur**; bütün
  kampanyalar toplanınca anlamsızdır. Kampanya bazında tabloda dururlar.
- Bu bir BI aracı değildir: paneller sabit bir kümeden gelir, panel
  tasarlayıcı yoktur.

Operation analysis için söylenecekler:

- Mevcut üründeki beş rapor ekranının (Delivery, Elimination, Promotion,
  Active Promotions, Survey Result) yerini tek ekran alır.
- Üstte tek bir filtre çubuğu, altında dört sekme vardır.
- Teknik ID'ler varsayılan olarak gizlidir, tek tıkla açılır.
- Alıcı e-postası ve telefonu maskelidir; yalnızca admin açabilir.
- Kampanyadaki **Results** düğmesi bu ekranı o kampanyaya filtreli açar.

---

## 9. Anket

- Anket ayrı bir kampanya akışı değildir. Kampanyanın kanal kartında ya da
  journey'nin gönderim adımında **Attach survey** ile mesaja eklenir.
- Gönderilen kanallarda (SMS, e-posta, push) metne kişiye özel bir anket
  bağlantısı konur.
- Gösterilen kanallarda (uygulama, self-care, chatbot) sorular kartın içinde
  çıkar.
- Surveys ekranı anket ekibinin kendi tasarımıdır ve olduğu gibi yerleştirildi.

---

## 10. Yönetim ekranları

Yalnızca admin görür. Kısa geçin:

- **Templates**: kanal başına tasarımlar. Metin burada değil, kampanyadadır.
- **Parameters**: kampanya formunda hangi alanların görüneceği, iletişim
  kurallarının varsayılanları, kanal ve gönderici ayarları.
- **Datamart**: hangi veri var, ne kadar güncel, kolonlar ne anlama geliyor,
  hangi segmentler kullanıyor.
- **Decision API**: kanalların teklif sormak için çağırdığı uç noktalar.

---

## 11. Prototipte gerçek olmayanlar

Ekibin yanlış anlamaması için açıkça söyleyin:

- Veri kaydedilmez; 30 müşterilik örnek veriyle çalışır.
- Dashboard ve Reports'taki büyük rakamlar örnek verinin çarpılmış halidir.
- Gelir ve ROI gerçek faturalama verisinden değil, basit bir hesaptan gelir.
- Send test ekrana çizer, göndermez.
- Segment asistanı gerçek bir dil modeli değil, basit bir örnektir.
- Next Best Offer örnek veriden seçim yapar.
- Promo kodları ve havuz sayıları örnektir.
- Journey'de zaman elle ilerletilir.
- Excel export ve Reports'taki birkaç düğme pasiftir.
- Bütün isimler, numaralar ve adresler uydurmadır.

---

## 12. Ekipten beklediğimiz cevaplar

Toplantının sonunda sorulacaklar:

1. Generic promo code'daki **Quantity** tam olarak neyi ifade ediyor?
   (Biz "kampanyanın koddan kullanacağı adet" olarak varsaydık.)
2. Promo code'da **Valid until** alanı kalmalı mı? (Ekibin ekranında yok.)
3. **Universal** kampanya tanımımız doğru mu: hedefleme yok, herkese açık?
4. Segment grupları artık Segments ekranında oluşturuluyor. Parameters'taki
   kopyası kalsın mı?
5. Anket sonuçları iki yerde görünüyor (anketin kendi ekranı ve Operation
   analysis). Hangisi esas olmalı?

---

## Ek: daha fazla ayrıntı için

- Ekran ekran kullanım: `docs/user-manual.md`
- Her kararın gerekçesi: `docs/decisions.md`
- Sürüm geçmişi: `CHANGELOG.md`
