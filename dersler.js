window.DERSLER = [
  {
    "week": 1,
    "title": "Bilişimle tanışalım",
    "category": "Temel beceriler",
    "summary": "Bilgi, bir soruya anlamlı cevap veren veridir. Bir sınıftaki tek tek ölçümler veridir. Sınıfın ortalama boyunu hesapladığımızda bu verilerden bilgi elde ederiz.",
    "activity": "Evde veya sınıfta kullandığın üç dijital araç seç. Her aracın hangi bilgiyi aldığını ve ne ürettiğini yaz.",
    "quiz": [
      {
        "prompt": "Bir dijital termometrede hangi işlem yapılır?",
        "correct": "Ölçüm verisi ekranda sıcaklık bilgisine dönüşür.",
        "distractors": [
          "Ekran, ölçüm yapmadan her zaman aynı değeri gösterir.",
          "Termometre yalnızca ses kaydeder."
        ],
        "explanation": "Bilgi, bir soruya anlamlı cevap veren veridir. Bir sınıftaki tek tek ölçümler veridir. Sınıfın ortalama boyunu hesapladığımızda bu verilerden bilgi elde ederiz."
      },
      {
        "prompt": "Hangisi bir girdi birimidir?",
        "correct": "Klavye.",
        "distractors": [
          "Monitör.",
          "Hoparlör."
        ],
        "explanation": "Klavye ile bilgisayara bilgi gireriz. Monitör ve hoparlör ise bilgiyi bize iletir."
      },
      {
        "prompt": "Günlük sıcaklık ölçümlerinden ortalama almak ne sağlar?",
        "correct": "Ölçümlerden anlamlı bir özet bilgi elde etmeyi sağlar.",
        "distractors": [
          "Ölçümlerin kaybolmasını sağlar.",
          "Dışarıdaki sıcaklığı değiştirir."
        ],
        "explanation": "Bir veri grubundan ortalama gibi özetler çıkarabiliriz."
      },
      {
        "prompt": "Markette barkod okuyucu hangi görevi yapar?",
        "correct": "Ürün kodunu sisteme girdi olarak gönderir.",
        "distractors": [
          "Ekranı soğutur.",
          "Fişi depolar."
        ],
        "explanation": "Ölçülen veya kaydedilen ham değer."
      }
    ],
    "concepts": [
      {
        "term": "Veri",
        "text": "Ölçülen veya kaydedilen ham değer."
      },
      {
        "term": "Bilgi",
        "text": "Verileri yorumlayarak elde ettiğimiz anlam."
      },
      {
        "term": "Girdi ve çıktı",
        "text": "Girdi sistemin aldığı, çıktı sistemin ürettiği şeydir."
      }
    ],
    "labs": [
      {
        "type": "order",
        "title": "Mesaj istasyonu",
        "brief": "Sınıf temsilcisinin mesajı diğer gruba ulaştırmasının adımlarını sırala.",
        "steps": [
          "Gönderici mesajı yazar",
          "Kanal mesajı taşır",
          "Alıcı mesajı yorumlar",
          "Alıcı geri bildirim verir"
        ],
        "feedback": "Gönderici, kanal ve alıcı birlikte iletişim sürecini oluşturur."
      },
      {
        "type": "build",
        "title": "Girdi mi, çıktı mı?",
        "brief": "Kütüphane kioskunun parçalarını doğru işlevlerle eşleştir.",
        "slots": [
          {
            "name": "Üye numarasını gir",
            "correct": "Tuş takımı",
            "options": [
              "Ekran",
              "Hoparlör"
            ]
          },
          {
            "name": "Kitabın adını göster",
            "correct": "Ekran",
            "options": [
              "Tuş takımı",
              "Mikrofon"
            ]
          },
          {
            "name": "İşlem sesini ver",
            "correct": "Hoparlör",
            "options": [
              "Kamera",
              "Fare"
            ]
          }
        ],
        "feedback": "Tuş takımı girdi, ekran ve hoparlör çıktı aygıtlarıdır."
      },
      {
        "type": "decision",
        "title": "Okulun sıcaklık panosu",
        "brief": "Beş ölçümü karşılaştırarak bugünkü en sıcak saati ekranda göstereceksin. Bu çıktı neye örnektir?",
        "answer": "İşlenmiş bilgi",
        "options": [
          "Ham ölçüm",
          "Girdi aygıtı"
        ],
        "feedback": "Birden çok ölçümü karşılaştırıp anlamlı bir cevap elde ettin."
      }
    ]
  },
  {
    "week": 2,
    "title": "Sağlıklı teknoloji kullanımı",
    "category": "Temel beceriler",
    "summary": "Masada otururken ayaklarını yere bas, omuzlarını rahat bırak ve ekranı karşıya yerleştir. Uzun süre aynı konumda kalmamak için düzenli aralar ver.",
    "activity": "Çalışma masanı gözden geçir. Ekranın, sandalyenin ve ışığın konumunu çiz. Daha rahat çalışmanı sağlayacak bir değişiklik öner.",
    "quiz": [
      {
        "prompt": "Ekranla çalışırken hangi alışkanlık daha uygundur?",
        "correct": "Düzenli aralar vermek ve oturuşunu kontrol etmek.",
        "distractors": [
          "Ekranı yüzüne olabildiğince yaklaştırmak.",
          "Aynı konumda mümkün olduğunca uzun süre kalmak."
        ],
        "explanation": "Masada otururken ayaklarını yere bas, omuzlarını rahat bırak ve ekranı karşıya yerleştir. Uzun süre aynı konumda kalmamak için düzenli aralar ver."
      },
      {
        "prompt": "Ekranda yoğun yansıma varsa ilk neyi kontrol edebilirsin?",
        "correct": "Işık kaynağının yönünü.",
        "distractors": [
          "Dosya adını.",
          "Klavye dilini."
        ],
        "explanation": "Çalışma ortamını kişinin bedenine ve yaptığı işe göre düzenleme."
      },
      {
        "prompt": "“Dijital denge” kavramını en iyi açıklayan ifade hangisidir?",
        "correct": "Ekran süresi ve diğer etkinlikler arasında uygun dağılım kurma.",
        "distractors": [
          "Çalışma ortamını kişinin bedenine ve yaptığı işe göre düzenleme.",
          "Ekranda parlayan ışık nedeniyle görüntünün okunmasının zorlaşması."
        ],
        "explanation": "Ekran süresi ve diğer etkinlikler arasında uygun dağılım kurma."
      }
    ],
    "concepts": [
      {
        "term": "Ergonomi",
        "text": "Çalışma ortamını kişinin bedenine ve yaptığı işe göre düzenleme."
      },
      {
        "term": "Dijital denge",
        "text": "Ekran süresi ve diğer etkinlikler arasında uygun dağılım kurma."
      },
      {
        "term": "Yansıma",
        "text": "Ekranda parlayan ışık nedeniyle görüntünün okunmasının zorlaşması."
      }
    ],
    "labs": [
      {
        "type": "build",
        "title": "Çalışma masası tasarla",
        "brief": "Sandalyeyi, ekranı ve ışığı doğru konuma yerleştir.",
        "slots": [
          {
            "name": "Ayaklar",
            "correct": "Yere veya ayak desteğine basıyor",
            "options": [
              "Havada sallanıyor",
              "Sandalyenin üstünde"
            ]
          },
          {
            "name": "Ekran",
            "correct": "Doğrudan karşıda",
            "options": [
              "Yana dönük",
              "Dizlerin hizasında"
            ]
          },
          {
            "name": "Aydınlatma",
            "correct": "Ekranda parlama oluşturmuyor",
            "options": [
              "Doğrudan ekrana vuruyor",
              "Tamamen kapalı"
            ]
          }
        ],
        "feedback": "Destek, rahat görüş ve uygun ışık daha düzenli bir çalışma alanı oluşturur."
      },
      {
        "type": "order",
        "title": "Ekran molasını planla",
        "brief": "Bir ödev oturumu için düzenli bir akış oluştur.",
        "steps": [
          "Oturma düzenini kontrol et",
          "Bir görev seç ve çalış",
          "Ara verip hareket et",
          "Sonraki göreve dön"
        ],
        "feedback": "Kısa aralar ve görev geçişleri dikkati toplamana yardım eder."
      },
      {
        "type": "decision",
        "title": "Bildirim yağmuru",
        "brief": "Bir arkadaşınla birlikte araştırma yaparken sürekli bildirim geliyor. Hangi adım işe yarar?",
        "answer": "Gereksiz bildirimleri geçici olarak sessize al.",
        "options": [
          "Her bildirimi hemen aç.",
          "Araştırmayı bırakıp bütün uygulamaları kaldır."
        ],
        "feedback": "Göreve odaklanıp iletişimi çalışma sonunda sürdürebilirsin."
      }
    ]
  },
  {
    "week": 3,
    "title": "Dijital vatandaşlık",
    "category": "Temel beceriler",
    "summary": "Dijital ortamlarda da saygılı davranır, başkalarının kişisel bilgilerini ve ürettikleri içerikleri koruruz. Bir arkadaşının fotoğrafını paylaşmadan önce ondan izin isteriz.",
    "activity": "Bir grup sohbetinde arkadaşının fotoğrafını paylaşmak isteyen biri için iki cümlelik bir yanıt yaz.",
    "quiz": [
      {
        "prompt": "Bir arkadaşının fotoğrafını paylaşmadan önce ne yapmalısın?",
        "correct": "Arkadaşından izin istemelisin.",
        "distractors": [
          "Önce paylaşmalı, sonra haber vermelisin.",
          "Fotoğrafa bir filtre eklemen yeterlidir."
        ],
        "explanation": "Dijital ortamlarda da saygılı davranır, başkalarının kişisel bilgilerini ve ürettikleri içerikleri koruruz. Bir arkadaşının fotoğrafını paylaşmadan önce ondan izin isteriz."
      },
      {
        "prompt": "Dijital ayak izine ne örnektir?",
        "correct": "Bir forumda bıraktığın yorum.",
        "distractors": [
          "Kapalı bir kutudaki boş kâğıt.",
          "Ders sırasında içtiğin su."
        ],
        "explanation": "Dijital ortamda yaptığın işlemlerin bıraktığı izler."
      },
      {
        "prompt": "“Rıza” kavramını en iyi açıklayan ifade hangisidir?",
        "correct": "Bir kişinin paylaşımı anlayarak ve kendi isteğiyle onaylaması.",
        "distractors": [
          "Dijital ortamda yaptığın işlemlerin bıraktığı izler.",
          "Kullanıcı adı gibi çevrim içi ortamda seni temsil eden bilgiler."
        ],
        "explanation": "Bir kişinin paylaşımı anlayarak ve kendi isteğiyle onaylaması."
      }
    ],
    "concepts": [
      {
        "term": "Dijital ayak izi",
        "text": "Dijital ortamda yaptığın işlemlerin bıraktığı izler."
      },
      {
        "term": "Rıza",
        "text": "Bir kişinin paylaşımı anlayarak ve kendi isteğiyle onaylaması."
      },
      {
        "term": "Dijital kimlik",
        "text": "Kullanıcı adı gibi çevrim içi ortamda seni temsil eden bilgiler."
      }
    ],
    "labs": [
      {
        "type": "decision",
        "title": "Sınıf albümü",
        "brief": "Gezi fotoğrafında arkadaşların var. Albümü paylaşmadan önce ne yaparsın?",
        "answer": "Fotoğraftaki kişilerden izin isterim.",
        "options": [
          "İsimleri yazıp hemen paylaşırım.",
          "Başkasının hesabına yüklerim."
        ],
        "feedback": "Fotoğraf da kişisel bilgi içerebilir. Paylaşım amacını açıklayıp izin istemelisin."
      },
      {
        "type": "build",
        "title": "Profil bilgilerini seç",
        "brief": "Okul kulübünün herkese açık sayfasına uygun bilgileri koy.",
        "slots": [
          {
            "name": "Profil adı",
            "correct": "Kulübün adı",
            "options": [
              "Ev adresi",
              "Telefon numarası"
            ]
          },
          {
            "name": "Duyuru",
            "correct": "Kulübün halka açık etkinlik saati",
            "options": [
              "Öğrenci parolaları",
              "Aile iletişim listesi"
            ]
          },
          {
            "name": "Görsel",
            "correct": "İzinli kulüp logosu",
            "options": [
              "Öğrenci kartı",
              "İzinsiz sınıf fotoğrafı"
            ]
          }
        ],
        "feedback": "Herkese açık bir profil için paylaşım amacıyla ilgisi olan, izinli bilgileri seç."
      },
      {
        "type": "order",
        "title": "Dijital hizmete güvenli erişim",
        "brief": "Bir resmî hizmete erişme adımlarını sırala. Bu etkinlikte gerçek hesap veya kimlik bilgisi kullanılmaz.",
        "steps": [
          "Resmî adresi bir yetişkinle doğrula",
          "Gerekli hizmeti seç",
          "Hangi bilgilerin istendiğini kontrol et",
          "İş bitince oturumu kapat"
        ],
        "feedback": "Hizmetin adresi ve istediği veri, güvenli kullanımın iki önemli kontrolüdür."
      }
    ]
  },
  {
    "week": 4,
    "title": "Yapay zekâyı tanıyalım",
    "category": "Yapay zekâ",
    "summary": "Bazı yapay zekâ sistemleri örneklerdeki benzerliklerden yararlanarak tahmin yapar. Bir fotoğraftaki nesneyi tanıyan sistem de yanılabilir.",
    "activity": "Yapay zekânın yardımcı olabileceği bir okul görevi ve sonucunu kontrol etmek için kullanacağın bir yöntem yaz.",
    "quiz": [
      {
        "prompt": "Yapay zekâ bir fotoğrafı yanlış sınıflandırabilir mi?",
        "correct": "Evet, bir tahmin yaptığı için yanılabilir.",
        "distractors": [
          "Hayır, her görüntüyü kesin olarak tanır.",
          "Sadece fotoğraf siyah beyazsa yanılır."
        ],
        "explanation": "Bazı yapay zekâ sistemleri örneklerdeki benzerliklerden yararlanarak tahmin yapar. Bir fotoğraftaki nesneyi tanıyan sistem de yanılabilir."
      },
      {
        "prompt": "Bir tahmini değerlendirirken hangisi önemlidir?",
        "correct": "Tahmini uygun örnek ve kanıtla karşılaştırmak.",
        "distractors": [
          "Sonuca yalnızca hızlı olduğu için güvenmek.",
          "Uygulamanın ikonunu değiştirmek."
        ],
        "explanation": "Önceden belirlenmiş bir koşul ve sonucudur."
      },
      {
        "prompt": "“Tahmin” kavramını en iyi açıklayan ifade hangisidir?",
        "correct": "Verilen örneklere bakarak yeni durum için bir sonuç önerme.",
        "distractors": [
          "Önceden belirlenmiş bir koşul ve sonucudur.",
          "Bir aracın sonucunu bir kişinin bağlam ve kanıtla incelemesi."
        ],
        "explanation": "Verilen örneklere bakarak yeni durum için bir sonuç önerme."
      }
    ],
    "concepts": [
      {
        "term": "Kural",
        "text": "Önceden belirlenmiş bir koşul ve sonucudur."
      },
      {
        "term": "Tahmin",
        "text": "Verilen örneklere bakarak yeni durum için bir sonuç önerme."
      },
      {
        "term": "İnsan denetimi",
        "text": "Bir aracın sonucunu bir kişinin bağlam ve kanıtla incelemesi."
      }
    ],
    "labs": [
      {
        "type": "model",
        "title": "Şekilleri ölç, türü tahmin et",
        "brief": "Örnekleri grafiğe ekle. Benzer ölçülere sahip yeni şeklin tahminini gözle.",
        "xLabel": "Kenar sayısı",
        "yLabel": "Köşe sayısı",
        "points": [
          {
            "label": "Üçgen",
            "x": 3,
            "y": 3
          },
          {
            "label": "Üçgen",
            "x": 3,
            "y": 4
          },
          {
            "label": "Dörtgen",
            "x": 4,
            "y": 4
          },
          {
            "label": "Dörtgen",
            "x": 4,
            "y": 5
          }
        ],
        "testX": 4,
        "testY": 4
      },
      {
        "type": "decision",
        "title": "Otomatik kapı mı, öğrenen araç mı?",
        "brief": "Sensör bir kişi görünce kapı her seferinde aynı kuralla açılıyor. Burada ne var?",
        "answer": "Sensöre bağlı sabit bir kural var.",
        "options": [
          "Araç görsellerden kendi modelini eğitiyor.",
          "Sistem her kullanıcı için yeni bir dil öğreniyor."
        ],
        "feedback": "Bir araç otomatik çalışabilir. Öğrenme iddiası için örneklerden model kurma davranışına bakılır."
      },
      {
        "type": "robot",
        "title": "Akıllı sera turu",
        "brief": "Robotu su deposuna ulaştır. Saksıların bulunduğu karelerden geçme.",
        "start": 0,
        "goal": 17,
        "walls": [
          2,
          8,
          13,
          14,
          20
        ]
      }
    ]
  },
  {
    "week": 5,
    "title": "Teknolojinin geçmişi",
    "category": "Yapay zekâ",
    "summary": "Bilgisayarlar zamanla daha küçük ve daha erişilebilir hâle geldi. Daha fazla veri ve daha güçlü işlemciler, bazı yapay zekâ uygulamalarının gelişmesini hızlandırdı.",
    "activity": "Üç teknolojiyi bir zaman çizelgesine yerleştir. Her biri için insanların hangi işini kolaylaştırdığını yaz.",
    "quiz": [
      {
        "prompt": "Zaman çizelgesi hangi konuda yardımcı olur?",
        "correct": "Olayların hangi sırayla gerçekleştiğini göstermede.",
        "distractors": [
          "Bütün olayların aynı anda olduğunu göstermede.",
          "Bir fotoğrafın renklerini değiştirmede."
        ],
        "explanation": "Bilgisayarlar zamanla daha küçük ve daha erişilebilir hâle geldi. Daha fazla veri ve daha güçlü işlemciler, bazı yapay zekâ uygulamalarının gelişmesini hızlandırdı."
      },
      {
        "prompt": "Yeni bir araç bir bilgi üretirse kaynak denetimi kime aittir?",
        "correct": "İçeriği kullanan ve paylaşan kişiye.",
        "distractors": [
          "Ekranın parlaklık ayarına.",
          "Her zaman yalnızca cihazın üreticisine."
        ],
        "explanation": "Kararı önceden yazılmış kurallarla verir."
      },
      {
        "prompt": "“Örneklerden öğrenme” kavramını en iyi açıklayan ifade hangisidir?",
        "correct": "Yeni durumları tahmin etmek için örneklerdeki benzerliklerden yararlanma.",
        "distractors": [
          "Kararı önceden yazılmış kurallarla verir.",
          "Bir uygulamayı kullanmadan önce yanlış sonuçların etkisini düşünme."
        ],
        "explanation": "Yeni durumları tahmin etmek için örneklerdeki benzerliklerden yararlanma."
      }
    ],
    "concepts": [
      {
        "term": "Kural tabanlı sistem",
        "text": "Kararı önceden yazılmış kurallarla verir."
      },
      {
        "term": "Örneklerden öğrenme",
        "text": "Yeni durumları tahmin etmek için örneklerdeki benzerliklerden yararlanma."
      },
      {
        "term": "Risk değerlendirmesi",
        "text": "Bir uygulamayı kullanmadan önce yanlış sonuçların etkisini düşünme."
      }
    ],
    "labs": [
      {
        "type": "order",
        "title": "Yapay zekâ yaklaşımlarının sırası",
        "brief": "Üç geniş yaklaşımı yaygınlaştıkları dönem sırasına yerleştir.",
        "steps": [
          "Kural tabanlı uzman sistemler",
          "Büyük veriyle öğrenen uygulamalar",
          "Geniş ölçekte kullanılan üretken modeller"
        ],
        "feedback": "Yeni yaklaşımlar geliştikçe eski yöntemler de uygun görevlerde kullanılmaya devam etti."
      },
      {
        "type": "decision",
        "title": "Müze rehberinin cevabı",
        "brief": "Dijital rehber bir eserin tarihini tahmin etti. Okul afişine yazmadan önce neyi seçersin?",
        "answer": "Müzenin eser kaydından tarihi kontrol ederim.",
        "options": [
          "Güzel anlatıldığı için tarihi doğru kabul ederim.",
          "Aynı soruyu daha hızlı yanıtlatırım."
        ],
        "feedback": "Bilgiye ulaşmak ile bilgiyi doğrulamak farklı adımlardır."
      },
      {
        "type": "build",
        "title": "YZ projesinde ilk kararlar",
        "brief": "Bir okul kitap öneri aracında veri, amaç ve kontrolü eşleştir.",
        "slots": [
          {
            "name": "Veri",
            "correct": "Kitap türleri ve izinli tercih örnekleri",
            "options": [
              "Ev adresleri",
              "Hesap parolaları"
            ]
          },
          {
            "name": "Amaç",
            "correct": "Benzer kitaplar önermek",
            "options": [
              "Öğrencilere not vermek",
              "Kitapları silmek"
            ]
          },
          {
            "name": "Kontrol",
            "correct": "Çeşitli türlerde deneme yap",
            "options": [
              "İlk sonucu her zaman kabul et",
              "Testi atla"
            ]
          }
        ],
        "feedback": "Uygun veri, belirli amaç ve düzenli kontrol birlikte gerekir."
      }
    ]
  },
  {
    "week": 6,
    "title": "Donanım ve depolama",
    "category": "Temel beceriler",
    "summary": "İşlemci komutları işler. RAM, çalışmakta olan uygulamaların ihtiyaç duyduğu verileri geçici olarak tutar. SSD ise dosyaların cihaz kapalıyken de saklanmasını sağlar.",
    "activity": "Ev, okul ve çizim için üç farklı bilgisayar kullanım örneği düşün. Her örnekte hangi donanım özelliğine öncelik vereceğini tartış.",
    "quiz": [
      {
        "prompt": "Bir dosyayı bilgisayar kapalıyken de saklayan parça hangisidir?",
        "correct": "SSD.",
        "distractors": [
          "İşlemci.",
          "RAM."
        ],
        "explanation": "İşlemci komutları işler. RAM, çalışmakta olan uygulamaların ihtiyaç duyduğu verileri geçici olarak tutar. SSD ise dosyaların cihaz kapalıyken de saklanmasını sağlar."
      },
      {
        "prompt": "Çalışmakta olan uygulamaların verileri geçici olarak nerede tutulur?",
        "correct": "RAM’de.",
        "distractors": [
          "Monitörde.",
          "Klavyede."
        ],
        "explanation": "RAM, işlemcinin ihtiyaç duyduğu çalışma verilerini geçici olarak tutar."
      },
      {
        "prompt": "RAM ve SSD arasındaki fark hangisidir?",
        "correct": "RAM geçici çalışma verisi, SSD kalıcı dosya saklar.",
        "distractors": [
          "SSD her zaman geçici, RAM her zaman kalıcıdır.",
          "İkisi de yalnızca ses üretir."
        ],
        "explanation": "Komutları işleyen donanım."
      }
    ],
    "concepts": [
      {
        "term": "İşlemci",
        "text": "Komutları işleyen donanım."
      },
      {
        "term": "RAM",
        "text": "Çalışan uygulamaların geçici belleği."
      },
      {
        "term": "SSD",
        "text": "Dosyaları cihaz kapalıyken de saklayan depolama aygıtı."
      }
    ],
    "labs": [
      {
        "type": "build",
        "title": "Sınıf bilgisayarını topla",
        "brief": "Bir bilgisayarın çalışması için verilen işlevlere uygun parçaları yerleştir.",
        "slots": [
          {
            "name": "Komutları işle",
            "correct": "İşlemci",
            "options": [
              "RAM",
              "SSD"
            ]
          },
          {
            "name": "Geçici çalışma alanı",
            "correct": "RAM",
            "options": [
              "Kasa fanı",
              "Monitör"
            ]
          },
          {
            "name": "Dosyaları sakla",
            "correct": "SSD",
            "options": [
              "İşlemci",
              "Güç kaynağı"
            ]
          },
          {
            "name": "Parçalara güç sağla",
            "correct": "Güç kaynağı",
            "options": [
              "Hoparlör",
              "Anakart fanı"
            ]
          }
        ],
        "feedback": "İşlemci hesaplar, RAM geçici veri tutar, SSD saklar ve güç kaynağı elektrik sağlar."
      },
      {
        "type": "build",
        "title": "Görsel tasarım bilgisayarı",
        "brief": "Tasarım araçlarını çalıştıran bilgisayar için doğru parçaları seç.",
        "slots": [
          {
            "name": "Ekran görüntüsünü işle",
            "correct": "Ekran kartı",
            "options": [
              "Klavye",
              "SSD"
            ]
          },
          {
            "name": "Geniş proje dosyalarını sakla",
            "correct": "SSD",
            "options": [
              "İşlemci fanı",
              "Fare"
            ]
          },
          {
            "name": "İşlemciyi serin tut",
            "correct": "Soğutucu",
            "options": [
              "Ağ kablosu",
              "Mikrofon"
            ]
          }
        ],
        "feedback": "Bir tasarım bilgisayarı, görüntü işleme, depolama ve soğutma görevlerini birlikte yerine getirir."
      },
      {
        "type": "build",
        "title": "Arıza teşhis masası",
        "brief": "Belirtilere göre önce kontrol edilecek parçayı seç.",
        "slots": [
          {
            "name": "Bilgisayarda hiçbir ışık yanmıyor",
            "correct": "Güç bağlantısı",
            "options": [
              "Mikrofon",
              "Yazıcı"
            ]
          },
          {
            "name": "Bilgisayar çalışıyor, görüntü yok",
            "correct": "Ekran kablosu",
            "options": [
              "Hoparlör",
              "Klavye tuşu"
            ]
          },
          {
            "name": "Proje kaydedilemiyor, alan dolu",
            "correct": "Depolama birimi",
            "options": [
              "Kasa kapağı",
              "Web kamerası"
            ]
          }
        ],
        "feedback": "En basit olası nedeni önce kontrol etmek arıza teşhisini hızlandırır."
      },
      {
        "type": "sheet",
        "title": "Depolama bütçesi",
        "brief": "Üç projenin kaplayacağı toplam alanı bulun.",
        "items": [
          {
            "caption": "Görseller (MB)",
            "value": 360
          },
          {
            "caption": "Videolar (MB)",
            "value": 780
          },
          {
            "caption": "Belgeler (MB)",
            "value": 60
          }
        ],
        "operation": "sum"
      }
    ]
  },
  {
    "week": 7,
    "title": "İşletim sistemi ve dosyalar",
    "category": "Temel beceriler",
    "summary": "İşletim sistemi, aygıtlar ve uygulamalar arasındaki işleri yönetir. Dosyaları amacına uygun adlarla ve klasörlerle düzenlemek aradığını bulmanı kolaylaştırır.",
    "activity": "Dersler için bir klasör ağacı çiz. Bir resim, bir belge ve bir sunum için anlaşılır dosya adı öner.",
    "quiz": [
      {
        "prompt": "Hangi dosya adı bir ders belgesini bulmayı kolaylaştırır?",
        "correct": "bit-dersi-03-guvenli-internet.txt",
        "distractors": [
          "belge-yeni-son-2.txt",
          "dosya.txt"
        ],
        "explanation": "İşletim sistemi, aygıtlar ve uygulamalar arasındaki işleri yönetir. Dosyaları amacına uygun adlarla ve klasörlerle düzenlemek aradığını bulmanı kolaylaştırır."
      },
      {
        "prompt": "Dosya uzantısı ne hakkında ipucu verir?",
        "correct": "Dosyanın türü.",
        "distractors": [
          "Klasörün sahibinin adresi.",
          "Pil yüzdesi."
        ],
        "explanation": "Aygıtların ve programların birlikte çalışmasını yönetir."
      },
      {
        "prompt": "“Dosya uzantısı” kavramını en iyi açıklayan ifade hangisidir?",
        "correct": "Dosya türünü belirten addan sonraki bölüm.",
        "distractors": [
          "Aygıtların ve programların birlikte çalışmasını yönetir.",
          "İlgili dosyaları bir arada tutan düzenleme alanı."
        ],
        "explanation": "Dosya türünü belirten addan sonraki bölüm."
      }
    ],
    "concepts": [
      {
        "term": "İşletim sistemi",
        "text": "Aygıtların ve programların birlikte çalışmasını yönetir."
      },
      {
        "term": "Dosya uzantısı",
        "text": "Dosya türünü belirten addan sonraki bölüm."
      },
      {
        "term": "Klasör",
        "text": "İlgili dosyaları bir arada tutan düzenleme alanı."
      }
    ],
    "labs": [
      {
        "type": "build",
        "title": "Dosya dolabı",
        "brief": "Her dosyayı amacına uygun klasöre taşı.",
        "slots": [
          {
            "name": "grafik.png",
            "correct": "Görseller",
            "options": [
              "Ses kayıtları",
              "Belgeler"
            ]
          },
          {
            "name": "duyuru.txt",
            "correct": "Belgeler",
            "options": [
              "Videolar",
              "Görseller"
            ]
          },
          {
            "name": "röportaj.ogg",
            "correct": "Ses kayıtları",
            "options": [
              "Sunu dosyaları",
              "Görseller"
            ]
          }
        ],
        "feedback": "Klasör düzeni dosyaları türüne veya projesine göre aramayı kolaylaştırır."
      },
      {
        "type": "order",
        "title": "Dosyayı geri getir",
        "brief": "Yanlışlıkla Sil dediğin dosya çöp kutusunda duruyor. Adımları sırala.",
        "steps": [
          "Çöp kutusunu aç",
          "Dosyayı adıyla bul",
          "Geri yükle komutunu seç",
          "Önceki klasörü kontrol et"
        ],
        "feedback": "Geri yükleme, dosyayı çoğu işletim sisteminde önceki konumuna döndürür."
      },
      {
        "type": "robot",
        "title": "Dosya teslim robotu",
        "brief": "Komut sırasını kur ve robotu hedef klasöre gönder.",
        "start": 30,
        "goal": 5,
        "walls": [
          6,
          7,
          9,
          15,
          21,
          27
        ]
      },
      {
        "type": "robot",
        "title": "Teknik servis koridoru",
        "brief": "Depodan çıkan robotu servis işaretine ulaştır.",
        "start": 35,
        "goal": 6,
        "walls": [
          7,
          8,
          9,
          13,
          19,
          25
        ]
      }
    ]
  },
  {
    "week": 8,
    "title": "Dijital görseller",
    "category": "Dijital üretim",
    "summary": "Piksel, sayısal bir görüntünün küçük renk noktalarından biridir. Bir görseli kırpmak, kadrajın dışında kalan bölümleri kaldırır.",
    "activity": "Bir fotoğrafta dikkat çekmesini istediğin nesneyi seç. İki farklı kırpma önerip hangisinin daha iyi çalıştığını açıkla.",
    "quiz": [
      {
        "prompt": "Bir fotoğrafın kenarındaki gereksiz alanı nasıl kaldırırsın?",
        "correct": "Görseli kırparak.",
        "distractors": [
          "Dosyanın adını değiştirerek.",
          "Sesi kapatarak."
        ],
        "explanation": "Piksel, sayısal bir görüntünün küçük renk noktalarından biridir. Bir görseli kırpmak, kadrajın dışında kalan bölümleri kaldırır."
      },
      {
        "prompt": "Bitmap görselleri hangi temel öğeler oluşturur?",
        "correct": "Renkli pikseller.",
        "distractors": [
          "Yalnızca ses dalgaları.",
          "Klavye kısayolları."
        ],
        "explanation": "Bir bitmap görüntünün renk noktası."
      },
      {
        "prompt": "“Vektör” kavramını en iyi açıklayan ifade hangisidir?",
        "correct": "Şekilleri çizgi ve eğri gibi geometrik verilerle saklayan temsil.",
        "distractors": [
          "Bir bitmap görüntünün renk noktası.",
          "Görseli oluşturan yatay ve dikey piksel sayısı."
        ],
        "explanation": "Şekilleri çizgi ve eğri gibi geometrik verilerle saklayan temsil."
      }
    ],
    "concepts": [
      {
        "term": "Piksel",
        "text": "Bir bitmap görüntünün renk noktası."
      },
      {
        "term": "Vektör",
        "text": "Şekilleri çizgi ve eğri gibi geometrik verilerle saklayan temsil."
      },
      {
        "term": "Çözünürlük",
        "text": "Görseli oluşturan yatay ve dikey piksel sayısı."
      }
    ],
    "labs": [
      {
        "type": "pixels",
        "title": "Piksel roketi",
        "brief": "Roket şablonuna alev, yıldız veya bir görev rengi ekle. En az 8 kareyi değiştir.",
        "sample": "rocket",
        "minimum": 8
      },
      {
        "type": "pixels",
        "title": "Bahçe rozeti",
        "brief": "Yaprak ve gökyüzü için iki renk seç. Rozeti en az 10 kare değiştirerek tamamla.",
        "sample": "garden",
        "minimum": 10
      },
      {
        "type": "pixels",
        "title": "Pikselden mozaik",
        "brief": "Dama desenini bozup üç renkli, özgün bir mozaik üret.",
        "sample": "checker",
        "minimum": 12
      },
      {
        "type": "decision",
        "title": "Logo için dosya türü",
        "brief": "Okul logosu hem küçük etikete hem büyük afişe basılacak. Hangi yaklaşım ayrıntıyı daha iyi korur?",
        "answer": "Logoyu vektör biçiminde saklamak.",
        "options": [
          "Düşük çözünürlüklü ekran görüntüsünü büyütmek.",
          "Dosya adını uzatmak."
        ],
        "feedback": "Vektör şekilleri boyuta göre yeniden hesaplanabildiğinden keskinliğini koruyabilir."
      }
    ]
  },
  {
    "week": 9,
    "title": "2B ve 3B tasarım",
    "category": "Dijital üretim",
    "summary": "İki boyutlu bir çizimde genişlik ve yükseklik vardır. Üç boyutlu modelde derinlik de bulunur. Aynı nesne farklı açılardan farklı görünebilir.",
    "activity": "Bir kutuyu kâğıda önden ve yandan çiz. Görünümlerde hangi ölçülerin yer aldığını işaretle.",
    "quiz": [
      {
        "prompt": "Üç boyutlu bir modelde genişlik ve yüksekliğe ek olarak ne bulunur?",
        "correct": "Derinlik.",
        "distractors": [
          "Dosya adı.",
          "Ses seviyesi."
        ],
        "explanation": "İki boyutlu bir çizimde genişlik ve yükseklik vardır. Üç boyutlu modelde derinlik de bulunur. Aynı nesne farklı açılardan farklı görünebilir."
      },
      {
        "prompt": "Bir nesnenin farklı yüzlerini görmek için neyi değiştirebilirsin?",
        "correct": "Bakış veya dönüş açısını.",
        "distractors": [
          "Dosyanın yalnızca adını.",
          "Ekranın sesini."
        ],
        "explanation": "Genişlik ve yüksekliğe sahip düzlem."
      },
      {
        "prompt": "“3B” kavramını en iyi açıklayan ifade hangisidir?",
        "correct": "Genişlik, yükseklik ve derinliğe sahip uzay.",
        "distractors": [
          "Genişlik ve yüksekliğe sahip düzlem.",
          "Nesnenin bir eksen etrafında yön değiştirmesi."
        ],
        "explanation": "Genişlik, yükseklik ve derinliğe sahip uzay."
      }
    ],
    "concepts": [
      {
        "term": "2B",
        "text": "Genişlik ve yüksekliğe sahip düzlem."
      },
      {
        "term": "3B",
        "text": "Genişlik, yükseklik ve derinliğe sahip uzay."
      },
      {
        "term": "Dönüş",
        "text": "Nesnenin bir eksen etrafında yön değiştirmesi."
      }
    ],
    "labs": [
      {
        "type": "shape",
        "title": "Eş kenarlı küp",
        "brief": "Genişlik, yükseklik ve derinliği 4 birim yap. Sonra açıyı değiştirerek yüzleri incele.",
        "shape": "Küp",
        "color": "#7b64eb",
        "target": [
          4,
          4,
          4
        ]
      },
      {
        "type": "shape",
        "title": "Uzun köprü ayağı",
        "brief": "Genişliği 3, yüksekliği 7, derinliği 3 birim olan prizmayı kur.",
        "shape": "Köprü ayağı",
        "color": "#2db88a",
        "target": [
          3,
          7,
          3
        ]
      },
      {
        "type": "shape",
        "title": "Yatay tasarım tablası",
        "brief": "Genişliği 8, yüksekliği 2, derinliği 6 birim olan tablayı oluştur.",
        "shape": "Tabla",
        "color": "#ee8252",
        "target": [
          8,
          2,
          6
        ]
      },
      {
        "type": "pixels",
        "title": "Önden ve yandan",
        "brief": "Piksel alanına bir cismin önden ve yandan görünüşünü çiz.",
        "sample": "blank",
        "minimum": 10
      }
    ]
  },
  {
    "week": 10,
    "title": "Kelime işlemciye giriş",
    "category": "Dijital üretim",
    "summary": "Bir belgede başlık, alt başlık ve paragraflar metnin yapısını gösterir. Biçimlendirme, okuyucunun önemli yerleri daha kolay bulmasına yardım eder.",
    "activity": "Kütüphane duyurusu yaz. Başlık, tarih ve kısa bir açıklama ekle. Liste gerekiyorsa madde işaretleri kullan.",
    "quiz": [
      {
        "prompt": "Belgedeki bölümleri belirginleştirmek için hangi araç daha uygundur?",
        "correct": "Başlık stilleri.",
        "distractors": [
          "Arka arkaya boşluk tuşu.",
          "Dosya uzantısını silmek."
        ],
        "explanation": "Bir belgede başlık, alt başlık ve paragraflar metnin yapısını gösterir. Biçimlendirme, okuyucunun önemli yerleri daha kolay bulmasına yardım eder."
      },
      {
        "prompt": "Bir belgeyi okumayı kolaylaştırmak için ne kullanılır?",
        "correct": "Başlık ve paragraflar.",
        "distractors": [
          "Her kelimede farklı bir renk.",
          "Her paragrafı tek satır yapmak."
        ],
        "explanation": "Belgenin ana konusunu belirtir."
      },
      {
        "prompt": "“Paragraf” kavramını en iyi açıklayan ifade hangisidir?",
        "correct": "Bir düşünceyi birlikte anlatan cümle kümesi.",
        "distractors": [
          "Belgenin ana konusunu belirtir.",
          "Düzenlemelerin belgeye nasıl yansıdığını gösterir."
        ],
        "explanation": "Bir düşünceyi birlikte anlatan cümle kümesi."
      }
    ],
    "concepts": [
      {
        "term": "Başlık",
        "text": "Belgenin ana konusunu belirtir."
      },
      {
        "term": "Paragraf",
        "text": "Bir düşünceyi birlikte anlatan cümle kümesi."
      },
      {
        "term": "Önizleme",
        "text": "Düzenlemelerin belgeye nasıl yansıdığını gösterir."
      }
    ],
    "labs": [
      {
        "type": "writer",
        "title": "Kütüphane duyurusu",
        "brief": "Duyurunun başlığını ve gövdesini düzenle. Yer, gün ve yapılacak işi belirt.",
        "seed": [
          {
            "title": "Kütüphane Saati",
            "text": "Yer: Okul kütüphanesi\n\nGün: Salı"
          }
        ],
        "minimum": 16,
        "mode": "belge"
      },
      {
        "type": "writer",
        "title": "Gezi gözlemi",
        "brief": "Bir yer, gözlem ve sonuç yaz. En az iki paragraf kullan.",
        "seed": [
          {
            "title": "Bir günlük gözlem",
            "text": "Gezi sırasında gördüklerim:"
          }
        ],
        "minimum": 24,
        "mode": "belge"
      },
      {
        "type": "writer",
        "title": "Bilim kulübü çağrısı",
        "brief": "Bir afiş metni hazırla. Neden katılınacağını ve buluşma bilgisini ekle.",
        "seed": [
          {
            "title": "Bilim Kulübü",
            "text": "İlk buluşmanın konusu:"
          }
        ],
        "minimum": 20,
        "mode": "belge"
      }
    ]
  },
  {
    "week": 11,
    "title": "Belge tasarlama atölyesi",
    "category": "Dijital üretim",
    "summary": "Okunaklı belgelerde yazı boyutu, boşluklar ve hizalama tutarlıdır. Tablo, ilişkili bilgileri satır ve sütunlarda karşılaştırmayı kolaylaştırır.",
    "activity": "Haftalık görev çizelgesi hazırla. Gün, görev ve durum başlıklarıyla bir tablo tasarla.",
    "quiz": [
      {
        "prompt": "Bir çizelgede günlere ait görevleri karşılaştırmak için ne kullanabilirsin?",
        "correct": "Satır ve sütunlardan oluşan bir tablo.",
        "distractors": [
          "Bir sayfa dolusu boşluk.",
          "Tek bir uzun dosya adı."
        ],
        "explanation": "Okunaklı belgelerde yazı boyutu, boşluklar ve hizalama tutarlıdır. Tablo, ilişkili bilgileri satır ve sütunlarda karşılaştırmayı kolaylaştırır."
      },
      {
        "prompt": "Bir tablodaki hücre nasıl belirlenir?",
        "correct": "Satır ve sütunun kesişimiyle.",
        "distractors": [
          "Sayfanın kenar boşluğuyla.",
          "Belgenin adıyla."
        ],
        "explanation": "Metne görünüm ve yapı kazandırma."
      },
      {
        "prompt": "“Rubrik” kavramını en iyi açıklayan ifade hangisidir?",
        "correct": "Bir ürünün hangi ölçütlerle değerlendirileceğini açıklayan liste.",
        "distractors": [
          "Metne görünüm ve yapı kazandırma.",
          "Bir tablonun satır ve sütununun kesişimi."
        ],
        "explanation": "Bir ürünün hangi ölçütlerle değerlendirileceğini açıklayan liste."
      }
    ],
    "concepts": [
      {
        "term": "Biçimlendirme",
        "text": "Metne görünüm ve yapı kazandırma."
      },
      {
        "term": "Rubrik",
        "text": "Bir ürünün hangi ölçütlerle değerlendirileceğini açıklayan liste."
      },
      {
        "term": "Hücre",
        "text": "Bir tablonun satır ve sütununun kesişimi."
      }
    ],
    "labs": [
      {
        "type": "writer",
        "title": "Okul gazetesinin ilk haberi",
        "brief": "Olay, yer ve zaman bilgisi ekle. En az iki paragraf ve anlamlı bir başlık kullan.",
        "seed": [
          {
            "title": "Okuldan Haberler",
            "text": "Bugün okulumuzda…"
          }
        ],
        "minimum": 28,
        "mode": "belge"
      },
      {
        "type": "writer",
        "title": "Kulüp başvuru metni",
        "brief": "Kime hitap ettiğini, isteğini ve gerekçeni yaz. Gerçek kişisel bilgi kullanma.",
        "seed": [
          {
            "title": "Kulüp başvurusu",
            "text": "Sayın Kulüp Sorumlusu,"
          }
        ],
        "minimum": 25,
        "mode": "belge"
      },
      {
        "type": "sheet",
        "title": "Kulüp çizelgesi",
        "brief": "Bilim, resim ve müzik kulübü kayıtlarının toplamını hesapla.",
        "items": [
          {
            "caption": "Bilim",
            "value": 14
          },
          {
            "caption": "Resim",
            "value": 11
          },
          {
            "caption": "Müzik",
            "value": 17
          }
        ],
        "operation": "sum"
      },
      {
        "type": "sheet",
        "title": "Ödev tablosu",
        "brief": "Üç günün çalışma süresinin ortalamasını al.",
        "items": [
          {
            "caption": "Pazartesi",
            "value": 30
          },
          {
            "caption": "Salı",
            "value": 45
          },
          {
            "caption": "Çarşamba",
            "value": 60
          }
        ],
        "operation": "average"
      }
    ]
  },
  {
    "week": 12,
    "title": "Sunumun öyküsü",
    "category": "Dijital üretim",
    "summary": "Bir sunum girişte konuyu tanıtır, gelişmede örnekler verir ve sonuçta ana düşünceyi hatırlatır. Her slaytta bir ana fikir seçmek anlatımı kolaylaştırır.",
    "activity": "Bir hobi hakkında üç slayt planla. Her slayt için bir başlık ve bir görsel fikri yaz.",
    "quiz": [
      {
        "prompt": "Bir slaytın izleyici tarafından kolay okunmasını ne sağlar?",
        "correct": "Kısa metin ve belirgin bir ana fikir.",
        "distractors": [
          "Bütün konuşmayı küçük puntolarla eklemek.",
          "Başlığı arka planla aynı renkte yapmak."
        ],
        "explanation": "Bir sunum girişte konuyu tanıtır, gelişmede örnekler verir ve sonuçta ana düşünceyi hatırlatır. Her slaytta bir ana fikir seçmek anlatımı kolaylaştırır."
      },
      {
        "prompt": "Bir sununun kapanış slaytı ne yapabilir?",
        "correct": "Ana düşünceyi özetleyebilir.",
        "distractors": [
          "Konuyla ilgisiz yeni bilgiler açabilir.",
          "Metnin tamamını daha küçük yazabilir."
        ],
        "explanation": "Sununun tek bir ekranı."
      },
      {
        "prompt": "“Ana fikir” kavramını en iyi açıklayan ifade hangisidir?",
        "correct": "Bir slaytın izleyiciye vermek istediği asıl ileti.",
        "distractors": [
          "Sununun tek bir ekranı.",
          "Sununun girişten sonuca ilerleme düzeni."
        ],
        "explanation": "Bir slaytın izleyiciye vermek istediği asıl ileti."
      }
    ],
    "concepts": [
      {
        "term": "Slayt",
        "text": "Sununun tek bir ekranı."
      },
      {
        "term": "Ana fikir",
        "text": "Bir slaytın izleyiciye vermek istediği asıl ileti."
      },
      {
        "term": "Akış",
        "text": "Sununun girişten sonuca ilerleme düzeni."
      }
    ],
    "labs": [
      {
        "type": "writer",
        "title": "Benim üç slaytım",
        "brief": "Üç slaytın her birine ayrı başlık ve kısa anlatım ekle.",
        "seed": [
          {
            "title": "Başlangıç",
            "text": "Bir konu seç."
          },
          {
            "title": "Bir örnek",
            "text": "Örneğin neyi açıkladığını yaz."
          },
          {
            "title": "Sonuç",
            "text": "Ana fikrini hatırlat."
          }
        ],
        "minimum": 22,
        "mode": "sunu"
      },
      {
        "type": "writer",
        "title": "Bir kitabı tanıt",
        "brief": "Kapak, bir karakter ve öneri slaytlarını düzenle.",
        "seed": [
          {
            "title": "Kapak",
            "text": "Kitabın adı ve türü"
          },
          {
            "title": "Karakter",
            "text": "En çok merak ettiğin karakter"
          },
          {
            "title": "Önerim",
            "text": "Bu kitabı kim sevebilir?"
          }
        ],
        "minimum": 24,
        "mode": "sunu"
      },
      {
        "type": "order",
        "title": "Sunumu prova et",
        "brief": "Sunumu sınıfa çıkmadan önce hazırla.",
        "steps": [
          "Konuyu ve dinleyiciyi belirle",
          "Slayt iskeletini yaz",
          "İçeriği tamamla",
          "Süreyi tutarak prova yap"
        ],
        "feedback": "Prova, hem süreyi hem geçişlerin anlaşılır olup olmadığını görmene yardım eder."
      }
    ]
  },
  {
    "week": 13,
    "title": "Sunum tasarlama atölyesi",
    "category": "Dijital üretim",
    "summary": "Görsel ve metin okunaklı bir kontrastla yerleştirilir. Başka birinin görselini kullanırken paylaşım koşullarını kontrol eder ve kaynağı belirtiriz.",
    "activity": "Bir bilim insanı hakkında üç slayt hazırla. Görsel için kaynak bilgisi ekle ve bir arkadaşına sun.",
    "quiz": [
      {
        "prompt": "İnternetten alınan bir görseli kullanmadan önce neye bakmalısın?",
        "correct": "Kullanım koşullarına ve kaynağına.",
        "distractors": [
          "Yalnızca görünüşüne.",
          "Yalnızca dosya adının uzunluğuna."
        ],
        "explanation": "Görsel ve metin okunaklı bir kontrastla yerleştirilir. Başka birinin görselini kullanırken paylaşım koşullarını kontrol eder ve kaynağı belirtiriz."
      },
      {
        "prompt": "Projektörde hangi seçim okunabilirliği artırır?",
        "correct": "Zeminle zıt renkte yazı.",
        "distractors": [
          "Yazıyla aynı renk zemin.",
          "Olabildiğince küçük yazı."
        ],
        "explanation": "Metin ile arka plan arasında okunabilirliği sağlayan fark."
      },
      {
        "prompt": "“Kaynak” kavramını en iyi açıklayan ifade hangisidir?",
        "correct": "Bilginin veya görselin geldiği yer.",
        "distractors": [
          "Metin ile arka plan arasında okunabilirliği sağlayan fark.",
          "Slaytların sunum sırasında birer birer gösterilmesi."
        ],
        "explanation": "Bilginin veya görselin geldiği yer."
      }
    ],
    "concepts": [
      {
        "term": "Kontrast",
        "text": "Metin ile arka plan arasında okunabilirliği sağlayan fark."
      },
      {
        "term": "Kaynak",
        "text": "Bilginin veya görselin geldiği yer."
      },
      {
        "term": "Sunu görünümü",
        "text": "Slaytların sunum sırasında birer birer gösterilmesi."
      }
    ],
    "labs": [
      {
        "type": "writer",
        "title": "Bilim insanı sunumu",
        "brief": "Üç slaytta çalışma alanını, bir örneği ve başvurduğun kaynağı anlat.",
        "seed": [
          {
            "title": "Çalışma alanı",
            "text": ""
          },
          {
            "title": "Bir katkı",
            "text": ""
          },
          {
            "title": "Kaynaklar",
            "text": ""
          }
        ],
        "minimum": 28,
        "mode": "sunu"
      },
      {
        "type": "writer",
        "title": "Çevre projesi",
        "brief": "Sorun, çözüm ve sonuç bölümlerini düzenle. Sunu önizlemesini kullan.",
        "seed": [
          {
            "title": "Mahallemizde bir sorun",
            "text": ""
          },
          {
            "title": "Ne yapabiliriz?",
            "text": ""
          },
          {
            "title": "Sonuç önerisi",
            "text": ""
          }
        ],
        "minimum": 30,
        "mode": "sunu"
      },
      {
        "type": "decision",
        "title": "Sınıf projektörü",
        "brief": "Projeksiyonda ince sarı metin beyaz zeminde kayboluyor. Neyi değiştirirsin?",
        "answer": "Açık zeminde daha koyu ve okunaklı yazı kullanırım.",
        "options": [
          "Metni küçültürüm.",
          "Sarı metnin üstüne daha açık sarı eklerim."
        ],
        "feedback": "Yeterli kontrast, uzaktan ve farklı ışık koşullarında okumayı kolaylaştırır."
      }
    ]
  },
  {
    "week": 14,
    "title": "Ağlar ve iletişim",
    "category": "İnternet ve güvenlik",
    "summary": "Bilgisayar ağı, cihazların bilgi ve kaynak paylaşması için kurulur. Okuldaki bilgisayarlar bir yazıcıya ağ üzerinden erişebilir.",
    "activity": "Bir okul ağını çiz. İki bilgisayar, yazıcı ve yönlendirici ekle. Bir dosyanın yazıcıya ulaşma yolunu oklarla göster.",
    "quiz": [
      {
        "prompt": "Ağdaki cihazlar ne yapabilir?",
        "correct": "Veri ve yazıcı gibi kaynakları paylaşabilir.",
        "distractors": [
          "Birbirleriyle yalnızca elektrik kesilince iletişim kurar.",
          "Mutlaka aynı marka olmak zorundadır."
        ],
        "explanation": "Bilgisayar ağı, cihazların bilgi ve kaynak paylaşması için kurulur. Okuldaki bilgisayarlar bir yazıcıya ağ üzerinden erişebilir."
      },
      {
        "prompt": "Ağlar arasında bilgi gönderen cihaz hangisidir?",
        "correct": "Yönlendirici.",
        "distractors": [
          "Fare.",
          "Monitör."
        ],
        "explanation": "Cihazların veri veya kaynak paylaşması için kurulan bağlantı."
      },
      {
        "prompt": "“Anahtar” kavramını en iyi açıklayan ifade hangisidir?",
        "correct": "Yerel ağdaki cihazlar arasında veri aktarımına yardım eder.",
        "distractors": [
          "Cihazların veri veya kaynak paylaşması için kurulan bağlantı.",
          "Ağlar arasında veriyi uygun hedefe yönlendirir."
        ],
        "explanation": "Yerel ağdaki cihazlar arasında veri aktarımına yardım eder."
      }
    ],
    "concepts": [
      {
        "term": "Ağ",
        "text": "Cihazların veri veya kaynak paylaşması için kurulan bağlantı."
      },
      {
        "term": "Anahtar",
        "text": "Yerel ağdaki cihazlar arasında veri aktarımına yardım eder."
      },
      {
        "term": "Yönlendirici",
        "text": "Ağlar arasında veriyi uygun hedefe yönlendirir."
      }
    ],
    "labs": [
      {
        "type": "network",
        "title": "Okul yazıcısına gönder",
        "brief": "Bilgisayardan çıkan veriyi okul yazıcısına doğru bağlantılarla ulaştır.",
        "path": [
          "Bilgisayar",
          "Ağ anahtarı",
          "Okul yazıcısı"
        ],
        "feedback": "Yerel yazıcıya ulaşmak için okul ağının dışına çıkmak gerekmez."
      },
      {
        "type": "network",
        "title": "İnternette bir sayfa aç",
        "brief": "Sınıf bilgisayarından istek gönderen yolu kur.",
        "path": [
          "Bilgisayar",
          "Ağ anahtarı",
          "Yönlendirici",
          "İnternet"
        ],
        "feedback": "Ağ anahtarı yerel trafiği, yönlendirici ağlar arası trafiği işler."
      },
      {
        "type": "network",
        "title": "İki sınıf dosya paylaşsın",
        "brief": "Bir sınıfın bilgisayarını diğer sınıfın yerel dosya sunucusuna bağla.",
        "path": [
          "Sınıf A",
          "Ana ağ anahtarı",
          "Sınıf B anahtarı",
          "Dosya sunucusu"
        ],
        "feedback": "Aynı okulda birden çok ağ anahtarı yerel bağlantıları büyütebilir."
      }
    ]
  },
  {
    "week": 15,
    "title": "Kablolu ve kablosuz bağlantılar",
    "category": "İnternet ve güvenlik",
    "summary": "Kablolu ağlarda veri fiziksel bağlantıyla taşınır. Wi-Fi gibi kablosuz ağlarda cihazlar radyo dalgalarıyla iletişim kurar. Uygun bağlantı, cihazın konumuna ve ihtiyacına bağlıdır.",
    "activity": "Bir ev krokisi çiz. Sabit bilgisayar ve tablet için bağlantı yöntemi önerip nedenini açıkla.",
    "quiz": [
      {
        "prompt": "Wi-Fi hangi tür bağlantıya örnektir?",
        "correct": "Kablosuz ağ bağlantısına.",
        "distractors": [
          "Yalnızca elektrik kablosuyla kurulan bağlantıya.",
          "USB bellek üzerinden dosya saklamaya."
        ],
        "explanation": "Kablolu ağlarda veri fiziksel bağlantıyla taşınır. Wi-Fi gibi kablosuz ağlarda cihazlar radyo dalgalarıyla iletişim kurar. Uygun bağlantı, cihazın konumuna ve ihtiyacına bağlıdır."
      },
      {
        "prompt": "Taşınan bir tablet için hangi bağlantı daha pratiktir?",
        "correct": "Wi-Fi.",
        "distractors": [
          "HDMI.",
          "Ekran kablosu."
        ],
        "explanation": "Kablolu yerel ağlarda kullanılan bir bağlantı teknolojisi."
      },
      {
        "prompt": "“Wi-Fi” kavramını en iyi açıklayan ifade hangisidir?",
        "correct": "Cihazların kablosuz yerel ağa bağlanmasını sağlayan teknoloji.",
        "distractors": [
          "Kablolu yerel ağlarda kullanılan bir bağlantı teknolojisi.",
          "Kablosuz cihazların ağa katılmasına yardımcı olan cihaz."
        ],
        "explanation": "Cihazların kablosuz yerel ağa bağlanmasını sağlayan teknoloji."
      }
    ],
    "concepts": [
      {
        "term": "Ethernet",
        "text": "Kablolu yerel ağlarda kullanılan bir bağlantı teknolojisi."
      },
      {
        "term": "Wi-Fi",
        "text": "Cihazların kablosuz yerel ağa bağlanmasını sağlayan teknoloji."
      },
      {
        "term": "Erişim noktası",
        "text": "Kablosuz cihazların ağa katılmasına yardımcı olan cihaz."
      }
    ],
    "labs": [
      {
        "type": "network",
        "title": "Tableti ağa bağla",
        "brief": "Tablet için erişim noktası üzerinden okul ağına giden yolu kur.",
        "path": [
          "Tablet",
          "Erişim noktası",
          "Yönlendirici",
          "İnternet"
        ],
        "feedback": "Tablet erişim noktasına kablosuz, diğer altyapı cihazlarına kablolu bağlantılarla ulaşabilir."
      },
      {
        "type": "order",
        "title": "Ethernet renk sırası",
        "brief": "T568B için soldan sağa sekiz rengi çalışma panosuna yerleştir.",
        "steps": [
          "Beyaz-turuncu",
          "Turuncu",
          "Beyaz-yeşil",
          "Mavi",
          "Beyaz-mavi",
          "Yeşil",
          "Beyaz-kahverengi",
          "Kahverengi"
        ],
        "feedback": "Bağlayıcının iki ucunda uygun standart ve doğru pin sırası kontrol edilir."
      },
      {
        "type": "build",
        "title": "Bağlantı danışmanı",
        "brief": "Her cihaz için kullanım durumuna uygun bağlantıyı seç.",
        "slots": [
          {
            "name": "Hareket eden tablet",
            "correct": "Wi-Fi",
            "options": [
              "Ethernet kablosu",
              "HDMI"
            ]
          },
          {
            "name": "Sabit laboratuvar bilgisayarı",
            "correct": "Ethernet kablosu",
            "options": [
              "Ses kablosu",
              "USB bellek"
            ]
          },
          {
            "name": "Sınıfa kablosuz ağ ulaştırma",
            "correct": "Erişim noktası",
            "options": [
              "Klavye",
              "Monitör"
            ]
          }
        ],
        "feedback": "Aygıtın hareketliliği ve ağın gereksinimi kararını etkiler."
      }
    ]
  },
  {
    "week": 16,
    "title": "İnternette araştırma",
    "category": "İnternet ve güvenlik",
    "summary": "Açık ve belirgin anahtar kelimeler uygun sonuçlar bulmayı kolaylaştırır. Bir sayfaya güvenmeden önce yazarı, tarihi ve bilgiyi destekleyen kanıtları kontrol ederiz.",
    "activity": "Aynı konuyu iki farklı arama ifadesiyle araştır. Bulduğun iki sayfanın yazarını ve tarihini karşılaştır.",
    "quiz": [
      {
        "prompt": "Bir bilginin güvenilirliğini kontrol etmek için ne yaparsın?",
        "correct": "Kaynağı inceler ve başka güvenilir kaynaklarla karşılaştırırım.",
        "distractors": [
          "Sadece ilk sırada çıkmasına bakarım.",
          "Bir görseli varsa doğru kabul ederim."
        ],
        "explanation": "Açık ve belirgin anahtar kelimeler uygun sonuçlar bulmayı kolaylaştırır. Bir sayfaya güvenmeden önce yazarı, tarihi ve bilgiyi destekleyen kanıtları kontrol ederiz."
      },
      {
        "prompt": "Arama sonucunda hangi bilgi sayfanın güncelliğini değerlendirmeye yardım eder?",
        "correct": "Yayımlanma veya güncellenme tarihi.",
        "distractors": [
          "Arka plan rengi.",
          "Yazı tipinin adı."
        ],
        "explanation": "Web sayfalarını açan uygulama."
      },
      {
        "prompt": "“Arama motoru” kavramını en iyi açıklayan ifade hangisidir?",
        "correct": "Bir sorguya uygun olabilecek sayfaları listeler.",
        "distractors": [
          "Web sayfalarını açan uygulama.",
          "Yazar, tarih ve kanıtları inceleyip doğrulama."
        ],
        "explanation": "Bir sorguya uygun olabilecek sayfaları listeler."
      }
    ],
    "concepts": [
      {
        "term": "Tarayıcı",
        "text": "Web sayfalarını açan uygulama."
      },
      {
        "term": "Arama motoru",
        "text": "Bir sorguya uygun olabilecek sayfaları listeler."
      },
      {
        "term": "Kaynak kontrolü",
        "text": "Yazar, tarih ve kanıtları inceleyip doğrulama."
      }
    ],
    "labs": [
      {
        "type": "decision",
        "title": "Güvenilir kaynak dedektifi",
        "brief": "Yağmur ölçümü yapan resmî bir kurumun verisiyle bir sosyal medya söylentisi çelişiyor. Hangisini öncelikle incelersin?",
        "answer": "Kurum verisinin ölçüm tarihi ve yöntemini.",
        "options": [
          "Paylaşımın beğeni sayısını.",
          "İlk sıradaki görselin rengini."
        ],
        "feedback": "Kurumsal kaynakta dahi tarih, düzenleyen kişi veya kurum ve yöntem kontrol edilmelidir."
      },
      {
        "type": "decision",
        "title": "Arama sorgusunu daralt",
        "brief": "Ankara’da öğrenciye açık bilim müzesi etkinlikleri arıyorsun. En belirgin arama hangisi?",
        "answer": "Ankara bilim müzesi öğrenci etkinlikleri",
        "options": [
          "eğlence",
          "internette her şey"
        ],
        "feedback": "Konum ve etkinlik türü gibi ayırt edici sözcükleri birlikte kullanmak sonuçları daraltır."
      },
      {
        "type": "order",
        "title": "İddianın izini sür",
        "brief": "Bir duyurunun gerçekliğini nasıl araştıracağını sırala.",
        "steps": [
          "İddiayı ve tarihini belirle",
          "Asıl kaynağı bul",
          "Bağımsız bir kaynakla karşılaştır",
          "Kullanırsan kaynak bilgisi ekle"
        ],
        "feedback": "Kaynağı ve tarihi açık olan iddialar daha kolay denetlenebilir."
      }
    ]
  },
  {
    "week": 17,
    "title": "Dijital etik ve yapay zekâ",
    "category": "Yapay zekâ",
    "summary": "Bir dijital içerik üretirken kişisel verileri korur ve kullanılan kaynakları belirtiriz. Yapay zekâ yanıtlarını kontrol etmek ve verilen görevin kurallarına uymak bizim sorumluluğumuzdur.",
    "activity": "Yapay zekâ yardımıyla hazırlanmış bir okul ödevi için kaynak ve yardım açıklaması yaz.",
    "quiz": [
      {
        "prompt": "Yapay zekâdan aldığın bir bilgiyi ödevine eklemeden önce ne yapmalısın?",
        "correct": "Güvenilir kaynaklarla doğrulamalısın.",
        "distractors": [
          "Metni aynen alıp kesin doğru kabul etmelisin.",
          "Yazıyı büyütmen yeterlidir."
        ],
        "explanation": "Bir dijital içerik üretirken kişisel verileri korur ve kullanılan kaynakları belirtiriz. Yapay zekâ yanıtlarını kontrol etmek ve verilen görevin kurallarına uymak bizim sorumluluğumuzdur."
      },
      {
        "prompt": "Görseli tarif etmekle paylaşma izni almak aynı mıdır?",
        "correct": "Hayır, paylaşım koşulları ayrıca kontrol edilir.",
        "distractors": [
          "Evet, tarif etmek izin yerine geçer.",
          "Görsel küçükse izne gerek kalmaz."
        ],
        "explanation": "Bir eseri üreten kişinin eserle ilgili hakları."
      },
      {
        "prompt": "“Bağlam” kavramını en iyi açıklayan ifade hangisidir?",
        "correct": "Bir bilginin içinde yer aldığı koşullar.",
        "distractors": [
          "Bir eseri üreten kişinin eserle ilgili hakları.",
          "Bir çalışma hazırlanırken kullanılan yardımı ve kaynakları açıkça belirtme."
        ],
        "explanation": "Bir bilginin içinde yer aldığı koşullar."
      }
    ],
    "concepts": [
      {
        "term": "Telif hakkı",
        "text": "Bir eseri üreten kişinin eserle ilgili hakları."
      },
      {
        "term": "Bağlam",
        "text": "Bir bilginin içinde yer aldığı koşullar."
      },
      {
        "term": "Şeffaflık",
        "text": "Bir çalışma hazırlanırken kullanılan yardımı ve kaynakları açıkça belirtme."
      }
    ],
    "labs": [
      {
        "type": "decision",
        "title": "Sunumda bir görsel",
        "brief": "Bir arkadaşın bir görsel buldu, fakat kullanım koşulları belirsiz. Ne yaparsın?",
        "answer": "Koşulları araştırır veya izinli bir görsel seçerim.",
        "options": [
          "Görsel internetteyse serbestçe kullanırım.",
          "Köşesine kendi adımı eklerim."
        ],
        "feedback": "Çevrim içi erişilebilirlik, yeniden kullanma izniyle aynı şey değildir."
      },
      {
        "type": "decision",
        "title": "YZ kaynak gösterebilir mi?",
        "brief": "Bir yapay zekâ bir kitap adı yazdı fakat katalogda bulamadın. Nasıl ilerlersin?",
        "answer": "Gerçek ve doğrulanmış başka bir kaynak ararım.",
        "options": [
          "Kitap adını kaynakçamda tutarım.",
          "Yazı biçimini değiştirip kesin bilgi olarak sunarım."
        ],
        "feedback": "Yapay zekâ gerçek gibi görünen yanlış kaynaklar üretebilir."
      },
      {
        "type": "build",
        "title": "Dijital etik kurulu",
        "brief": "Üç durumda uygun kararı seç.",
        "slots": [
          {
            "name": "Arkadaşının sesi videoda",
            "correct": "İzin iste",
            "options": [
              "İzinsiz yayımla",
              "Sesi başkasının adıyla yayımla"
            ]
          },
          {
            "name": "Ödevde bir araçtan yardım aldın",
            "correct": "Yardımı açıkla",
            "options": [
              "Bütün çalışmayı kendine yaz",
              "Kaynakları çıkar"
            ]
          },
          {
            "name": "Bir tarih hatalı görünüyor",
            "correct": "Doğrula",
            "options": [
              "Tahmin et",
              "Gizle"
            ]
          }
        ],
        "feedback": "Rıza, şeffaflık ve doğruluk birbirini tamamlar."
      }
    ]
  },
  {
    "week": 18,
    "title": "Dijital güvenlik",
    "category": "İnternet ve güvenlik",
    "summary": "Acele ettiren veya kişisel bilgi isteyen mesajlara dikkat ederiz. Bilinmeyen bir bağlantıyı açmadan önce göndereni başka bir yoldan kontrol etmek iyi bir adımdır.",
    "activity": "Bir ödül kazandığını söyleyen ve parola isteyen bir mesaj hayal et. Şüpheli bulduğun iki işareti yaz.",
    "quiz": [
      {
        "prompt": "Tanımadığın biri mesajla parolanı isterse ne yaparsın?",
        "correct": "Parolayı paylaşmam ve güvendiğim bir yetişkine haber veririm.",
        "distractors": [
          "Yalnızca ilk yarısını paylaşırım.",
          "Mesajın gönderdiği bağlantıya parolamı girerim."
        ],
        "explanation": "Acele ettiren veya kişisel bilgi isteyen mesajlara dikkat ederiz. Bilinmeyen bir bağlantıyı açmadan önce göndereni başka bir yoldan kontrol etmek iyi bir adımdır."
      },
      {
        "prompt": "Ortak bir bilgisayarda işin bitince ne yapmalısın?",
        "correct": "Hesabından çıkış yapmalısın.",
        "distractors": [
          "Parolanı ekranda bırakmalısın.",
          "Sonraki kişi için hesabı açık tutmalısın."
        ],
        "explanation": "Birini kandırarak kişisel bilgi vermeye zorlama girişimi."
      },
      {
        "prompt": "“Çok adımlı doğrulama” kavramını en iyi açıklayan ifade hangisidir?",
        "correct": "Hesap girişinde birden çok doğrulama adımı kullanılması.",
        "distractors": [
          "Birini kandırarak kişisel bilgi vermeye zorlama girişimi.",
          "Uzun, benzersiz ve kolay tahmin edilemeyen parola."
        ],
        "explanation": "Hesap girişinde birden çok doğrulama adımı kullanılması."
      }
    ],
    "concepts": [
      {
        "term": "Kimlik avı",
        "text": "Birini kandırarak kişisel bilgi vermeye zorlama girişimi."
      },
      {
        "term": "Çok adımlı doğrulama",
        "text": "Hesap girişinde birden çok doğrulama adımı kullanılması."
      },
      {
        "term": "Güçlü parola",
        "text": "Uzun, benzersiz ve kolay tahmin edilemeyen parola."
      }
    ],
    "labs": [
      {
        "type": "decision",
        "title": "Sahte ödül mesajı",
        "brief": "Mesaj şu anda parolanı verirsen ödül kazanacağını iddia ediyor. Hangi adımı atarsın?",
        "answer": "Mesajı açmadan güvenilir bir yetişkine bildiririm.",
        "options": [
          "Parolamı gönderirim.",
          "Bağlantıyı sınıf grubuna yollarım."
        ],
        "feedback": "Acele ettiren ve parola isteyen mesaj, kimlik avı işaretleri taşır."
      },
      {
        "type": "build",
        "title": "Hesap güvenliğini planla",
        "brief": "Tamamen kurgusal hesaplar için doğru uygulamaları seç.",
        "slots": [
          {
            "name": "Okul hesabı için parola",
            "correct": "Uzun ve benzersiz parola",
            "options": [
              "Her yerde kullanılan aynı parola",
              "Ad ve doğum yılı"
            ]
          },
          {
            "name": "Ek giriş kontrolü",
            "correct": "İkinci doğrulama adımı",
            "options": [
              "Parolayı açık bir postere yazmak",
              "Parolayı grup sohbetine göndermek"
            ]
          },
          {
            "name": "Ortak bilgisayar",
            "correct": "Çalışma bitince oturumu kapat",
            "options": [
              "Girişi açık unut",
              "Başkasının hesabını kullan"
            ]
          }
        ],
        "feedback": "Benzersiz parola, ek doğrulama ve oturumu kapatma birlikte koruma sağlar."
      },
      {
        "type": "order",
        "title": "Şüpheli bildirime yanıt",
        "brief": "Bir uygulamanın olağan dışı giriş uyarısını güvenli biçimde incele.",
        "steps": [
          "Mesajdaki bağlantıya dokunma",
          "Hizmetin bilinen adresinden aç",
          "Hesap güvenlik bildirimini kontrol et",
          "Bir yetişkinden destek al"
        ],
        "feedback": "Hizmete mesajdaki bağlantı yerine bilinen güvenilir yoldan erişmek riski azaltır."
      }
    ]
  },
  {
    "week": 19,
    "title": "Yapay zekânın kullanım alanları",
    "category": "Yapay zekâ",
    "summary": "Yapay zekâ çeviri, ses tanıma ve öneri sistemleri gibi alanlarda kullanılabilir. Bir uygulamanın yararı, hangi görevi üstlendiğine ve sonuçlarının nasıl kontrol edildiğine bağlıdır.",
    "activity": "Günlük yaşamdan bir yapay zekâ örneği seç. Girdi, üretilen çıktı ve insan kontrolü için birer örnek yaz.",
    "quiz": [
      {
        "prompt": "Ses tanıma uygulamasının girdisi hangisidir?",
        "correct": "İnsanın konuşma sesi.",
        "distractors": [
          "Yazıcının kâğıt boyutu.",
          "Ekranın parlaklık ayarı."
        ],
        "explanation": "Yapay zekâ çeviri, ses tanıma ve öneri sistemleri gibi alanlarda kullanılabilir. Bir uygulamanın yararı, hangi görevi üstlendiğine ve sonuçlarının nasıl kontrol edildiğine bağlıdır."
      },
      {
        "prompt": "Bir ses tanıma aracında çıktı hangi türde olabilir?",
        "correct": "Konuşmanın yazıya dökülmüş biçimi.",
        "distractors": [
          "Tablet şarj kablosu.",
          "Priz girişindeki voltaj."
        ],
        "explanation": "Bir sistemin işlem yapmak için aldığı veri."
      },
      {
        "prompt": "“Çıktı” kavramını en iyi açıklayan ifade hangisidir?",
        "correct": "Sistemin verdiği tahmin, öneri veya sonuç.",
        "distractors": [
          "Bir sistemin işlem yapmak için aldığı veri.",
          "Bir uygulamanın sonuçlarına güvenmeden önce bilmemiz gereken koşul."
        ],
        "explanation": "Sistemin verdiği tahmin, öneri veya sonuç."
      }
    ],
    "concepts": [
      {
        "term": "Girdi",
        "text": "Bir sistemin işlem yapmak için aldığı veri."
      },
      {
        "term": "Çıktı",
        "text": "Sistemin verdiği tahmin, öneri veya sonuç."
      },
      {
        "term": "Sınır",
        "text": "Bir uygulamanın sonuçlarına güvenmeden önce bilmemiz gereken koşul."
      }
    ],
    "labs": [
      {
        "type": "model",
        "title": "Dijital sera",
        "brief": "Nem ve sıcaklık benzerliğine göre sulama kararı alan basit bir model kur.",
        "xLabel": "Toprak nemi",
        "yLabel": "Sıcaklık",
        "points": [
          {
            "label": "Sula",
            "x": 2,
            "y": 7
          },
          {
            "label": "Sula",
            "x": 3,
            "y": 6
          },
          {
            "label": "Bekle",
            "x": 7,
            "y": 4
          },
          {
            "label": "Bekle",
            "x": 8,
            "y": 5
          }
        ],
        "testX": 3,
        "testY": 8
      },
      {
        "type": "build",
        "title": "Uygulamaya göre girdi seç",
        "brief": "Üç uygulamaya işine yarayan girdiyi ver.",
        "slots": [
          {
            "name": "Konuşmayı yazıya çevir",
            "correct": "Ses",
            "options": [
              "Sunu başlığı",
              "Tablo rengi"
            ]
          },
          {
            "name": "Yol yoğunluğunu tahmin et",
            "correct": "Trafik ölçümleri",
            "options": [
              "Kitap etiketleri",
              "Piksel fırçası"
            ]
          },
          {
            "name": "Bulutları sınıflandır",
            "correct": "Gökyüzü görüntüsü",
            "options": [
              "Klavye dili",
              "Dosya adı"
            ]
          }
        ],
        "feedback": "Veri türü ile görev arasındaki uyum, bir uygulamanın çalışması için önemlidir."
      },
      {
        "type": "decision",
        "title": "Durak önerisi",
        "brief": "Bir ulaşım uygulaması çalışmayan bir durağı öneriyor. Ne yaparsın?",
        "answer": "Güncel durak bilgisini yetkili kaynaktan kontrol ederim.",
        "options": [
          "Öneri kesin doğrudur diye düşünürüm.",
          "Uygulamayı daha hızlı çalıştırırım."
        ],
        "feedback": "Veri eskiyse otomatik öneri de eskimiş olabilir."
      }
    ]
  },
  {
    "week": 20,
    "title": "Yapay zekâ nasıl öğrenir?",
    "category": "Yapay zekâ",
    "summary": "Bir model, örnek verilerdeki örüntüleri öğrenir. Modeli yeni örneklerle denemek, daha önce görmediği durumlarda ne kadar iyi çalıştığını anlamaya yardım eder.",
    "activity": "Kâğıda iki sınıf halinde sekiz şekil çiz. Bir arkadaşına altı örnekle kuralı öğret, kalan iki örnekle kuralı sınayın.",
    "quiz": [
      {
        "prompt": "Bir modelin yeni örneklerde nasıl çalıştığını nasıl ölçersin?",
        "correct": "Eğitimde kullanmadığın örnekleri göstererek.",
        "distractors": [
          "Sadece ezberlediği örnekleri tekrar göstererek.",
          "Bir tahminde bulunduğu anda doğru kabul ederek."
        ],
        "explanation": "Bir model, örnek verilerdeki örüntüleri öğrenir. Modeli yeni örneklerle denemek, daha önce görmediği durumlarda ne kadar iyi çalıştığını anlamaya yardım eder."
      },
      {
        "prompt": "Bir örnekte model yanlış tahmin yaptı. Bu neyi gösterir?",
        "correct": "Tahminin yeni örneklerle kontrol edilmesi gerektiğini.",
        "distractors": [
          "Veri girmek artık yasaktır.",
          "Bütün örneklerin etiketleri her zaman doğrudur."
        ],
        "explanation": "Bir örneğin ait olduğu sınıfı gösteren ad."
      },
      {
        "prompt": "“Eğitim örneği” kavramını en iyi açıklayan ifade hangisidir?",
        "correct": "Modelin karşılaştırma veya öğrenmede kullandığı örnek.",
        "distractors": [
          "Bir örneğin ait olduğu sınıfı gösteren ad.",
          "Daha önce eğitimde kullanılmamış yeni ölçüm."
        ],
        "explanation": "Modelin karşılaştırma veya öğrenmede kullandığı örnek."
      }
    ],
    "concepts": [
      {
        "term": "Etiket",
        "text": "Bir örneğin ait olduğu sınıfı gösteren ad."
      },
      {
        "term": "Eğitim örneği",
        "text": "Modelin karşılaştırma veya öğrenmede kullandığı örnek."
      },
      {
        "term": "Test örneği",
        "text": "Daha önce eğitimde kullanılmamış yeni ölçüm."
      },
      {
        "term": "En yakın komşu",
        "text": "Bir yeni örneği en yakın bilinen örneğin sınıfıyla tahmin etme yöntemi."
      }
    ],
    "labs": [
      {
        "type": "model",
        "title": "Meyve laboratuvarı",
        "brief": "Örnekleri modele yükle. Yeni meyvenin ölçülerinden hangi etiketi tahmin ettiğini gör.",
        "xLabel": "Boyut",
        "yLabel": "Renk puanı",
        "points": [
          {
            "label": "Elma",
            "x": 4,
            "y": 8
          },
          {
            "label": "Elma",
            "x": 5,
            "y": 8
          },
          {
            "label": "Armut",
            "x": 7,
            "y": 3
          },
          {
            "label": "Armut",
            "x": 8,
            "y": 4
          }
        ],
        "testX": 5,
        "testY": 7
      },
      {
        "type": "model",
        "title": "Dengeli veri deneyi",
        "brief": "Önce bir sınıfı temsil eden az örnekle dene. Ardından iki sınıf için dengeli noktalar getir.",
        "xLabel": "Kanat genişliği",
        "yLabel": "Gövde boyu",
        "points": [
          {
            "label": "Küçük kuş",
            "x": 2,
            "y": 2
          },
          {
            "label": "Küçük kuş",
            "x": 3,
            "y": 4
          },
          {
            "label": "Büyük kuş",
            "x": 7,
            "y": 8
          },
          {
            "label": "Büyük kuş",
            "x": 9,
            "y": 7
          }
        ],
        "testX": 6,
        "testY": 7
      },
      {
        "type": "model",
        "title": "Geri dönüşüm ayırıcısı",
        "brief": "Kurgusal sensör ölçümlerini sınıflandır. Sınırdaki değerleri değiştirmeyi dene.",
        "xLabel": "Ağırlık puanı",
        "yLabel": "Esneklik",
        "points": [
          {
            "label": "Kâğıt",
            "x": 2,
            "y": 8
          },
          {
            "label": "Kâğıt",
            "x": 3,
            "y": 9
          },
          {
            "label": "Sert plastik",
            "x": 7,
            "y": 3
          },
          {
            "label": "Sert plastik",
            "x": 8,
            "y": 2
          }
        ],
        "testX": 5,
        "testY": 6
      },
      {
        "type": "robot",
        "title": "Toplama rotası",
        "brief": "Modelin sonucunu alan robotu geri dönüşüm kutusuna ulaştır.",
        "start": 24,
        "goal": 11,
        "walls": [
          7,
          8,
          13,
          14,
          20,
          21,
          27
        ]
      }
    ]
  }
];
