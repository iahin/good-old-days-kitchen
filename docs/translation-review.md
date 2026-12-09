# Tagalog and Kapampangan translation review

The English menu and descriptions supplied the reference for ingredients, cooking methods, service offerings, and ordering actions. Brand and signature dish names retain their identity across languages. The revised customer-facing copy generally uses polite plural address. Common terms such as WhatsApp, buffet, and catering remain recognizable.

## Corrections that affect meaning or an action

| Language and location | Original wording | What a customer could misunderstand | Replacement or corrected phrase |
| --- | --- | --- | --- |
| Tagalog ? bangus | Inihaw na bangus | The menu specifies oven-baked fish. *Inihaw* suggests cooking over a grill or direct heat. | Bangus na niluto sa hurno |
| Tagalog ? Shanghai rolls | pinirito hanggang golden | The original also omitted that the rolls are served hot. | pinirito hanggang maging ginintuang kayumanggi at inihahain nang mainit |
| Tagalog ? contact heading | Balak natin ang susunod ninyong event | This reads like a statement about an intention. The headline invites the reader to plan together. | Planuhin natin ang susunod ninyong handaan |
| Tagalog ? event invitation | Usapan natin ang menu ninyo | *Usapan* is normally a noun here. The invitation needs the verb *pag-usapan*. | Pag-usapan natin ang inyong menu. |
| Tagalog ? dish controls | Dagdagan ng isa Sipo Egg | Appending a dish name to the old label produced an incomplete phrase. | Dagdagan ng isa ang Sipo Egg |
| Kapampangan ? hero | mayumu at masagana | *Mayumu* means sweet. That describes a flavor and introduces a claim about the whole menu. | sagana ing balang hain |
| Kapampangan ? contact heading | ing anak yung event | *Anak* refers to a child. The English means the customer's next event. | ing tutuki yung handaan |
| Kapampangan ? fried chicken | Malutu a fried chicken | *Malutu* can mean red. The English describes crispy skin. | Pritung manuk a malutung ing balat |
| Kapampangan ? beef lengua | masustansya a sarsa | The source describes a savory sauce. The old description introduced a nutritional claim. | manyaman a sarsa |
| Kapampangan ? bangus | Bangus a inaba at atlungan salted egg at gulayan | The cooking method and the placement of the salted egg and vegetables were unclear. | Bangus a linutu king oven, atin yang ebun buru at gule king babo. |
| Kapampangan ? event size | dakal man o mababa | This mixes a quantity with height or level. The English describes a small or large gathering. | malati man o maragul |
| Kapampangan ? menu note | pisu king balang tray | The customer is asking for the price per tray. The currency word obscures that request. | presyu ning balang bandehadu |
| Kapampangan ? inquiry closing | Malaus a salamat! | The familiar expression for thanks uses *dakal*. | Dakal a salamat pu! |
| Both ? inquiry channels | WhatsApp o Messenger | The site provides a WhatsApp contact and has no configured Messenger destination. The English copy made the same promise. | The booking text now names WhatsApp in all three languages. |

The cooking terminology was cross-checked against [the Tagalog dictionary entry for ihaw](https://www.tagalog-dictionary.com/search?word=ihaw). The distinction between sweetness and generous servings draws on [Forman's Kapampangan Dictionary](https://zorc.net/rdzorc/KAPAMPANGAN~PAMPANGO/Kapampangan_Dictionary%5BForman-1971%29.pdf#page=153). Child, next, and the cooking vocabulary were checked against [Speaking Kapampangan](https://dokumen.pub/speaking-kapampangan-9780824885922.html).

## Editorial choices and remaining review

The headline, cart, and event invitation now address customers consistently. The review also covers the service names, two English taglines, menu descriptions, image descriptions, control labels, and the WhatsApp inquiry that opens outside the site. The shorter button labels, spelling choices such as *kuwento*, and retained English loanwords are editorial choices. Regional or conversational alternatives can also be valid.

A native Kapampangan speaker has not reviewed the finished copy. The kitchen's preferred hospitality language, the description of the salted-egg dish, and the phrasing of the quantity controls merit particular attention. Word references support individual corrections, while the full sentences remain editorial translations.

## Field-by-field edits

Each row shows the text previously in the app and its replacement. The key identifies the entry in the locale JSON file. The quantity labels use the selected dish name in place of `{dish}`. Brand names, equivalent labels, and other fields whose wording was retained are omitted.

### Tagalog

65 existing entries changed. The following table includes both meaning corrections and wording improvements.

| Key | Previous | Revised |
| --- | --- | --- |
| `nav.cta` | Mag-mensahe | Magpadala ng mensahe |
| `hero.eyebrow` | Catering mula Pampanga | Catering mula sa Pampanga |
| `hero.title` | Lutong-bahay na Filipino, sagana sa serving | Lutong-bahay na Pilipino, sagana ang bawat hain |
| `hero.quote` | Because we believe in serving generously | Naniniwala kami sa masaganang paghahain |
| `hero.body` | Mula sa reunions hanggang sa corporate lunch, dinadala ng Good Old Days by Jason's Kitchen ang tunay na lasa ng Kapampangan at Filipino na pagkain sa inyong mesa - puno ang trays, puno ang plato, puno ang puso. | Mula sa mga salu-salo ng pamilya hanggang sa tanghalian sa opisina, hatid ng Good Old Days by Jason's Kitchen ang lutong-bahay na Kapampangan at Pilipino sa inyong hapag. Puno ang bawat bandehado, sagana ang bawat plato. |
| `hero.ctaMenu` | Tingnan ang Menu | Tingnan ang mga putahe |
| `trust.items.0.title` | Sagana ang Serving | Masaganang hain |
| `trust.items.0.desc` | Puno ang plato at trays sa bawat order. | Puno ang bawat plato at bandehado sa bawat order. |
| `trust.items.1.desc` | Kapampangan at Filipino classics, niluto sa tradisyunal na paraan. | Mga paboritong putaheng Kapampangan at Pilipino, niluto sa nakagawiang paraan. |
| `trust.items.2.desc` | Mula sa office lunch hanggang family celebration. | Para sa tanghalian sa opisina at mga pagdiriwang ng pamilya. |
| `trust.items.3.desc` | Mag-message lang sa WhatsApp o Messenger para sa quote. | Magpadala ng mensahe sa WhatsApp para malaman ang presyo. |
| `services.subtitle` | Sabihin lang ang bilang ng bisita at okasyon - kami na ang bahala. | Sabihin lang ninyo kung ano ang okasyon at ilan ang bisita. Kami na ang bahala sa pagkain. |
| `services.items.0.title` | Food Trays | Mga putaheng nakabandehado |
| `services.items.0.desc` | Family-size na trays ng paborito ninyong ulam, handa nang ihain. | Mga bandehado ng paborito ninyong ulam, sapat para sa buong pamilya at handa nang ihain. |
| `services.items.1.title` | Catering Services | Serbisyo sa catering |
| `services.items.1.desc` | Full-service catering na may setup, buffet line, at serving staff. | Kami ang maghahanda ng buffet, mag-aayos ng mesa, at magsisilbi sa mga bisita. |
| `services.items.2.title` | Bento Meals & Packed Meals | Bento at mga pagkaing nakapakete |
| `services.items.2.desc` | Individually packed na meals para sa meeting, seminar, o giveaway. | Mga pagkaing nakabalot nang tig-iisa para sa mga pulong, seminar, o pamigay. |
| `services.items.3.title` | Corporate Lunch | Tanghalian sa opisina |
| `services.items.3.desc` | Maaasahan at on-time na pagkain para sa opisina. | Tanghalian para sa opisina na maaasahan ninyong darating sa oras. |
| `services.items.4.title` | Party & Event Catering | Catering para sa mga handaan |
| `services.items.4.desc` | Kaarawan, reunion, at celebration, malaki man o maliit. | Para sa kaarawan, reunion, at iba pang pagdiriwang, maliit man o malaki. |
| `services.items.5.title` | Family Gatherings & Celebrations | Mga salu-salo ng pamilya |
| `services.items.5.desc` | Lutong-bahay na comfort food para sa mahal ninyo sa buhay. | Lutong-bahay para sa inyong mga mahal sa buhay. |
| `services.items.6.title` | Meetings, Seminars & Training Events | Mga pulong, seminar, at pagsasanay |
| `services.items.6.desc` | Mula coffee-break snacks hanggang full-course meal. | Mula sa meryenda habang nagpapahinga hanggang sa kumpletong pagkain. |
| `services.items.7.title` | Customized Food Orders | Mga espesyal na paluto |
| `services.items.7.desc` | May specific na hiling? Kausapin lang kami. | May gusto ba kayong ipaluto? Pag-usapan natin. |
| `dishes.eyebrow` | Paboritong Ulam | Mga paboritong putahe |
| `dishes.subtitle` | Ilan sa mga ulam na paulit-ulit hinahanap ng aming mga customer. | Ilan ito sa mga putaheng binabalik-balikan ng aming mga bisita. |
| `dishes.items.1.desc` | Crispy na lumpia shanghai, pinirito hanggang golden. | Malutong na lumpiang Shanghai, pinirito hanggang maging ginintuang kayumanggi at inihahain nang mainit. |
| `dishes.items.2.desc` | Malambot na dila ng baka, niluto sa masarap na sarsa. | Dila ng baka na pinakuluan sa malinamnam na sarsa hanggang lumambot. |
| `dishes.items.3.desc` | Malutong na fried chicken na may pandagdag-lasang calamansi. | Pritong manok na malutong ang balat, na may kaunting katas ng kalamansi. |
| `dishes.items.4.desc` | Inihaw na bangus na tinopping ng salted egg at gulay. | Bangus na niluto sa hurno, na may itlog na maalat at gulay sa ibabaw. |
| `dishes.items.5.desc` | Ang paborito naming pancit recipe, puno ng hipon at sariwang gulay. | Ang paborito naming pansit, sagana sa hipon at sariwang gulay. |
| `dishes.note` | Sample lamang ito ng aming menu - mag-message para sa buong listahan at presyo per tray. | Ilan lamang ito sa aming mga putahe. Magpadala ng mensahe para sa buong menu at presyo ng bawat bandehado. |
| `about.eyebrow` | Ang Aming Kwento | Ang aming kuwento |
| `about.paragraphs.0` | Nagsimula ang Good Old Days by Jason's Kitchen sa simpleng paniniwala: dapat saganang ibahagi ang pagkain, tulad ng nakasanayan sa tahanang Kapampangan. | Nagsimula ang Good Old Days by Jason's Kitchen sa isang simpleng paniniwala. Mas masarap ang pagkain kapag masaganang ibinabahagi, gaya ng nakasanayan sa mga tahanang Kapampangan. |
| `about.paragraphs.1` | Niluluto namin ang mga ulam na kinalakihan namin - yung lumalabas sa reunion, fiesta, at Linggong tanghalian - at dinadala ito sa inyong event, opisina, o mesa ng pamilya. | Inihahanda namin para sa inyong handaan, opisina, o hapag-kainan ang mga putaheng kinalakihan namin sa mga reunion, pista, at tanghalian tuwing Linggo. |
| `about.paragraphs.2` | Isang tray man ng pancit para sa maliit na gathering o full catering para sa isandaang bisita, niluluto namin ang bawat order na parang para sa sarili naming pamilya. | Isang bandehado man ng pansit para sa maliit na salu-salo o buong handaan para sa isang daang bisita, nagluluto kami na para bang sarili naming pamilya ang kakain. |
| `about.values.0.desc` | Puno ang serving, walang shortcut. | Sagana ang hain at walang minamadali sa pagluluto. |
| `about.values.1.desc` | Recipes na nakaugat sa lutong-bahay na Kapampangan at Filipino. | Mga resipeng nag-ugat sa lutong-bahay na Kapampangan at Pilipino. |
| `about.values.2.title` | Init ng Damdamin | Malasakit |
| `about.values.2.desc` | Pagkaing gawa para ibahagi sa mga mahal mo sa buhay. | Pagkaing pinagsasaluhan ng inyong mga mahal sa buhay. |
| `contact.title` | Balak natin ang susunod ninyong event | Planuhin natin ang susunod ninyong handaan |
| `contact.subtitle` | Mag-message para sa quote - masaya kaming tumulong sa pagplano ng menu. | Humingi ng tantiya sa gastos. Tutulungan namin kayong pumili ng mga putahe. |
| `contact.area` | Pampanga at karatig na lugar | Pampanga at mga karatig na lugar |
| `contact.tipsTitle` | Kapag nag-message kayo, isama sana ang: | Kapag nagpadala kayo ng mensahe, pakisama ang mga sumusunod |
| `contact.tips.0` | Petsa at oras ng event | Petsa at oras ng handaan |
| `contact.tips.1` | Bilang ng bisita | Bilang ng mga bisita |
| `contact.tips.2` | Gustong ulam o okasyon | Mga gustong putahe o uri ng okasyon |
| `contact.tips.3` | Lugar ng delivery o pickup | Lugar ng paghahatiran o pagkukunan ng order |
| `cta.title` | May balak na event? | May pinaplano ba kayong handaan? |
| `cta.subtitle` | Usapan natin ang menu ninyo - malaki man o maliit, gusto namin kayong lutuan. | Pag-usapan natin ang inyong menu. Maliit man o malaki ang handaan, ikalulugod naming magluto para sa inyo. |
| `cta.button` | Mag-mensahe sa WhatsApp | Magpadala ng mensahe sa WhatsApp |
| `footer.tagline` | Because we believe in serving generously. | Naniniwala kami sa masaganang paghahain. |
| `cart.title` | Iyong Order | Ang inyong order |
| `cart.empty` | Wala pang laman ang order mo. Pindutin ang + sa gustong ulam. | Wala pang laman ang inyong order. Pindutin ang + sa tabi ng putaheng nais ninyong idagdag. |
| `cart.orderButton` | Humingi ng presyo sa WhatsApp | Magtanong ng presyo sa WhatsApp |
| `cart.clearButton` | I-clear | Alisin lahat |
| `cart.add` | Dagdagan ng isa | Dagdagan ng isa ang {dish} |
| `cart.remove` | Bawasan ng isa | Bawasan ng isa ang {dish} |
| `cart.inOrder` | sa order mo | sa inyong order |
| `cart.messageGreeting` | Hi Good Old Days! Gusto ko pong mag-order ng: | Magandang araw, Good Old Days! Gusto ko pong umorder ng mga sumusunod: |
| `cart.messageClosing` | Paki-send po ng presyo at availability. Salamat! | Magkano po ang mga ito, at alin ang puwedeng maorder? Salamat po! |

New entries cover `nav.language`, `contact.inquiry`, `images.hero`, `images.servingLeft`, `images.servingRight`, `preview.title`, `preview.notice`.

### Kapampangan

82 existing entries changed. The following table includes both meaning corrections and wording improvements.

| Key | Previous | Revised |
| --- | --- | --- |
| `nav.about` | Tungkul Kekami | Tungkul kekami |
| `nav.contact` | Sulat Kekami | Kontak |
| `nav.cta` | Sulat Kekami | Mag-message |
| `hero.eyebrow` | Catering a Manibat Pampanga | Catering a manibat king Pampanga |
| `hero.title` | Kapampangan a pamangan, mayumu at masagana | Lutung bale a Pilipinu, sagana ing balang hain |
| `hero.quote` | Because we believe in serving generously | Masagana kaming maghain |
| `hero.body` | Manibat king reunion anggang king corporate lunch, ing Good Old Days by Jason's Kitchen mangdara king tune a lasa ning Kapampangan at Filipino a pamangan king kekayung lamesa - pepnu deng trays, pepnu deng pinggan, pepnu ing kekang pusu. | Para king reunion ning pamilya o tangalian king opisina, idala mi king kekayung lamesa ing lutung bale a Kapampangan at Pilipinu. Punu ing balang bandehadu at balang pinggan. |
| `hero.ctaMenu` | Lawan Deng Ulam | Lawen ing menu |
| `hero.ctaWhatsapp` | Sulat Kekami king WhatsApp | Makipag-chat king WhatsApp |
| `trust.items.0.title` | Masagana a Serving | Masaganang hain |
| `trust.items.0.desc` | Pepnu deng pinggan at trays king balang order. | Punu ing balang pinggan at bandehadu king balang order. |
| `trust.items.1.title` | Lutu-Bale | Lutung bale |
| `trust.items.1.desc` | Kapampangan at Filipino classics, lutu king tradisyunal a paralan. | Deng paboritung lutung Kapampangan at Pilipinu, anti ing pangalutu da king bale. |
| `trust.items.2.title` | Ninumang Okasyon | Para king balang okasyun |
| `trust.items.2.desc` | Manibat king office lunch anggang family celebration. | Manibat king tangalian king opisina angga king handaan ning pamilya. |
| `trust.items.3.title` | Mayabe a Pamibook | Madaling mag-book |
| `trust.items.3.desc` | Sulat kekami king WhatsApp o Messenger para king quote. | Mag-message kayu king WhatsApp ban ikutang ing presyu. |
| `services.eyebrow` | Deng Sinupan Mi | Deng serbisyu mi |
| `services.title` | Catering para king balang okasyon | Catering para king balang okasyun |
| `services.subtitle` | Sabian mu la ing bilang da reng makibung at ing okasyon - kami ne ing bahala. | Sabyan yu kekami nung pilan la reng bisita at nanu ing okasyun. Ikami na ing bahala king pamangan. |
| `services.items.0.title` | Food Trays | Pamangan king bandehadu |
| `services.items.0.desc` | Family-size a trays da reng paborito yung ulam, akakas ne ing pamialan. | Deng paboritu yung lutu, makabandehadu para king mabilug a pamilya at handa nang ihain. |
| `services.items.1.title` | Catering Services | Serbisyu ning catering |
| `services.items.1.desc` | Full-service catering a atin setup, buffet line, at serving staff. | Kumpletung catering, pati ing setup ning buffet at deng magsilbi karing bisita. |
| `services.items.2.title` | Bento Meals & Packed Meals | Bento at pamangan a makapakete |
| `services.items.2.desc` | Individually packed a meals para king meeting, seminar, o giveaway. | Pamangan a makapakete para king balang bisita king meeting o seminar, o bilang pamye. |
| `services.items.3.title` | Corporate Lunch | Tangalian king opisina |
| `services.items.3.desc` | Mayabe at on-time a pamangan para king opisina. | Tangalian para king opisina a daratang king ustung oras. |
| `services.items.4.title` | Party & Event Catering | Catering para kareng handaan |
| `services.items.4.desc` | Kebaitan, reunion, at celebration, dakal man o mababa. | Para king kumpleanyus, reunion, at aliwa pang handaan, malati man o maragul. |
| `services.items.5.title` | Family Gatherings & Celebrations | Handaan ning pamilya |
| `services.items.5.desc` | Lutu-bale a comfort food para karing kekang kaluguran. | Lutung bale para kareng pakamalan yu. |
| `services.items.6.title` | Meetings, Seminars & Training Events | Pulung, seminar, at training |
| `services.items.6.desc` | Manibat king coffee-break snacks anggang full-course meal. | Manibat king merienda angga king kumpletung pamangan. |
| `services.items.7.title` | Customized Food Orders | Deng buri yung ipalutu |
| `services.items.7.desc` | Atin ka bang specific a buri? Pakisabi mu kekami. | Atin kayung buri a ipalutu? Sabyan yu kekami. |
| `dishes.eyebrow` | Paborito Dareng Sasali | Deng paboritu da reng bisita |
| `dishes.title` | Lasa na ning matuang panaun | Ing lasa ning minunang panaun |
| `dishes.subtitle` | Aliwa karing ulam a lagyu-lagyu la reng sasali mikapaintuk. | Oreni ing mapilan kareng lutung balik-balikan da reng bisita mi. |
| `dishes.items.0.desc` | Hipon, ham, at ebun ning pugu a ginisa kayabe deng bayung gulayan. | Ginisang paro, ham, ebun ning pugu, at sariwang gule. |
| `dishes.items.1.desc` | Crispy a lumpia shanghai, pirito anggang malutu. | Malutung a lumpiang Shanghai, pritu anggang maging kulay gintu. Mapali yang ihain. |
| `dishes.items.2.desc` | Malambut a dila ning baka, lutu king masustansya a sarsa. | Malambut a dila ning baka, makalutu king manyaman a sarsa. |
| `dishes.items.3.desc` | Malutu a fried chicken a atin calamansi. | Pritung manuk a malutung ing balat, atin yang ditak a katas ning kalamunding. |
| `dishes.items.4.desc` | Bangus a inaba at atlungan salted egg at gulayan. | Bangus a linutu king oven, atin yang ebun buru at gule king babo. |
| `dishes.items.5.desc` | Ing paborito ming recipe ning pancit, pepnu hipon at bayung gulayan. | Ing paboritu ming pansit, dakal yang paro at sariwang gule. |
| `dishes.note` | Sample yamu iti ning kekaming menu - sulat kekami para king mikakumpletung listahan at pisu king balang tray. | Mapilan la mu reni kareng lutu mi. Mag-message kayu para king kumpletung menu at presyu ning balang bandehadu. |
| `about.eyebrow` | Ing Kekaming Kasalesayan | Ing istorya mi |
| `about.paragraphs.0` | Ing Good Old Days by Jason's Kitchen migumpisa king metung a simpling paniwala: dapat masaganang mibiye ing pamangan, anti karing bale Kapampangan. | Ing Good Old Days by Jason's Kitchen migumpisa ya king metung a simpleng paniwala. Masanting ing maghain nang masagana, anti ing ugali kareng baleng Kapampangan. |
| `about.paragraphs.1` | Lutu mi deng ulam a kayanakan mi - deng milalako king reunion, fiesta, at Lingu a tangdi - at dara mi ini king kekayung event, opisina, o lamesa da reng pamilya. | Ilutu mi para king handaan yu, opisina yu, o pamilya yu deng pamangan a biasa ming kanen kanitang anak kami, kareng reunion, pista, at tangalian ning Dumingu. |
| `about.paragraphs.2` | Metung man a tray ning pancit para king mababa a pamibung o full catering para king dinalan a makibung, lutu mi ing balang order a antimo para king sarili ming pamilya. | Metung mang bandehadu ning pansit para king malating handaan o catering para kareng dinalan a bisita, ilutu mi ing balang order a anti mong para king pamilya mi. |
| `about.valuesTitle` | Ing kekaming panindigan | Deng mahalaga kekami |
| `about.values.0.title` | Kagalangan | Masaganang hain |
| `about.values.0.desc` | Pepnu ing serving, alang shortcut. | Masagana ing balang hain. E mi mamadali king pamaglutu. |
| `about.values.1.desc` | Recipes a mibabatbat king lutu-bale Kapampangan at Filipino. | Deng resiping manibat king lutung bale a Kapampangan at Pilipinu. |
| `about.values.2.title` | Pekamalagu a Damdam | Lugud |
| `about.values.2.desc` | Pamangan a gewa bang mibiye karing kekang kaluguran. | Pamangan para kekayu at kareng pakamalan yu. |
| `contact.eyebrow` | Sulat Kekami | Makipag-ugnayan kekami |
| `contact.title` | Planuan tamu ing anak yung event | Planwan tamu ing tutuki yung handaan |
| `contact.subtitle` | Sulat kekami para king quote - masaya kami tumulung king pamialan ning menu. | Mag-message kayu ban ikutang ing presyu. Malyari tamung mamili kareng lutu para king handaan yu. |
| `contact.phoneLabel` | Tawagan o i-text | Tumawag o mag-text |
| `contact.areaLabel` | Sasakupan | Deng lugal a seserbisyuwan mi |
| `contact.area` | Pampanga at kalapit a lugal | Pampanga at deng malapit a lugal |
| `contact.tipsTitle` | Nung sulat ke kekami, ipasa mu: | Potang mag-message kayu, pakisabi yu rin |
| `contact.tips.0` | Aldo at oras ning event | Ing aldo at oras ning handaan |
| `contact.tips.1` | Bilang da reng makibung | Nung pilan la reng bisita |
| `contact.tips.2` | Buri ing ulam o okasyon | Deng lutu a buri yu o ing okasyun |
| `contact.tips.3` | Lugal ning delivery o pickup | Ing lugal ning delivery o pickup |
| `cta.title` | Atin kang plano bang event? | Atin kayung planung handaan? |
| `cta.subtitle` | Pag-usapan ta ing menu mu - dakal man o mababa, buri mi kang lutuan. | Pisabyan tamu ing menu yu. Malati man o maragul ing handaan, buri ming maglutu para kekayu. |
| `cta.button` | Sulat Kekami king WhatsApp | Mag-message king WhatsApp |
| `footer.tagline` | Because we believe in serving generously. | Masagana kaming maghain. |
| `footer.rights` | Reserbadu deng lahat a karapatan. | Reserbadu la ngan deng karapatan. |
| `cart.title` | Ing Kekang Order | Ing order yu |
| `cart.empty` | Alang laman ing order mu. I-pindut ing + king buri mung ulam. | Ala pang laman ing order yu. Pindutan ye ing + king siping ning lutung buri yung idagdag. |
| `cart.orderButton` | Kutang king presyu king WhatsApp | Ikutang ing presyu king WhatsApp |
| `cart.clearButton` | I-clear | Alisin la ngan |
| `cart.add` | Dagdagan me | Dagdagan ye ning metung ing {dish} |
| `cart.remove` | Bawasan me | Bawasan ye ning metung ing {dish} |
| `cart.inOrder` | king order mu | king order yu |
| `cart.viewOrder` | Lawan ing order | Lawen ing order |
| `cart.messageGreeting` | Hi Good Old Days! Buri ke pin mag-order: | Mayap a aldo, Good Old Days! Buri ku pung umorder kareni: |
| `cart.messageClosing` | Pakisabi po ing presyo at availability. Malaus a salamat! | Magkanu la pu reni? Malyari ku la pung i-order? Dakal a salamat pu! |

New entries cover `nav.language`, `contact.inquiry`, `images.hero`, `images.servingLeft`, `images.servingRight`, `preview.title`, `preview.notice`.
