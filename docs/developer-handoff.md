# ECM yeni arayüz — geliştirici anlatım dokümanı

Bu doküman, `index.html` prototipini geliştirme ekibine anlatmak için yazıldı.
Ekranların ne yaptığını, akışların hangi sırayla ve hangi kurallarla
ilerlediğini ve prototipte neyin gerçek, neyin temsili olduğunu anlatır.

Ekran, alan ve buton adları arayüzde göründüğü gibi İngilizce bırakıldı.
Parantez içindeki kodlar (C17, J1, S5 …) `docs/decisions.md` dosyasındaki karar
numaralarıdır; her kuralın gerekçesi orada yazılıdır.

İlgili dosyalar:

- `docs/decisions.md` — bütün ürün kararları ve nedenleri
- `docs/user-manual.md` — ekran ekran kullanım kılavuzu
- `docs/product-description.md` — modül modül ürün tanımı
- `CHANGELOG.md` — sürüm geçmişi

---

## 1. Prototip nedir, nasıl okunmalı

- Tek dosyadır: `index.html` (HTML + CSS + sade JavaScript). Kurulum, sunucu
  ve giriş yoktur; tarayıcıda açılır.
- **Ürün kodu değildir, referanstır.** Ekran yerleşimi, akış sırası, alan
  kuralları ve metinler bağlayıcıdır. Kodun iç yapısı (tek dosya, global
  değişkenler, `render…()` fonksiyonları) ürün mimarisi için örnek değildir.
- **Hiçbir şey kaydedilmez, hiçbir şey gönderilmez.** Sayfa yenilenince örnek
  veriye döner. Tarayıcı deposu kullanılmaz.
- Örnek veri küçüktür: 30 müşteri, 18 kampanya, 3 journey. Dashboard ve
  Reports toplamları tek bir çarpanla operatör ölçeğine büyütülür
  (`DEMO_SCALE`, D13); satır seviyesindeki ekranlar küçük veriyle çalışır.
- Prototipin "bugünü" sabittir: 14 Eylül 2026 (`TODAY`).

Neyin temsili olduğu Bölüm 12'de tek listede toplanmıştır.

---

## 2. Roller ve yetkiler

Rol, üst çubuktaki **Role view** seçicisinden değiştirilir (üründe oturum
açan kullanıcıdan gelir). Menü ve butonlar `data-roles` niteliğine göre
gösterilir (`applyRole()`).

| Ekran | Marketer | Approver | Admin | CMO |
| --- | :-: | :-: | :-: | :-: |
| Dashboard, Getting started, Program, Reports, Journey Monitor | ✓ | ✓ | ✓ | ✓ |
| Campaign, Journey Builder, Operation analysis | ✓ | ✓ | ✓ | – |
| Segments, Surveys | ✓ | – | ✓ | – |
| Decision API, Datamart, Templates, Parameters, Release & licences | – | – | ✓ | – |

Kurallar:

- **Maker / checker ayrımı gerçektir.** Kampanyayı kuran marketer onu
  etkinleştiremez; yalnızca onaya gönderir. Onaylayan approver'dır (C5).
- Admin bir kampanyayı onaya göndermeden doğrudan **Activate** edebilir.
- **Stop campaign** ve journey **Pause / Resume** yalnızca approver ve admin
  içindir; marketer butonu nedeniyle birlikte pasif görür (C27, J1).
- Rol değişince açık sayfa o role kapalıysa, görebildiği ilk sayfaya geçilir.
- *Offers* ve *Policies* sayfaları her rolden gizlidir ama dosyada durur
  (`HIDDEN_VIEWS`, X6).

---

## 3. Nesne modeli

```mermaid
flowchart LR
  P[Program] -->|üyeleri| C[Campaign]
  P -->|üyeleri| J[Journey]
  C -->|hedef kitle| S[Segment]
  J -->|giriş kitlesi| S
  S -->|ait olduğu| G[Segment Group]
  S -->|sorgular| D[Datamart]
  C -->|sunar| O[Offer / NBO]
  J -->|Offer ve NBO adımları| O
  C -->|kanal başına| CT[Content]
  J -->|Delivery adımı başına| CT
  CT -->|tasarımı| T[Template]
  CT -.->|eklenebilir| SV[Survey]
```

- **Program**: hedefi, dönemi, sahibi ve temas sınırı (contact cap) olan iş
  girişimi. Kampanya ve journey'ler üyesidir; sonuçlar programa toplanır (P1).
- **Campaign**: tek teklif veya mesaj, tek kitle, tek dönem.
- **Journey**: müşterinin zaman içinde adım adım ilerlediği akış.
- **Segment**: kayıtlı kitle tanımı. Bir segment grubuna aittir. Hedef kitle
  ya da kanal bazlı hariç tutma listesi (exclusion) olabilir (S1, S4).
- **Template ile content ayrıdır** (T1): template tasarımdır (kanal başına
  slot yapısı, admin'e aittir); content o slotlara yazılan metindir ve
  kampanyanın ya da journey adımının içinde yazılır.
- **Survey içeriktir**, kampanya tipi değildir (SV2).
- **Delivery ayrı bir modül değildir**; kampanyanın *Channel & content*
  adımıdır (C1).

---

## 4. Kampanya akışı

### 4.1 Liste

**Campaign** menüsü Campaign List'i açar: arama, Type ve Status filtreleri,
Advanced filters (kategori, tag, brand, datamart, teslimat durumu, oluşturan,
tarihler). Her satırda "gönderime hazır olma" çubuğu vardır.

Satır aksiyonları: **Open / Continue**, **Results** (çalışmış kampanyada;
Operation analysis'i o kampanyaya filtreli açar, O8) ve **More**: Copy,
Stop campaign, Delete campaign (yalnızca Draft; bir journey kullanıyorsa
silinemez) (C27).

### 4.2 Oluşturma ekranı — *Create your campaign*

**+ New campaign** editörü değil, ortalanmış kısa bir oluşturma ekranını açar
(C9).

| Alan | Zorunlu | Kural |
| --- | :-: | --- |
| Campaign name | ✓ | Tek zorunlu alan (C24) |
| What is it for? (goal) | – | Acquisition, Upsell / Cross-sell, Retention, Winback, Informational. Seçilen goal tipi, kategoriyi ve alt kategoriyi doldurur (`CAMP_GOAL`, C13) |
| Campaign type | – | Offer, Information, Loyalty, Universal. Goal tipi önerir, kullanıcı değiştirebilir. İkisi de boşsa Offer (C25) |
| How will it reach people? | – | *We send it* (push) ve/veya *The customer sees it when they come* (pull). Hiçbiri ön seçili değildir (C24) |

**Start building** bir Draft oluşturur ve editörü Info adımında açar.
Alternatifler: *Start from a template* (son üç kampanyadan kopya) ve *Skip —
go straight to the form* (boş editör).

### 4.3 Sekiz adım

`Info · Targeting · Offer · Channel & content · Communication rules ·
Schedule · Approval · Summary` (`CAMP_STEPS`)

Temel kurallar:

- **Sıra zorunlu değildir.** Her adıma tıklanarak geçilir; Save ve Save &
  close hiçbir zaman engellenmez (C4).
- **Uygulanmayan adım yoldan çıkar** (`campSkip`):
  - *Information* kampanyasında **Offer** adımı yoktur (`campOffers`).
  - *Universal* kampanyasında **Targeting** adımı yoktur; kampanya
    datamart'taki herkese açıktır, global exclusion listeleri yine uygulanır
    (`campTargets`, C26).
- Başlıkta durum, **tip çipi** (`#camp-typechip`, tıklanınca dört tip) ve
  **goal çipi** (`#camp-goalchip`, tıklanınca beş goal) bulunur. Goal formda
  ayrıca sorulmaz (C15).

| # | Adım | Ne yapılır | Önemli kurallar |
| --- | --- | --- | --- |
| 1 | Info | Ad, başlangıç–bitiş, control group, program, kanallar, tag'ler | Kanallar üç grupta: Push, Pull, Action. Objective, Description ve Campaign Brand admin Parameters'ta açarsa görünür (C6). En fazla 10 tag (C28) |
| 2 | Targeting | Segmentleri Include / Exclude et | Başlık yalnızca kullanıcının eklediği segmentleri sayar; global exclusion listeleri ayrı satırdır (C20). Exclusion kanal bazlıdır (S4) |
| 3 | Offer | Manual offer setup ya da Next Best Offer | Benefit sütunu teklifin kendi indirimidir, ayrıca seçilmez (C32). Promo code yalnızca Manual'da görünür (C34) |
| 4 | Channel & content | Her kanal için bir kart: template seç, slotları doldur, canlı önizleme | A/B test ve Dynamic by column bağımsız anahtarlardır (T2). Attach survey (telemarketing hariç). Order kartında içerik yoktur |
| 5 | Communication rules | *Apply the standard rules* ya da *Customise for this campaign* | İkisi de ön seçili değildir; seçim yapılmadan adım tamamlanmaz (`rulesMode`, C18) |
| 6 | Schedule | *Run now* ya da *Schedule* (Once, Daily, Weekly, Every 2 weeks, Monthly) | İkisi de ön seçili değildir (`sched.trigger`, C18). Yanında gönderim takvimi vardır (C36) |
| 7 | Approval | Approver seç, onaya gönder; approver karar verir | Onay geçmişi görünür (C5) |
| 8 | Summary | Bütün kampanya tek sayfada | En üstte *Before you can submit*; Export PDF tarayıcının yazdırma penceresidir (C29) |

### 4.4 Kanal türleri

`CH_KIND` üç tür tanımlar:

| Tür | Kanallar | Davranış |
| --- | --- | --- |
| **push** — biz göndeririz | SMS, Interactive SMS, MMS, Email, WhatsApp, Mobile Push, Web Push | Schedule bu kanallara uygulanır; hepsi tek takvimi paylaşır |
| **pull** — müşteri geldiğinde gösterilir | Telemarketing, In-App, WSC (web self care), Chatbot | Gönderim yoktur; kampanyanın başlangıç–bitiş tarihleri arasında gösterilir. **Priority** hangi kampanyanın yeri kazanacağını belirler (C33) |
| **action** — müşteri adına yapılır | Order | Mesaj yoktur. Kart bir **ürün** (zorunlu) ve **indirim** (yok / yüzde / sabit tutar) ister; sipariş kampanyanın takviminde verilir (C31) |

Bir kampanya push, pull ve action kanallarını birlikte kullanabilir (C23).

### 4.5 Promo code

Yalnızca *Manual offer setup* ile görünür; NBO'da müşteri başına teklif
değiştiği için yoktur (C34). Bir anahtarla açılır, varsayılan kapalıdır (C35).

| Tür | Anlamı | Ek kural |
| --- | --- | --- |
| Personal | Her müşteriye tek kullanımlık ayrı kod, bir kod havuzundan | Havuzdaki hazır kod sayısı hedef kitleyle karşılaştırılır; yetersizse uyarı |
| Generic | Bütün kitle için tek kod | Kodun kullanım limiti vardır. **Manage codes** ile kod eklenir, limit değişir, kullanılmayan kod silinir. **Quantity**: kampanyanın koddan kullanacağı adet (C37) |
| Hybrid | Tek kampanya kodu, arkasında kişisel kod havuzu | Havuz kontrolü Personal ile aynı |

Kod elle yazılmaz, tanımlı kodlardan seçilir (`PROMO_CODES`). *Valid until*
isteğe bağlıdır. İçerikte `{{PROMO_CODE}}` ile basılır.

> **Teyit gerekiyor:** Quantity'nin anlamı ekibin ekranından çıkarılamadı;
> "kampanyanın koddan kullanacağı adet" olarak varsayıldı.

### 4.6 Gönderime hazır olma — *Ready to submit*

`campReady()` kampanyayı kuranın tamamladığı kalemleri sayar. Tavsiye
niteliğindedir; adımlar arası geçişi ve kaydetmeyi engellemez (C4, C17).

| Kalem | Tamam sayılma koşulu |
| --- | --- |
| Info | Ad, başlangıç, bitiş ve en az bir kanal |
| Targeting | En az bir Include segment ve exclusion sonrası müşteri kalmış olması (Universal'da sayılmaz) |
| Offer | Bir offer eklenmiş ya da NBO seçilmiş; promo code açıksa geçerli bir kod (Information'da sayılmaz) |
| Channel & content | Her kanalın zorunlu slotları dolu, A/B açıksa B varyantı da (`SLOT_REQ`: her kanalda body; e-postada subject; push ve pull kartlarında title). Order'da ürün ve indirim değeri |
| Communication rules | Standard ya da Customise seçilmiş |
| Schedule | Run now, ya da Schedule ile tarih/saat (Weekly'de en az bir gün) |

- Sayı tipe göre değişir: Offer kampanyasında 6, Information ve Universal'da 5.
- **Onay bir kalem değildir, bir durumdur** (`campApproval`): Not submitted ·
  Pending approval · Approved · Rejected (C17).
- Eksikler üç yerde görünür: stepper renkleri, adımın tooltip'i ve Summary'nin
  başındaki *Before you can submit* listesi. Ayrı bir readiness paneli yoktur
  (C19).
- Stepper renkleri tıklamayı değil hazır olmayı izler: yeşil ✓ = kalem tamam,
  turuncu = bulunulan adım, kehribar = ziyaret edilmiş ama eksik, gri =
  başlanmamış (C16).
- Boş zorunlu alanlar ilk açılışta değil, adımdan çıkıldıktan ya da gönderim
  denendikten sonra işaretlenir.
- Eksik varken **Submit for approval** göndermez; aynı listeyi pencere olarak
  açar ve her kalem ilgili adıma ve alana götürür.

### 4.7 Kampanya durumları

```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> PendingApproval: Marketer — Submit for approval
  PendingApproval --> Draft: Approver — Reject
  PendingApproval --> WaitingForStartDate: Approver — Approve (başlangıç ileride)
  PendingApproval --> Active: Approver — Approve & activate
  Draft --> Active: Admin — Activate
  WaitingForStartDate --> Active: başlangıç tarihi gelince
  Active --> Stopped: Approver / Admin — Stop campaign
  WaitingForStartDate --> Stopped: Approver / Admin — Stop campaign
  Active --> Expired: bitiş tarihi geçince
  Stopped --> [*]
  Expired --> [*]
```

- Marketer göndermeden önce Approval adımında bir approver seçmelidir.
- Reject kampanyayı approver'ın notuyla Draft'a döndürür.
- **Stopped kesindir**: kampanya yeniden başlatılmaz, kopyalanarak tekrar
  çalıştırılır (C27).
- Başlangıç tarihi ileride olan onaylı kampanya **Waiting for start date**
  durumundadır ve çalışana kadar Results bağlantısı yoktur (`campLive`).
- Canlı bir kampanyada marketer'ın butonu *Submit change for approval*,
  approver ve admin'in butonu *Save & re-activate* olur.

### 4.8 Send test

Başlıktaki ve her kanal kartındaki **Send test**, kampanyayı tek bir test
alıcısının gördüğü haliyle dört yüzeyde gösterir: Messages, Mobile push & app,
Email, Website (C21). Test alıcısı datamart'tan seçilen örnek müşteridir;
kişiselleştirme onun profilinden çözülür (C22). Offer kampanyasının teklifi,
kampanya SMS ile gitse bile Website yüzeyinde *Offers for you* altında görünür.
Kampanyalar gerçek gönderim yapmaz.

---

## 5. Journey akışı

### 5.1 Liste ve oluşturma

**Journey Builder** menüsü her zaman Journey List'i açar; kampanya listesiyle
aynı bileşenler kullanılır (J1). Ekran üç moddadır (`jMode`): `list`,
`create`, `canvas`. Canvas'a yalnızca `jOpen(id)` ile girilir.

**+ New journey**, kampanyadakiyle aynı ortalanmış oluşturma ekranını açar
(J2): ad (zorunlu), açıklama ve **başlatan şey** — üç karttan biri:

| Kart | Ek alan |
| --- | --- |
| When something happens | olay (event) |
| When someone enters a segment | segment |
| On a schedule | segment ve çalışma zamanı |

**Start building**, giriş adımı yerleştirilmiş bir Draft oluşturur ve
canvas'ı açar.

### 5.2 Canvas

Adım tipleri: **entry, delivery, timer, wait (for event), condition, offer,
NBO, parallel, external call, exit**. Adımlar paletten sürüklenir ya da
tıklanır; bir adımın çıkış noktasından diğerine çizgi çekilerek bağlanır.
Adıma tıklanınca sağ panelde ayarları açılır.

- **Delivery adımı journey'e aittir**: kanalı, template'i, içeriği ve anketi
  adımın içinde tanımlanır.
- **Wait for event** iki dalla çıkar: olay geldi / zaman aşımı.
- Giriş, yeniden giriş ve hedef ayarları **entry adımındadır**.

### 5.3 Giriş kuralları

Bir olay geldiğinde müşteri şu durumlarda journey'e alınmaz ve olay
"rejected" olarak kaydedilir:

- Müşteri journey'de hâlâ aktifse (`maxConcurrent`).
- Son girişinden bu yana `reentryDays` dolmamışsa.

Segment ya da takvim girişli journey'lerde, etkinleştirme anında segmentteki
müşteriler (global exclusion'lar hariç) içeri alınır ve anlık adımlar hemen
çalışır. **Draft durumundaki journey olayları yok sayar.**

### 5.4 Doğrulama ve etkinleştirme

**Validate** beş kontrol yapar (`jValidate`); liste satırındaki çubuk aynı
kontrolleri gösterir:

1. Giriş adımının bir kitlesi ya da olayı var.
2. Her yol bir exit ile bitiyor.
3. Her adıma girişten ulaşılabiliyor.
4. Her delivery adımının içeriği var.
5. Bağlı teklifler aktif.

**Activate** yalnızca bir şeyi engeller: çıkışı olmayan (bağlanmamış) adım.
Journey'lerde onay adımı yoktur (X7).

```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> Active: Activate
  Active --> Paused: Approver / Admin — Pause
  Paused --> Active: Approver / Admin — Resume
  Active --> Active: yeniden Activate (sürüm +1)
  Active --> Ended
```

Aktif bir journey yeniden etkinleştirilince sürüm numarası bir artar.

### 5.5 Journey Monitor ve test araçları

Journey Monitor müşteri bazında durumu gösterir: katılımcılar, aktif olanlar,
teslimatlar, hedefe ulaşanlar, reddedilen olaylar, adım bazında huni ve
belirli bir andaki katılımcı listesi.

Builder ve Monitor'deki araç satırı (Send event, Advance 1 day / 5 days,
Reset) yalnızca prototipte müşterilerin ilerleyişini göstermek içindir.
Üründe saat gerçek zamandır, olaylar sistemlerden gelir.

### 5.6 Send test ve canlı gönderim

- Journey'nin **Send test**'i bütün delivery adımlarını canvas sırasıyla
  gönderir ve Offer / NBO adımlarının verdiği teklifleri gösterir (J3).
- *Preferred cascade* adımı alıcının ulaşılabilir ilk kanalına düşer;
  uygulaması olmayan alıcıya push "not delivered" olarak, nedeniyle gösterilir.
- **Canlı gönderim** prototipin bir parçası değil, yanındaki küçük gönderici
  uygulamasıdır (`api/send.js`, `sender/`). Sayfa o siteden açıldığında
  Activate, journey'nin kullandığı her kanal için bir gerçek mesaj gönderir.
  Alıcılar ve servis anahtarları yalnızca sitenin ortam değişkenlerindedir
  (X9, X10, X11; kurulum `sender/README.md`).

---

## 6. Segment akışı

### 6.1 Liste ve gruplar

**Segments** listesinde iki sekme vardır (S6):

- **Segments** — arama, satırda Edit · Run · Copy · Delete. Bir kampanyanın
  ya da journey'nin kullandığı segment silinemez.
- **Groups** — bütün gruplar ve içerdikleri segment sayısı. **+ New group**
  ad (zorunlu) ve açıklama ister; **Edit** yeniden adlandırır (gruptaki
  segmentler yeni ada taşınır); **Delete** yalnızca grup boşsa çalışır.

Editörde *Segment Group* alanının yanındaki **+ New** aynı pencereyi açar.
Parameters › Segment Groups aynı listeyi gösterir.

### 6.2 Editör (workbench)

İki kolon (S2): solda tanım (ad, açıklama, grup, DataMart, exclusion), sağda
kitle — sorgu, canlı sayı ve grafikler (`renderSegInsight()`).

Kaynak üç yoldan biridir: **Query builder**, **File upload**, **SQL**.

Kaydetme kuralları: ad zorunludur; Query builder'da en az bir filtre gerekir
(boş sorgu bütün datamart'ı seçerdi).

### 6.3 Query builder modeli

Filtre listesinin her öğesi ya bir **koşul** ya da bir **grup**tur (S5):

```
koşul : { col, op, val }
grup  : { items: [ … ], logic: 'AND' | 'OR', not: true | false }
kök   : segment.filters + segment.logic + segment.not
```

- Her grupta (kök dahil) **NOT** ve **AND / OR** vardır.
- Gruplar kökün altında iki seviyeye kadar iç içe girer.
- İçinde koşul olmayan grup değerlendirmede yok sayılır (`evalGroup`).
- Her koşulda sürükleme tutamacı (ok tuşlarıyla da çalışır), kopyala ve
  Remove bulunur.
- Operatörler kolon tipine göre gelir: metin (equals, contains, in, is null …),
  sayı (greater, between …), tarih (before, in last days, in next days …).
- Admin'in **category** olarak işaretlediği kolonda değer elle yazılmaz,
  listeden seçilir ve operatör `in` olur.
- İkinci bir datamart yalnızca admin'in Datamart'ta tanımladığı bir
  **relationship** üzerinden birleştirilebilir.

**✦ Assistant** bir pencerede açılır (S3): cümleyle anlatılan kitleyi düz bir
AND filtre listesine çevirir; kullanıcı her filtreyi görür ve düzenler.

### 6.4 Exclusion

*Use as an exclusion list* işaretlenirse segment hariç tutma listesi olur ve
uygulanacağı kanallar seçilir (hiçbiri seçilmezse bütün kanallar). Gönderim
anında uygulanır; SMS için hariç tutulan müşteri e-posta kampanyasından
düşmez (S4, `exclApplies`, `excludedCids`).

---

## 7. Program

Program bir klasör değil, iş girişimidir (P1): hedef ve hedef metriği, dönem,
sahip, temas sınırı, üyeler.

Sekmeler: **Overview** (hedef ilerlemesi, üyelerin toplam sonucu),
**Timeline** (üyelerin Gantt'ı, bugün işaretli), **Members** (kampanya ve
journey seçici), **Settings** (hedef, contact cap, özet rapor).

Hedef ilerlemesi hedefin kendi metriğiyle hesaplanır: oran metrikleri oran,
mutlak metrikler toplam olarak (P2).

---

## 8. Survey

- Surveys sayfası, anket ekibinin kendi prototipidir ve olduğu gibi
  gömülüdür (SV7): `#srv-card` üzerinde bir shadow root, `window.SRVX`.
- Editörde sayfalar, teşekkür sayfası, içerik ve soru blokları (single,
  multiple, dropdown, short / long answer, rating, NPS, matrix), blok başına
  display logic, Style, Settings, Preview, Results ve CSV Export vardır.
- Anket bir kampanya kanalına ya da journey Delivery adımına **Attach
  survey** ile eklenir (SV2):
  - push kanallarında (SMS, e-posta, push) metne `{{SURVEY_LINK}}` konur;
  - pull kanallarında (In-App, WSC, Chatbot) sorular kartın içinde çizilir;
  - telemarketing'de anket yoktur.
- Uygulamanın geri kalanı `SURVEYS` dizisini okur; modül her kayıtta bu
  diziyi yeniden kurar (`sync`).

> **Açık konu:** modülün Results sekmesi ile Operation analysis › Surveys
> kendi örnek yanıtlarını üretir; toplamları birbirini tutmaz.

---

## 9. Dashboard, Reports, Operation analysis

### Dashboard

- Bir BI aracı değildir: paneller sabit bir şablon kümesinden gelir,
  gizlenip geri eklenebilir; panel tasarlayıcı ya da çoklu pano yoktur (D5).
- Ön ayar role göre değişir (`dbPreset()`, D6): Marketer → marketer,
  Admin → Ops, Approver ve CMO → Executive.
- **Executive şeridi** yalnızca iş sonucunu gösterir (D1): Campaigns ·
  Converted customers · Revenue · ROI · Extra conversions from campaigns.
  Her kutu paydasını ya da karşılaştırmasını ikinci satırda taşır; çıplak
  yüzde gösterilmez (D14).
- **Marketer şeridi** marketer'ın işinin durumudur (D11): Needs your action ·
  Waiting for approval · Going out this week · Live · Top campaign. Her kutu
  saydığı şeyi açar.
- Delivered, Opened ve Clicked hiçbir şeritte toplam olarak yer almaz;
  kampanya bazında **Campaign performance** tablosundadır (D2, D12).
- Incremental ve ROI control group'a göre hesaplanır (D3).

### Reports ve Operation analysis

- **Reports** toplu, grafik ağırlıklı görünümdür; **Operation analysis**
  satır seviyesindedir. İkisi de bunu sayfanın başında söyler (O11).
- Operation analysis, mevcut üründeki beş rapor ekranının yerini alır (O1):
  tek kapsam çubuğu (dönem, kaynak, kampanya/journey, kanal, kampanya durumu)
  ve dört sekme — Deliveries · Eliminations · Promotions · Surveys.
- Tek grid: kolon seçici, sıralama, yeniden boyutlandırma, Advanced filter
  (NOT / AND / OR), kayıtlı görünümler, CSV export.
- Teknik ID'ler varsayılan olarak gizlidir (O3). Alıcı e-posta ve telefonu
  maskelidir; yalnızca admin açabilir (O5).
- Eleme nedenleri tek bir sabitten okunur ve dashboard hunisiyle aynıdır
  (`ELIM_REASONS`, O6).
- Journey Delivery adımları da satır üretir; ilk kolon kaynağı gösterir (O12).

---

## 10. Yönetim ekranları (admin)

| Ekran | İçerik |
| --- | --- |
| Templates (design) | Kanal başına tasarımlar ve slot yapıları (`SLOT_DEFS`, `TEMPLATES`). Değiştirilmeden önce nerede kullanıldığı görünür (T3) |
| Parameters | Segment Groups · Campaign form (Objective, Description, Campaign Brand aç/kapa — C6) · Communication rule defaults (pre-sent period, tip çakışması, kanal bekleme süreleri — `RULE_DEFAULTS`, C7, C8) · Channels & senders |
| Datamart | Veri kataloğu: liste, kolonlar (etiket, tip, rol, gizlilik, maskeleme, verilerden hesaplanan profil), ilişkiler, yükleme geçmişi, veri önizleme |
| Decision API | Kanalların çağırdığı uç noktalar, örnek istek ve yanıtla |
| Release & licences | Sürüm, ortam, lisans, rol ön ayarları |

Datamart'ın segmentlere etkisi: kolon etiketi segment editöründe görünen
addır; category işaretli kolon değer listesi sunar; ilişkiler segmentte ikinci
datamart'ı birleştirmenin tek yoludur. Bir şeyin kullandığı datamart
silinemez.

---

## 11. Onboarding

- **Getting started**: role göre yapılacaklar listesi. Kalemler turu
  izleyince değil, gerçek iş yapılınca işaretlenir (kaydedilen segment, onaya
  gönderilen kampanya …).
- **Guided tours**: sayfayı karartır, bir kontrolü aydınlatır. Etkileşimlidir —
  adım, kullanıcı işi yapınca ilerler; **Do it for me** adımı örnek veriyle
  yapar. Turlar sayfayı hiçbir zaman kilitlemez (X7).
- URL'ye `?notour` eklemek kendiliğinden başlayan her şeyi kapatır.

---

## 12. Prototipte temsili olanlar

Geliştirmede bunların yerine gerçek servis gerekir:

| Prototipte | Gerçekte |
| --- | --- |
| Veri JS değişkenlerinde, yenileyince sıfırlanır | Kalıcı kayıt |
| 30 müşterilik örnek datamart | Operatör datamart'ı |
| Dashboard ve Reports toplamları tek çarpanla büyütülür (`DEMO_SCALE`) | Gerçek toplamlar |
| Revenue ve ROI dönüşümlerden hesaplanır (dönüşüm başına ₴ 720, mesaj başına ₴ 1,10) | BSS / faturalama beslemesi |
| Journey saati elle ilerletilir, olaylar elle gönderilir | Gerçek zaman ve sistem olayları |
| Send test ekranda çizer | Test gönderimi |
| Segment asistanı kural tabanlı bir temsildir (`segFromText`) | Doğal dil servisi |
| NBO örnek veriden bir teklif seçer | Next Best Offer / Digital Twin kararı |
| Promo kodları ve havuz sayıları örnek veridir | Kod yönetimi ve BSS doğrulaması |
| Datamart yükleme ekranı simülasyondur | Yükleme servisi |
| Operation analysis satırları üretilmiş 90 günlük geçmiştir | Gerçek çalıştırma kayıtları |
| Excel export, Open customer, Reports'taki Add panel / Ask the agent / Export pasiftir | Henüz tasarlanmadı |
| Kayıtlı görünümler bellekte tutulur | Kullanıcı başına kayıt |
| Rol seçici | Oturum açan kullanıcının rolü |

Prototipteki bütün isimler, numaralar ve adresler uydurmadır; gerçek kişi
adı içermez (X5).

---

## 13. Açık ve teyit bekleyen konular

| Konu | Durum |
| --- | --- |
| Generic promo code'daki **Quantity**'nin anlamı | Varsayıldı, ekiple teyit edilecek (C37) |
| Promo code'da **Valid until** | Ekibin ekranında yok, prototipte duruyor (C35) |
| Promo code anahtarı mı, yoksa üç kart her zaman görünür mü | Karar bekliyor |
| **Universal** kampanyanın anlamı ve adımları | Teyit edilecek (C25) |
| Parameters › Segment Groups kalsın mı | Karar bekliyor (S6) |
| Survey sonuçlarının iki görünümü | Uzlaştırılacak (SV7) |
| Offers ve Policies sayfaları | Gizli, sonraki tura bırakıldı (X6) |
| DVH | Kapsam dışı (X4) |

---

## 14. Kod haritası

Prototipte bir kuralın nasıl çalıştığına bakmak için:

| Konu | Yer |
| --- | --- |
| Görünüm geçişi, roller | `showView`, `applyRole`, `data-view`, `data-roles` |
| Kampanya adımları | `CAMP_STEPS`, `campStepsFor`, `campSkip`, `renderCampDetail` |
| Hazır olma, stepper | `campReady`, `campApproval`, `campStepperHtml`, `campStepSync` |
| Goal ve tip | `CAMP_GOAL`, `CAMP_TYPES`, `campOffers`, `campTargets` |
| Kanallar | `PLAN_CHANNELS`, `CH_KIND`, `ordOf` (Order) |
| Template ve içerik | `SLOT_DEFS`, `TEMPLATES`, `SLOT_REQ`, `tplFor`, `slotsFor`, `planPreviewHtml` |
| Promo code | `PROMO_CODES`, `promoOf`, `promoMissing`, `promoBoxHtml`, `promoManage` |
| Takvim | `schedDates`, `campCalHtml` |
| Journey | `jMode`, `jOpen`, `jValidate`, `activateJourney`, `renderJourneysView` |
| Segment | `evalML`, `evalGroup`, `evalFilter`, `renderSegForm`, `renderSegInsight`, `segGroupDlg` |
| Exclusion | `exclApplies`, `excludedCids` |
| Send test, canlı gönderim | `tsOpen`, `tsFromCampaign`, `tsFromJourney`, `liveSend`, `api/send.js` |
| Operation analysis | `renderOpsan`, `opsData`, `OPS_COLS`, `ELIM_REASONS` |
| Survey | `window.SRVX`, `SURVEYS` |
| Dashboard | `dbPreset`, `scaleRows`, `DEMO_SCALE` |

Testler `tests/` altındadır (Playwright). Id, class ve `data-*` adları
testlerin seçicileridir; prototipte yeniden adlandırılmamalıdır.
