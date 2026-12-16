# Template V2 samples

Branch `template-v2`, compared with `main`. Samples are the rendered text of the built HTML (`dist/papildai/vitaminas-d/index.html`), not a rewrite of the source. `src/content/supplements/vitaminas-d.md` is not in the diff.

Machine check on the Vitamin D page: 55 paragraphs from the `main` build are all present on this branch. 0 paragraphs were missing. 24 paragraphs are the same text with `[n]` markers appended. Favicon images in the branch HTML: local `/favicons/...` only. Images inside the Šaltiniai block: none.

New interface text, not health claims: „Turinys“, table headers „Tyrimas / metai“, „Apimtis“, „Ką rado“, „[n]“, expander „Daugiau tyrimų“, and the form status „Palaukite patikros.“ Table labels (author string and year) are taken from the citation title. „Apimtis“ is the first parenthetical in that finding that already mentions a study or participant count, with a leading year stripped. The finding cell is the original paragraph.

`[favicon /favicons/...]` below marks the 14px local icon next to a footnote. It is not part of the sentence.

## (a) Vitamin D rendered text

### Summary and table of contents — before (`main`)

```text
Santrauka

Įrodymų stiprumas: Žema

Vitaminas D reikalingas normaliai kalcio ir fosforo apykaitai, kaulams, raumenims ir imuninei sistemai – tai patvirtina ES leidžiami sveikumo teiginiai. Tačiau tai, kad vitaminas D dalyvauja šiose funkcijose, savaime neįrodo, kad jo papildai apsaugo nuo ligų. Tai turi parodyti klinikiniai tyrimai, o jų rezultatai aprašyti toliau. Įrodymų stiprumas pažymėtas kaip žemas, nes patikimų įrodymų, kad vitamino D papildai apsaugo nuo ligų bendrą populiaciją, nėra. Tai nereiškia, kad tyrimų mažai ar jie prasti: daug didelių ir kokybiškų tyrimų tokios naudos nerado. Išimtis – nedidelis lūžių rizikos sumažėjimas vartojant vitaminą D kartu su kalciu.

Dideli atsitiktinių imčių tyrimai ir naujesnės metaanalizės nerado aiškios naudos bendrai populiacijai vertinant lūžius, griuvimus, kvėpavimo takų infekcijas, vėžį, širdies ir kraujagyslių ligas bei mirtingumą. Nedidelis lūžių rizikos sumažėjimas nustatytas vartojant vitaminą D kartu su kalciu moterims po menopauzės ir vyresniems vyrams. Vienoje 2021 m. metaanalizėje vitaminas D kartu su kalciu sumažino ir vyresnio amžiaus žmonių griuvimų riziką. Kai kuriose ankstesnėse metaanalizėse nauda kvėpavimo takų infekcijų ir griuvimų prevencijai buvo didesnė žmonėms, kurių vitamino D kiekis kraujyje buvo mažas. Tačiau 2025 m. atnaujintoje kvėpavimo takų infekcijų metaanalizėje toks skirtumas nebepasikartojo, o VITAL tyrime griuvimų rezultatai nesiskyrė tarp žmonių, kurių pradinis vitamino D kiekis buvo mažesnis ir didesnis nei 50 nmol/l.

Dėl depresijos simptomų duomenys prieštaringi: 2024 m. metaanalizė rado nedidelį trumpalaikį simptomų sumažėjimą, bet ilgesniuose tyrimuose poveikis nebuvo statistiškai reikšmingas.
```

### Summary and table of contents — after (`template-v2`)

```text
# Vitaminas D

Turinys

Santrauka

Įrodymai
Sisteminės apžvalgos ir metaanalizės

Daugiau tyrimų

Atsitiktinių imčių kontroliuojami tyrimai

Silpnesni įrodymai

Europos maisto saugos tarnyba (EFSA) ir Reglamentas (EB) Nr. 1924/2006

Prekių ženklų teiginiai

Saugumas
Nepageidaujamas poveikis

Sąveikos

Kam reikia atsargumo

Šaltiniai

## Santrauka

Įrodymų stiprumas: Žema

Vitaminas D reikalingas normaliai kalcio ir fosforo apykaitai, kaulams, raumenims ir imuninei sistemai – tai patvirtina ES leidžiami sveikumo teiginiai. Tačiau tai, kad vitaminas D dalyvauja šiose funkcijose, savaime neįrodo, kad jo papildai apsaugo nuo ligų. Tai turi parodyti klinikiniai tyrimai, o jų rezultatai aprašyti toliau. Įrodymų stiprumas pažymėtas kaip žemas, nes patikimų įrodymų, kad vitamino D papildai apsaugo nuo ligų bendrą populiaciją, nėra. Tai nereiškia, kad tyrimų mažai ar jie prasti: daug didelių ir kokybiškų tyrimų tokios naudos nerado. Išimtis – nedidelis lūžių rizikos sumažėjimas vartojant vitaminą D kartu su kalciu.

Dideli atsitiktinių imčių tyrimai ir naujesnės metaanalizės nerado aiškios naudos bendrai populiacijai vertinant lūžius, griuvimus, kvėpavimo takų infekcijas, vėžį, širdies ir kraujagyslių ligas bei mirtingumą. Nedidelis lūžių rizikos sumažėjimas nustatytas vartojant vitaminą D kartu su kalciu moterims po menopauzės ir vyresniems vyrams. Vienoje 2021 m. metaanalizėje vitaminas D kartu su kalciu sumažino ir vyresnio amžiaus žmonių griuvimų riziką. Kai kuriose ankstesnėse metaanalizėse nauda kvėpavimo takų infekcijų ir griuvimų prevencijai buvo didesnė žmonėms, kurių vitamino D kiekis kraujyje buvo mažas. Tačiau 2025 m. atnaujintoje kvėpavimo takų infekcijų metaanalizėje toks skirtumas nebepasikartojo, o VITAL tyrime griuvimų rezultatai nesiskyrė tarp žmonių, kurių pradinis vitamino D kiekis buvo mažesnis ir didesnis nei 50 nmol/l.

Dėl depresijos simptomų duomenys prieštaringi: 2024 m. metaanalizė rado nedidelį trumpalaikį simptomų sumažėjimą, bet ilgesniuose tyrimuose poveikis nebuvo statistiškai reikšmingas.
```

### Evidence — before (`main`)

This is the whole „Įrodymai“ section, including the EFSA text. Each study paragraph was followed by the full citation (title and „Žiūrėta …“).

```text
Įrodymai

Sisteminės apžvalgos ir metaanalizės

„Cochrane“ apžvalgoje (2014 m., 53 tyrimai, 91 791 dalyvis) vertinta, ar vitaminas D, vartojamas vienas arba kartu su kalciu, apsaugo nuo lūžių moteris po menopauzės ir vyresnius vyrus. Vienas vitaminas D, tomis formomis ir dozėmis, kurios buvo tirtos, greičiausiai neapsaugo nuo šlaunikaulio kaklelio lūžių (11 tyrimų, 27 693 dalyviai; santykinė rizika 1,12; 95 % pasikliautinasis intervalas 0,98–1,29) ir nuo bet kokių naujų lūžių (15 tyrimų, 28 271 dalyvis; santykinė rizika 1,03; 95 % pasikliautinasis intervalas 0,96–1,11); autoriai šiuos įrodymus įvertino kaip aukštos kokybės. Vitaminas D kartu su kalciu šiek tiek sumažino šlaunikaulio kaklelio lūžių riziką (9 tyrimai, 49 853 dalyviai; santykinė rizika 0,84; 95 % pasikliautinasis intervalas 0,74–0,96) ir bet kokių lūžių riziką (10 tyrimų, 49 976 dalyviai; santykinė rizika 0,95; 95 % pasikliautinasis intervalas 0,90–0,99).

Avenell A, Mak JCS, O'Connell DL. Vitamin D and vitamin D analogues for preventing fractures in post-menopausal women and older men. Cochrane Database of Systematic Reviews, 2014 (PMC7032685). Žiūrėta 2026 m. gruodžio 9 d..

2024 m. metaanalizėje (7 atsitiktinių imčių tyrimai, 71 899 sveiki vyresnio amžiaus žmonės) vitamino D papildai nesumažino bendro lūžių skaičiaus (santykinė rizika 1,03; 95 % pasikliautinasis intervalas 0,93–1,14) ir griuvimų skaičiaus. Moterims šlaunikaulio kaklelio lūžių buvo daugiau vitamino D grupėje (santykinė rizika 1,34; 95 % pasikliautinasis intervalas 1,06–1,70). Autoriai siūlo neskirti didelių protarpinių vitamino D dozių be kalcio 60 metų ir vyresniems žmonėms, kurių vitamino D kiekis ar osteoporozės būklė nežinomi ir kurie gauna per mažai kalcio.

de Souza MM ir kt. Vitamin D Supplementation and the Incidence of Fractures in the Elderly Healthy Population: A Meta-analysis of Randomized Controlled Trials. Journal of General Internal Medicine, 2024 (PMC11534935). Žiūrėta 2026 m. gruodžio 9 d..

2021 m. metaanalizėje (31 tyrimas, 57 867 dalyviai) vienas vitaminas D nesumažino griuvimų rizikos vyresnio amžiaus žmonėms (21 tyrimas; santykinė rizika 1,00; 95 % pasikliautinasis intervalas 0,95–1,05). Pogrupyje, kuriame pradinis 25-hidroksivitamino D kiekis buvo mažesnis nei 50 nmol/l, rizika sumažėjo (santykinė rizika 0,77; 95 % pasikliautinasis intervalas 0,61–0,98). Vitaminas D kartu su kalciu sumažino griuvimų riziką 12 % (10 tyrimų; santykinė rizika 0,88; 95 % pasikliautinasis intervalas 0,80–0,97).

Ling Y ir kt. Vitamin D supplementation reduces the risk of fall in the vitamin D deficient elderly: An updated meta-analysis. Clinical Nutrition, 2021 (PubMed 34656949). Žiūrėta 2026 m. gruodžio 9 d..

2017 m. individualių dalyvių duomenų metaanalizėje (25 atsitiktinių imčių tyrimai, 11 321 dalyvis) vitamino D papildai sumažino ūminių kvėpavimo takų infekcijų riziką (koreguotas šansų santykis 0,88; 95 % pasikliautinasis intervalas 0,81–0,96). Apsauginis poveikis nustatytas vartojant kasdien arba kas savaitę, bet ne vartojant dideles protarpines (bolusines) dozes. Tarp vartojusiųjų kasdien arba kas savaitę poveikis buvo stipresnis, kai pradinis 25-hidroksivitamino D kiekis buvo mažesnis nei 25 nmol/l (koreguotas šansų santykis 0,30; 95 % pasikliautinasis intervalas 0,17–0,53).

Martineau AR ir kt. Vitamin D supplementation to prevent acute respiratory tract infections. Systematic review and meta-analysis of individual participant data. BMJ, 2017 (PMC5310969). Žiūrėta 2026 m. gruodžio 9 d..

2025 m. atnaujintoje metaanalizėje (40 tyrimų, 61 589 dalyviai) vitamino D papildai statistiškai reikšmingai nesumažino ūminių kvėpavimo takų infekcijų rizikos (šansų santykis 0,94; 95 % pasikliautinasis intervalas 0,88–1,00; p = 0,057). Iš anksto numatytos pogrupių analizės neparodė, kad poveikis skirtųsi pagal amžių, pradinę vitamino D būklę, dozavimo dažnį ar dozės dydį. Autoriai pažymėjo, kad piltuvėlio diagrama buvo asimetriška, o tai gali rodyti publikavimo šališkumą.

Jolliffe DA ir kt. Vitamin D supplementation to prevent acute respiratory infections. Systematic review and meta-analysis of stratified aggregate data. Lancet Diabetes & Endocrinology, 2025 (PMC12056739). Žiūrėta 2026 m. gruodžio 9 d..

„Cochrane“ apžvalgoje (2014 m., 18 atsitiktinių imčių tyrimų, 50 623 dalyviai) vitamino D papildai nepakeitė vėžio atvejų dažnio (7,6 % vitamino D grupėje ir 7,7 % kontrolinėje grupėje; santykinė rizika 1,00; 95 % pasikliautinasis intervalas 0,94–1,06; vidutinės kokybės įrodymai). Vitaminas D3 sumažino mirtingumą nuo vėžio (santykinė rizika 0,88; 95 % pasikliautinasis intervalas 0,78–0,98), tačiau autoriai šį rezultatą įvertino kaip žemos kokybės ir nurodė, kad jis gali būti atsitiktinis.

Bjelakovic G ir kt. Vitamin D supplementation for prevention of cancer in adults. Cochrane Database of Systematic Reviews, 2014 (PMC11285304). Žiūrėta 2026 m. gruodžio 9 d..

2023 m. sisteminėje apžvalgoje ir individualių dalyvių duomenų metaanalizėje (14 atsitiktinių imčių tyrimų, 104 727 dalyviai) pagrindinėje analizėje vitamino D3 papildai statistiškai reikšmingai nesumažino mirtingumo nuo vėžio (santykinė rizika 0,94; 95 % pasikliautinasis intervalas 0,86–1,02). Pogrupyje, kuriame vitaminas D3 buvo vartojamas kasdien, mirtingumas nuo vėžio buvo 12 % mažesnis (santykinė rizika 0,88; 95 % pasikliautinasis intervalas 0,78–0,98), o vartojant bolusines dozes sumažėjimo nebuvo.

Kuznia S ir kt. Efficacy of vitamin D3 supplementation on cancer mortality. Systematic review and individual patient data meta-analysis of randomised controlled trials. Ageing Research Reviews, 2023 (PMC10214278). Žiūrėta 2026 m. gruodžio 9 d..

2026 m. metaanalizėje (9 atsitiktinių imčių placebu kontroliuojami tyrimai, 114 379 dalyviai) vitamino D papildai, palyginti su placebu, nesumažino širdies ir kraujagyslių ligų įvykių (santykinė rizika 0,95; 95 % pasikliautinasis intervalas 0,88–1,04), mirtingumo nuo šių ligų (santykinė rizika 1,04; 95 % pasikliautinasis intervalas 0,871–1,242) ir miokardo infarkto (santykinė rizika 0,96; 95 % pasikliautinasis intervalas 0,83–1,11). Autorių išvada: turimi duomenys nepatvirtina vitamino D vartojimo didelių širdies ir kraujagyslių įvykių prevencijai.

Qudah T ir kt. Vitamin D supplementation and cardiovascular disease events. A systematic review and pooled meta-analysis of randomized clinical trials. Applied Physiology, Nutrition, and Metabolism, 2026 (PubMed 41183312). Žiūrėta 2026 m. gruodžio 9 d..

„Cochrane“ apžvalgoje (2014 m., 56 atsitiktinių imčių tyrimai su duomenimis apie mirtingumą, 95 286 dalyviai) vitamino D papildai šiek tiek sumažino mirtingumą (santykinė rizika 0,97; 95 % pasikliautinasis intervalas 0,94–0,99). Atskirai vertinant formas, mirtingumą sumažino tik vitaminas D3 (santykinė rizika 0,94; 95 % pasikliautinasis intervalas 0,91–0,98). Autoriai pažymėjo didelį dalyvių nubyrėjimą ir galimą rezultatų pateikimo šališkumą ir nurodė, kad reikėtų tolesnių placebu kontroliuojamų tyrimų. Vėlesni dideli tyrimai, pvz., D-Health, šio sumažėjimo nepatvirtino.

Bjelakovic G ir kt. Vitamin D supplementation for prevention of mortality in adults. Cochrane Database of Systematic Reviews, 2014 (PMC11285307). Žiūrėta 2026 m. gruodžio 9 d..

2024 m. dozės ir atsako metaanalizėje (31 atsitiktinių imčių tyrimas, 24 189 dalyviai) kiekviena papildoma 1 000 TV vitamino D3 per parą šiek tiek sumažino depresijos simptomus (standartizuotas vidurkių skirtumas −0,32; 95 % pasikliautinasis intervalas −0,43 iki −0,22; įrodymų tikrumas pagal GRADE – vidutinis), o poveikis buvo didesnis žmonėms, turintiems depresijos simptomų. Tyrimuose, trukusiuose iki 24 savaičių, poveikis buvo stipresnis, o trukusiuose 24–52 savaites ar ilgiau – statistiškai nereikšmingas. Nerimo simptomams poveikio nenustatyta. Autoriai daro išvadą, kad vitaminas D3 gali sumažinti depresijos simptomus trumpam laikui.

Ghaemi S ir kt. The effect of vitamin D supplementation on depression: a systematic review and dose-response meta-analysis of randomized controlled trials. Psychological Medicine, 2024 (PMC11650176). Žiūrėta 2026 m. gruodžio 9 d..

Atsitiktinių imčių kontroliuojami tyrimai

VITAL tyrime (JAV, 25 871 dalyvis – vyrai nuo 50 m. ir moterys nuo 55 m.; vitamino D3 2 000 TV per parą; stebėjimo mediana 5,3 metų) vitaminas D nesumažino invazinio vėžio (rizikos santykis 0,96; 95 % pasikliautinasis intervalas 0,88–1,06) ir didelių širdies ir kraujagyslių įvykių (rizikos santykis 0,97; 95 % pasikliautinasis intervalas 0,85–1,12) rizikos, palyginti su placebu. Mirtingumo nuo bet kokios priežasties rizikos santykis buvo 0,99 (95 % pasikliautinasis intervalas 0,87–1,12).

Manson JE ir kt. Vitamin D Supplements and Prevention of Cancer and Cardiovascular Disease. New England Journal of Medicine, 2019 (PMC6425757). Žiūrėta 2026 m. gruodžio 9 d..

D-Health tyrime (Australija, 21 315 dalyvių, kurių vitamino D būklė nebuvo tikrinama; vitaminas D3 kartą per mėnesį; stebėjimo mediana 5,7 metų) vitaminas D3 nesumažino mirtingumo nuo bet kokios priežasties (rizikos santykis 1,04; 95 % pasikliautinasis intervalas 0,93–1,18). Tiriamojoje analizėje, neįtraukus pirmųjų dvejų metų, vitamino D grupėje mirtingumas nuo vėžio buvo didesnis (rizikos santykis 1,24; 95 % pasikliautinasis intervalas 1,01–1,54). Autoriai pažymėjo, kad, kol nėra daugiau duomenų, toks dozavimo režimas gali būti netinkamas žmonėms, kurių vitamino D kiekis pakankamas.

Neale RE ir kt. The D-Health Trial. A randomised controlled trial of the effect of vitamin D on mortality. Lancet Diabetes & Endocrinology, 2022 (PubMed 35026158). Žiūrėta 2026 m. gruodžio 9 d..

VITAL tyrimo analizėje apie griuvimus (25 871 dalyvis; pradinis vidutinis 25-hidroksivitamino D kiekis 77 nmol/l) vitamino D3 2 000 TV per parą nesumažino pasikartojančių griuvimų (šansų santykis 0,97; 95 % pasikliautinasis intervalas 0,90–1,05) ir griuvimų, dėl kurių kreiptasi į gydytoją ar ligoninę. Rezultatai nesiskyrė tarp tų, kurių pradinis 25-hidroksivitamino D kiekis buvo mažesnis nei 50 nmol/l, ir tų, kurių buvo 50 nmol/l ar didesnis.

LeBoff MS ir kt. VITamin D and OmegA-3 TriaL (VITAL). Effects of Vitamin D Supplements on Risk of Falls in the US Population. Journal of Clinical Endocrinology & Metabolism, 2020 (PMC7365686). Žiūrėta 2026 m. gruodžio 9 d..

Silpnesni įrodymai

Tai nėra sisteminės apžvalgos, metaanalizės ar atsitiktinių imčių kontroliuojami tyrimai.

Įrašų nėra.

Europos maisto saugos tarnyba (EFSA) ir Reglamentas (EB) Nr. 1924/2006

Teiginio apie sveikatą statusas: Leidžiamas

ES registre (Reglamentas (EB) Nr. 1924/2006) vitaminui D yra leidžiamų vartoti sveikumo teiginių. Lietuviškoje Komisijos reglamento (ES) Nr. 432/2012 priedo redakcijoje (pataisyta Reglamentu (ES) Nr. 274/2014) nurodyti šie teiginiai: „Vitaminas D padeda palaikyti normalią kalcio ir fosforo absorbciją ir (arba) įsisavinimą“; „Vitaminas D padeda palaikyti normalią kalcio koncentraciją kraujyje“; „Vitaminas D padeda palaikyti normalią kaulų būklę“; „Vitaminas D padeda palaikyti normalią raumenų funkciją“; „Vitaminas D padeda palaikyti normalią dantų būklę“; „Vitaminas D padeda palaikyti normalią imuninės sistemos veiklą“; „Vitaminas D atlieka tam tikrą funkciją ląstelių dalijimosi procese“. Šiuos teiginius galima vartoti tik apie maisto produktą, kuris yra bent jau vitamino D šaltinis.

Vaikams leidžiami teiginiai: „Vitaminas D reikalingas, kad vaikų kaulai normaliai augtų ir vystytųsi“ ir „Kalcis ir vitaminas D reikalingi, kad vaikų kaulai normaliai augtų ir vystytųsi“ (Reglamentas (EB) Nr. 983/2009), taip pat „Vitaminas D padeda palaikyti normalią vaikų imuninės sistemos veiklą“ (Reglamentas (ES) 2016/1389).

Susirgimo rizikos mažinimo teiginiai (Reglamentas (ES) Nr. 1228/2014): „Vitaminas D padeda sumažinti riziką griūti, kuri yra siejama su nestabilia laikysena ir raumenų silpnumu. Griuvimas yra 60 m. ir vyresnių vyrų ir moterų kaulų lūžių rizikos veiksnys.“ Šį teiginį galima vartoti tik maisto papildams, kurių paros normoje yra bent 15 μg vitamino D, vartotojui pateikiant informaciją, kad teigiamas poveikis gaunamas per parą suvartojant 20 μg vitamino D iš visų šaltinių, ir tik papildams, skirtiems 60 m. ir vyresniems žmonėms. Taip pat leidžiamas teiginys „Kalcis ir vitaminas D padeda lėtinti moterų po menopauzės kaulų mineralinio tankio mažėjimą. Mažas kaulų mineralinis tankis yra lūžių dėl osteoporozės rizikos veiksnys“, taikomas papildams, kurių paros normoje yra bent 400 mg kalcio ir 15 μg vitamino D, skirtiems 50 m. ir vyresnėms moterims.

Šis griuvimų rizikos mažinimo teiginys leistas remiantis 2011 m. EFSA nuomone. Vėlesni tyrimai bendrai vyresnio amžiaus žmonių populiacijai naudos nerado: 2021 m. metaanalizėje vienas vitaminas D griuvimų rizikos nesumažino (21 tyrimas; santykinė rizika 1,00; 95 % pasikliautinasis intervalas 0,95–1,05), o VITAL tyrime (vyrai nuo 50 m., moterys nuo 55 m.) 2 000 TV per parą nesumažino pasikartojančių griuvimų. Mažesnė griuvimų rizika nustatyta tik vartojant vitaminą D kartu su kalciu ir, vienoje metaanalizėje, žmonėms, kurių pradinis vitamino D kiekis buvo mažesnis nei 50 nmol/l.

Kai kurie teiginiai apie vitaminą D neleisti vartoti. ES registre kaip neleisti vartoti nurodyti teiginiai apie vitamino D vaidmenį skydliaukės veiklai (POL-HC-8107) ir apie vitamino D3 vaidmenį širdies ir kraujagyslių veiklai bei uždegiminiam atsakui (POL-HC-8262); abiem atvejais priežastis – pagal įvertintus mokslinius duomenis teigiamas poveikis nepagrįstas. Leidžiami teiginiai kalba apie normalių organizmo funkcijų palaikymą arba apie rizikos veiksnius apibrėžtose grupėse; jie nereiškia, kad papildai gydo ar apsaugo nuo ligų.

Komisijos reglamentas (ES) Nr. 274/2014, kuriuo taisoma Reglamento (ES) Nr. 432/2012 priedo redakcija lietuvių kalba (leidžiamų vartoti teiginių apie sveikumą sąrašas). Žiūrėta 2026 m. gruodžio 9 d..

Komisijos reglamentas (EB) Nr. 983/2009 dėl leidimo vartoti ir nesutikimo leisti vartoti teiginius apie maisto produktų sveikatingumą – susirgimo rizikos mažinimą ir apie vaikų vystymąsi bei sveikatą. Žiūrėta 2026 m. gruodžio 9 d..

Komisijos reglamentas (ES) 2016/1389, kuriuo leidžiama vartoti maisto produktų sveikumo teiginį, susijusį su vaikų vystymusi ir sveikata. Žiūrėta 2026 m. gruodžio 9 d..

Komisijos reglamentas (ES) Nr. 1228/2014, kuriuo vienus maisto produktų sveikumo teiginius, susijusius su rizikos susirgti mažinimu, vartoti leidžiama, o kitų neleidžiama. Žiūrėta 2026 m. gruodžio 9 d..

Europos Komisija. EU Register of Health Claims (duomenų rinkinys, data.europa.eu). Žiūrėta 2026 m. gruodžio 9 d..

Ling Y ir kt. Vitamin D supplementation reduces the risk of fall in the vitamin D deficient elderly: An updated meta-analysis. Clinical Nutrition, 2021 (PubMed 34656949). Žiūrėta 2026 m. gruodžio 9 d..

LeBoff MS ir kt. VITamin D and OmegA-3 TriaL (VITAL). Effects of Vitamin D Supplements on Risk of Falls in the US Population. Journal of Clinical Endocrinology & Metabolism, 2020 (PMC7365686). Žiūrėta 2026 m. gruodžio 9 d..
```

### Evidence table and „Daugiau tyrimų“ — after (`template-v2`)

Same section. The first four systematic reviews are table rows. The finding column is the original paragraph. The other studies, the RCT headings, and the empty weaker-evidence note are inside „Daugiau tyrimų“. Footnotes are `[n]` plus a local favicon.

```text
## Įrodymai

### Sisteminės apžvalgos ir metaanalizės

 | Tyrimas / metai | Apimtis | Ką rado | [n]

 | Avenell A, Mak JCS, O'Connell DL, 2014 | 53 tyrimai, 91 791 dalyvis |
„Cochrane“ apžvalgoje (2014 m., 53 tyrimai, 91 791 dalyvis) vertinta, ar vitaminas D, vartojamas vienas arba kartu su kalciu, apsaugo nuo lūžių moteris po menopauzės ir vyresnius vyrus. Vienas vitaminas D, tomis formomis ir dozėmis, kurios buvo tirtos, greičiausiai neapsaugo nuo šlaunikaulio kaklelio lūžių (11 tyrimų, 27 693 dalyviai; santykinė rizika 1,12; 95 % pasikliautinasis intervalas 0,98–1,29) ir nuo bet kokių naujų lūžių (15 tyrimų, 28 271 dalyvis; santykinė rizika 1,03; 95 % pasikliautinasis intervalas 0,96–1,11); autoriai šiuos įrodymus įvertino kaip aukštos kokybės. Vitaminas D kartu su kalciu šiek tiek sumažino šlaunikaulio kaklelio lūžių riziką (9 tyrimai, 49 853 dalyviai; santykinė rizika 0,84; 95 % pasikliautinasis intervalas 0,74–0,96) ir bet kokių lūžių riziką (10 tyrimų, 49 976 dalyviai; santykinė rizika 0,95; 95 % pasikliautinasis intervalas 0,90–0,99).
 | [favicon /favicons/pmc.ncbi.nlm.nih.gov.png][1]

 | de Souza MM ir kt., 2024 | 7 atsitiktinių imčių tyrimai, 71 899 sveiki vyresnio amžiaus žmonės |
2024 m. metaanalizėje (7 atsitiktinių imčių tyrimai, 71 899 sveiki vyresnio amžiaus žmonės) vitamino D papildai nesumažino bendro lūžių skaičiaus (santykinė rizika 1,03; 95 % pasikliautinasis intervalas 0,93–1,14) ir griuvimų skaičiaus. Moterims šlaunikaulio kaklelio lūžių buvo daugiau vitamino D grupėje (santykinė rizika 1,34; 95 % pasikliautinasis intervalas 1,06–1,70). Autoriai siūlo neskirti didelių protarpinių vitamino D dozių be kalcio 60 metų ir vyresniems žmonėms, kurių vitamino D kiekis ar osteoporozės būklė nežinomi ir kurie gauna per mažai kalcio.
 | [favicon /favicons/pmc.ncbi.nlm.nih.gov.png][2]

 | Ling Y ir kt., 2021 | 31 tyrimas, 57 867 dalyviai |
2021 m. metaanalizėje (31 tyrimas, 57 867 dalyviai) vienas vitaminas D nesumažino griuvimų rizikos vyresnio amžiaus žmonėms (21 tyrimas; santykinė rizika 1,00; 95 % pasikliautinasis intervalas 0,95–1,05). Pogrupyje, kuriame pradinis 25-hidroksivitamino D kiekis buvo mažesnis nei 50 nmol/l, rizika sumažėjo (santykinė rizika 0,77; 95 % pasikliautinasis intervalas 0,61–0,98). Vitaminas D kartu su kalciu sumažino griuvimų riziką 12 % (10 tyrimų; santykinė rizika 0,88; 95 % pasikliautinasis intervalas 0,80–0,97).
 | [favicon /favicons/pubmed.ncbi.nlm.nih.gov.png][3]

 | Martineau AR ir kt., 2017 | 25 atsitiktinių imčių tyrimai, 11 321 dalyvis |
2017 m. individualių dalyvių duomenų metaanalizėje (25 atsitiktinių imčių tyrimai, 11 321 dalyvis) vitamino D papildai sumažino ūminių kvėpavimo takų infekcijų riziką (koreguotas šansų santykis 0,88; 95 % pasikliautinasis intervalas 0,81–0,96). Apsauginis poveikis nustatytas vartojant kasdien arba kas savaitę, bet ne vartojant dideles protarpines (bolusines) dozes. Tarp vartojusiųjų kasdien arba kas savaitę poveikis buvo stipresnis, kai pradinis 25-hidroksivitamino D kiekis buvo mažesnis nei 25 nmol/l (koreguotas šansų santykis 0,30; 95 % pasikliautinasis intervalas 0,17–0,53).
 | [favicon /favicons/pmc.ncbi.nlm.nih.gov.png][4]

Daugiau tyrimų

2025 m. atnaujintoje metaanalizėje (40 tyrimų, 61 589 dalyviai) vitamino D papildai statistiškai reikšmingai nesumažino ūminių kvėpavimo takų infekcijų rizikos (šansų santykis 0,94; 95 % pasikliautinasis intervalas 0,88–1,00; p = 0,057). Iš anksto numatytos pogrupių analizės neparodė, kad poveikis skirtųsi pagal amžių, pradinę vitamino D būklę, dozavimo dažnį ar dozės dydį. Autoriai pažymėjo, kad piltuvėlio diagrama buvo asimetriška, o tai gali rodyti publikavimo šališkumą. [favicon /favicons/pmc.ncbi.nlm.nih.gov.png][5]

„Cochrane“ apžvalgoje (2014 m., 18 atsitiktinių imčių tyrimų, 50 623 dalyviai) vitamino D papildai nepakeitė vėžio atvejų dažnio (7,6 % vitamino D grupėje ir 7,7 % kontrolinėje grupėje; santykinė rizika 1,00; 95 % pasikliautinasis intervalas 0,94–1,06; vidutinės kokybės įrodymai). Vitaminas D3 sumažino mirtingumą nuo vėžio (santykinė rizika 0,88; 95 % pasikliautinasis intervalas 0,78–0,98), tačiau autoriai šį rezultatą įvertino kaip žemos kokybės ir nurodė, kad jis gali būti atsitiktinis. [favicon /favicons/pmc.ncbi.nlm.nih.gov.png][6]

2023 m. sisteminėje apžvalgoje ir individualių dalyvių duomenų metaanalizėje (14 atsitiktinių imčių tyrimų, 104 727 dalyviai) pagrindinėje analizėje vitamino D3 papildai statistiškai reikšmingai nesumažino mirtingumo nuo vėžio (santykinė rizika 0,94; 95 % pasikliautinasis intervalas 0,86–1,02). Pogrupyje, kuriame vitaminas D3 buvo vartojamas kasdien, mirtingumas nuo vėžio buvo 12 % mažesnis (santykinė rizika 0,88; 95 % pasikliautinasis intervalas 0,78–0,98), o vartojant bolusines dozes sumažėjimo nebuvo. [favicon /favicons/pmc.ncbi.nlm.nih.gov.png][7]

2026 m. metaanalizėje (9 atsitiktinių imčių placebu kontroliuojami tyrimai, 114 379 dalyviai) vitamino D papildai, palyginti su placebu, nesumažino širdies ir kraujagyslių ligų įvykių (santykinė rizika 0,95; 95 % pasikliautinasis intervalas 0,88–1,04), mirtingumo nuo šių ligų (santykinė rizika 1,04; 95 % pasikliautinasis intervalas 0,871–1,242) ir miokardo infarkto (santykinė rizika 0,96; 95 % pasikliautinasis intervalas 0,83–1,11). Autorių išvada: turimi duomenys nepatvirtina vitamino D vartojimo didelių širdies ir kraujagyslių įvykių prevencijai. [favicon /favicons/pubmed.ncbi.nlm.nih.gov.png][8]

„Cochrane“ apžvalgoje (2014 m., 56 atsitiktinių imčių tyrimai su duomenimis apie mirtingumą, 95 286 dalyviai) vitamino D papildai šiek tiek sumažino mirtingumą (santykinė rizika 0,97; 95 % pasikliautinasis intervalas 0,94–0,99). Atskirai vertinant formas, mirtingumą sumažino tik vitaminas D3 (santykinė rizika 0,94; 95 % pasikliautinasis intervalas 0,91–0,98). Autoriai pažymėjo didelį dalyvių nubyrėjimą ir galimą rezultatų pateikimo šališkumą ir nurodė, kad reikėtų tolesnių placebu kontroliuojamų tyrimų. Vėlesni dideli tyrimai, pvz., D-Health, šio sumažėjimo nepatvirtino. [favicon /favicons/pmc.ncbi.nlm.nih.gov.png][9]

2024 m. dozės ir atsako metaanalizėje (31 atsitiktinių imčių tyrimas, 24 189 dalyviai) kiekviena papildoma 1 000 TV vitamino D3 per parą šiek tiek sumažino depresijos simptomus (standartizuotas vidurkių skirtumas −0,32; 95 % pasikliautinasis intervalas −0,43 iki −0,22; įrodymų tikrumas pagal GRADE – vidutinis), o poveikis buvo didesnis žmonėms, turintiems depresijos simptomų. Tyrimuose, trukusiuose iki 24 savaičių, poveikis buvo stipresnis, o trukusiuose 24–52 savaites ar ilgiau – statistiškai nereikšmingas. Nerimo simptomams poveikio nenustatyta. Autoriai daro išvadą, kad vitaminas D3 gali sumažinti depresijos simptomus trumpam laikui. [favicon /favicons/pmc.ncbi.nlm.nih.gov.png][10]

### Atsitiktinių imčių kontroliuojami tyrimai

VITAL tyrime (JAV, 25 871 dalyvis – vyrai nuo 50 m. ir moterys nuo 55 m.; vitamino D3 2 000 TV per parą; stebėjimo mediana 5,3 metų) vitaminas D nesumažino invazinio vėžio (rizikos santykis 0,96; 95 % pasikliautinasis intervalas 0,88–1,06) ir didelių širdies ir kraujagyslių įvykių (rizikos santykis 0,97; 95 % pasikliautinasis intervalas 0,85–1,12) rizikos, palyginti su placebu. Mirtingumo nuo bet kokios priežasties rizikos santykis buvo 0,99 (95 % pasikliautinasis intervalas 0,87–1,12). [favicon /favicons/pmc.ncbi.nlm.nih.gov.png][11]

D-Health tyrime (Australija, 21 315 dalyvių, kurių vitamino D būklė nebuvo tikrinama; vitaminas D3 kartą per mėnesį; stebėjimo mediana 5,7 metų) vitaminas D3 nesumažino mirtingumo nuo bet kokios priežasties (rizikos santykis 1,04; 95 % pasikliautinasis intervalas 0,93–1,18). Tiriamojoje analizėje, neįtraukus pirmųjų dvejų metų, vitamino D grupėje mirtingumas nuo vėžio buvo didesnis (rizikos santykis 1,24; 95 % pasikliautinasis intervalas 1,01–1,54). Autoriai pažymėjo, kad, kol nėra daugiau duomenų, toks dozavimo režimas gali būti netinkamas žmonėms, kurių vitamino D kiekis pakankamas. [favicon /favicons/pubmed.ncbi.nlm.nih.gov.png][12]

VITAL tyrimo analizėje apie griuvimus (25 871 dalyvis; pradinis vidutinis 25-hidroksivitamino D kiekis 77 nmol/l) vitamino D3 2 000 TV per parą nesumažino pasikartojančių griuvimų (šansų santykis 0,97; 95 % pasikliautinasis intervalas 0,90–1,05) ir griuvimų, dėl kurių kreiptasi į gydytoją ar ligoninę. Rezultatai nesiskyrė tarp tų, kurių pradinis 25-hidroksivitamino D kiekis buvo mažesnis nei 50 nmol/l, ir tų, kurių buvo 50 nmol/l ar didesnis. [favicon /favicons/pmc.ncbi.nlm.nih.gov.png][13]

### Silpnesni įrodymai

Tai nėra sisteminės apžvalgos, metaanalizės ar atsitiktinių imčių kontroliuojami tyrimai.

Įrašų nėra.

### Europos maisto saugos tarnyba (EFSA) ir Reglamentas (EB) Nr. 1924/2006

Teiginio apie sveikatą statusas: Leidžiamas

ES registre (Reglamentas (EB) Nr. 1924/2006) vitaminui D yra leidžiamų vartoti sveikumo teiginių. Lietuviškoje Komisijos reglamento (ES) Nr. 432/2012 priedo redakcijoje (pataisyta Reglamentu (ES) Nr. 274/2014) nurodyti šie teiginiai: „Vitaminas D padeda palaikyti normalią kalcio ir fosforo absorbciją ir (arba) įsisavinimą“; „Vitaminas D padeda palaikyti normalią kalcio koncentraciją kraujyje“; „Vitaminas D padeda palaikyti normalią kaulų būklę“; „Vitaminas D padeda palaikyti normalią raumenų funkciją“; „Vitaminas D padeda palaikyti normalią dantų būklę“; „Vitaminas D padeda palaikyti normalią imuninės sistemos veiklą“; „Vitaminas D atlieka tam tikrą funkciją ląstelių dalijimosi procese“. Šiuos teiginius galima vartoti tik apie maisto produktą, kuris yra bent jau vitamino D šaltinis.

Vaikams leidžiami teiginiai: „Vitaminas D reikalingas, kad vaikų kaulai normaliai augtų ir vystytųsi“ ir „Kalcis ir vitaminas D reikalingi, kad vaikų kaulai normaliai augtų ir vystytųsi“ (Reglamentas (EB) Nr. 983/2009), taip pat „Vitaminas D padeda palaikyti normalią vaikų imuninės sistemos veiklą“ (Reglamentas (ES) 2016/1389).

Susirgimo rizikos mažinimo teiginiai (Reglamentas (ES) Nr. 1228/2014): „Vitaminas D padeda sumažinti riziką griūti, kuri yra siejama su nestabilia laikysena ir raumenų silpnumu. Griuvimas yra 60 m. ir vyresnių vyrų ir moterų kaulų lūžių rizikos veiksnys.“ Šį teiginį galima vartoti tik maisto papildams, kurių paros normoje yra bent 15 μg vitamino D, vartotojui pateikiant informaciją, kad teigiamas poveikis gaunamas per parą suvartojant 20 μg vitamino D iš visų šaltinių, ir tik papildams, skirtiems 60 m. ir vyresniems žmonėms. Taip pat leidžiamas teiginys „Kalcis ir vitaminas D padeda lėtinti moterų po menopauzės kaulų mineralinio tankio mažėjimą. Mažas kaulų mineralinis tankis yra lūžių dėl osteoporozės rizikos veiksnys“, taikomas papildams, kurių paros normoje yra bent 400 mg kalcio ir 15 μg vitamino D, skirtiems 50 m. ir vyresnėms moterims.

Šis griuvimų rizikos mažinimo teiginys leistas remiantis 2011 m. EFSA nuomone. Vėlesni tyrimai bendrai vyresnio amžiaus žmonių populiacijai naudos nerado: 2021 m. metaanalizėje vienas vitaminas D griuvimų rizikos nesumažino (21 tyrimas; santykinė rizika 1,00; 95 % pasikliautinasis intervalas 0,95–1,05), o VITAL tyrime (vyrai nuo 50 m., moterys nuo 55 m.) 2 000 TV per parą nesumažino pasikartojančių griuvimų. Mažesnė griuvimų rizika nustatyta tik vartojant vitaminą D kartu su kalciu ir, vienoje metaanalizėje, žmonėms, kurių pradinis vitamino D kiekis buvo mažesnis nei 50 nmol/l.

Kai kurie teiginiai apie vitaminą D neleisti vartoti. ES registre kaip neleisti vartoti nurodyti teiginiai apie vitamino D vaidmenį skydliaukės veiklai (POL-HC-8107) ir apie vitamino D3 vaidmenį širdies ir kraujagyslių veiklai bei uždegiminiam atsakui (POL-HC-8262); abiem atvejais priežastis – pagal įvertintus mokslinius duomenis teigiamas poveikis nepagrįstas. Leidžiami teiginiai kalba apie normalių organizmo funkcijų palaikymą arba apie rizikos veiksnius apibrėžtose grupėse; jie nereiškia, kad papildai gydo ar apsaugo nuo ligų. [favicon /favicons/generic.svg][14] [favicon /favicons/generic.svg][15] [favicon /favicons/generic.svg][16] [favicon /favicons/generic.svg][17] [favicon /favicons/data.europa.eu.ico][18] [favicon /favicons/pubmed.ncbi.nlm.nih.gov.png][3] [favicon /favicons/pmc.ncbi.nlm.nih.gov.png][13]
```

### Footnote examples

Before, the first study ended with the full source line (title, link, access date) directly under the paragraph. After, that paragraph is unchanged in the „Ką rado“ cell and the source is marker [1]. The same marker is not repeated as a second full link.

After, marker [1] (Cochrane fractures, first row):

```text
[favicon /favicons/pmc.ncbi.nlm.nih.gov.png] [1]
href #cite-cochrane-fractures-2014
title: Avenell A, Mak JCS, O'Connell DL. Vitamin D and vitamin D analogues for preventing fractures in post-menopausal women and older men. Cochrane Database of Systematic Reviews, 2014 (PMC7032685).
```

After, marker [3] is the same source in two places (the falls meta-analysis in the table, and again on the EFSA paragraph). Count of `[3]` links on the page: 2.

```text
[favicon /favicons/pubmed.ncbi.nlm.nih.gov.png] [3]
href #cite-falls-2021
```

The first `[1]` link is present: true.

### Šaltiniai — before (`main`)

```text
Šaltiniai

Avenell A, Mak JCS, O'Connell DL. Vitamin D and vitamin D analogues for preventing fractures in post-menopausal women and older men. Cochrane Database of Systematic Reviews, 2014 (PMC7032685). Žiūrėta 2026 m. gruodžio 9 d..

de Souza MM ir kt. Vitamin D Supplementation and the Incidence of Fractures in the Elderly Healthy Population: A Meta-analysis of Randomized Controlled Trials. Journal of General Internal Medicine, 2024 (PMC11534935). Žiūrėta 2026 m. gruodžio 9 d..

Ling Y ir kt. Vitamin D supplementation reduces the risk of fall in the vitamin D deficient elderly: An updated meta-analysis. Clinical Nutrition, 2021 (PubMed 34656949). Žiūrėta 2026 m. gruodžio 9 d..

Martineau AR ir kt. Vitamin D supplementation to prevent acute respiratory tract infections. Systematic review and meta-analysis of individual participant data. BMJ, 2017 (PMC5310969). Žiūrėta 2026 m. gruodžio 9 d..

Jolliffe DA ir kt. Vitamin D supplementation to prevent acute respiratory infections. Systematic review and meta-analysis of stratified aggregate data. Lancet Diabetes & Endocrinology, 2025 (PMC12056739). Žiūrėta 2026 m. gruodžio 9 d..

Bjelakovic G ir kt. Vitamin D supplementation for prevention of cancer in adults. Cochrane Database of Systematic Reviews, 2014 (PMC11285304). Žiūrėta 2026 m. gruodžio 9 d..

Kuznia S ir kt. Efficacy of vitamin D3 supplementation on cancer mortality. Systematic review and individual patient data meta-analysis of randomised controlled trials. Ageing Research Reviews, 2023 (PMC10214278). Žiūrėta 2026 m. gruodžio 9 d..

Qudah T ir kt. Vitamin D supplementation and cardiovascular disease events. A systematic review and pooled meta-analysis of randomized clinical trials. Applied Physiology, Nutrition, and Metabolism, 2026 (PubMed 41183312). Žiūrėta 2026 m. gruodžio 9 d..

Bjelakovic G ir kt. Vitamin D supplementation for prevention of mortality in adults. Cochrane Database of Systematic Reviews, 2014 (PMC11285307). Žiūrėta 2026 m. gruodžio 9 d..

Ghaemi S ir kt. The effect of vitamin D supplementation on depression: a systematic review and dose-response meta-analysis of randomized controlled trials. Psychological Medicine, 2024 (PMC11650176). Žiūrėta 2026 m. gruodžio 9 d..

Manson JE ir kt. Vitamin D Supplements and Prevention of Cancer and Cardiovascular Disease. New England Journal of Medicine, 2019 (PMC6425757). Žiūrėta 2026 m. gruodžio 9 d..

Neale RE ir kt. The D-Health Trial. A randomised controlled trial of the effect of vitamin D on mortality. Lancet Diabetes & Endocrinology, 2022 (PubMed 35026158). Žiūrėta 2026 m. gruodžio 9 d..

LeBoff MS ir kt. VITamin D and OmegA-3 TriaL (VITAL). Effects of Vitamin D Supplements on Risk of Falls in the US Population. Journal of Clinical Endocrinology & Metabolism, 2020 (PMC7365686). Žiūrėta 2026 m. gruodžio 9 d..

Demay MB ir kt. Vitamin D for the Prevention of Disease. An Endocrine Society Clinical Practice Guideline. Journal of Clinical Endocrinology & Metabolism, 2024 (PubMed 38828931). Žiūrėta 2026 m. gruodžio 9 d..

Zittermann A, Trummer C, Theiler-Schwetz V, Pilz S. Long-term supplementation with 3200 to 4000 IU of vitamin D daily and adverse events. A systematic review and meta-analysis of randomized controlled trials. European Journal of Nutrition, 2023 (PMC10195747). Žiūrėta 2026 m. gruodžio 9 d..

National Institutes of Health, Office of Dietary Supplements. Vitamin D. Fact Sheet for Health Professionals. Žiūrėta 2026 m. gruodžio 9 d..

EFSA NDA Panel. Scientific opinion on the tolerable upper intake level for vitamin D, including the derivation of a conversion factor for calcidiol monohydrate. EFSA Journal, 2023 (PMC10407748). Žiūrėta 2026 m. gruodžio 9 d..

Komisijos reglamentas (ES) Nr. 274/2014, kuriuo taisoma Reglamento (ES) Nr. 432/2012 priedo redakcija lietuvių kalba (leidžiamų vartoti teiginių apie sveikumą sąrašas). Žiūrėta 2026 m. gruodžio 9 d..

Komisijos reglamentas (EB) Nr. 983/2009 dėl leidimo vartoti ir nesutikimo leisti vartoti teiginius apie maisto produktų sveikatingumą – susirgimo rizikos mažinimą ir apie vaikų vystymąsi bei sveikatą. Žiūrėta 2026 m. gruodžio 9 d..

Komisijos reglamentas (ES) 2016/1389, kuriuo leidžiama vartoti maisto produktų sveikumo teiginį, susijusį su vaikų vystymusi ir sveikata. Žiūrėta 2026 m. gruodžio 9 d..

Komisijos reglamentas (ES) Nr. 1228/2014, kuriuo vienus maisto produktų sveikumo teiginius, susijusius su rizikos susirgti mažinimu, vartoti leidžiama, o kitų neleidžiama. Žiūrėta 2026 m. gruodžio 9 d..

Europos Komisija. EU Register of Health Claims (duomenų rinkinys, data.europa.eu). Žiūrėta 2026 m. gruodžio 9 d..
```

### Šaltiniai — after (`template-v2`)

Collapsed `<details>`. Numbered list, smaller type. No favicons in this list. Order is first appearance on the page, then any citation that was not mentioned. Each entry is still title, link, and „Žiūrėta“ plus the access date. The doubled period in „9 d.." is the existing date „9 d." plus the sentence period already in the citation template. It is the same on `main`.

```text
## Šaltiniai

Avenell A, Mak JCS, O'Connell DL. Vitamin D and vitamin D analogues for preventing fractures in post-menopausal women and older men. Cochrane Database of Systematic Reviews, 2014 (PMC7032685). Žiūrėta 2026 m. gruodžio 9 d..

de Souza MM ir kt. Vitamin D Supplementation and the Incidence of Fractures in the Elderly Healthy Population: A Meta-analysis of Randomized Controlled Trials. Journal of General Internal Medicine, 2024 (PMC11534935). Žiūrėta 2026 m. gruodžio 9 d..

Ling Y ir kt. Vitamin D supplementation reduces the risk of fall in the vitamin D deficient elderly: An updated meta-analysis. Clinical Nutrition, 2021 (PubMed 34656949). Žiūrėta 2026 m. gruodžio 9 d..

Martineau AR ir kt. Vitamin D supplementation to prevent acute respiratory tract infections. Systematic review and meta-analysis of individual participant data. BMJ, 2017 (PMC5310969). Žiūrėta 2026 m. gruodžio 9 d..

Jolliffe DA ir kt. Vitamin D supplementation to prevent acute respiratory infections. Systematic review and meta-analysis of stratified aggregate data. Lancet Diabetes & Endocrinology, 2025 (PMC12056739). Žiūrėta 2026 m. gruodžio 9 d..

Bjelakovic G ir kt. Vitamin D supplementation for prevention of cancer in adults. Cochrane Database of Systematic Reviews, 2014 (PMC11285304). Žiūrėta 2026 m. gruodžio 9 d..

Kuznia S ir kt. Efficacy of vitamin D3 supplementation on cancer mortality. Systematic review and individual patient data meta-analysis of randomised controlled trials. Ageing Research Reviews, 2023 (PMC10214278). Žiūrėta 2026 m. gruodžio 9 d..

Qudah T ir kt. Vitamin D supplementation and cardiovascular disease events. A systematic review and pooled meta-analysis of randomized clinical trials. Applied Physiology, Nutrition, and Metabolism, 2026 (PubMed 41183312). Žiūrėta 2026 m. gruodžio 9 d..

Bjelakovic G ir kt. Vitamin D supplementation for prevention of mortality in adults. Cochrane Database of Systematic Reviews, 2014 (PMC11285307). Žiūrėta 2026 m. gruodžio 9 d..

Ghaemi S ir kt. The effect of vitamin D supplementation on depression: a systematic review and dose-response meta-analysis of randomized controlled trials. Psychological Medicine, 2024 (PMC11650176). Žiūrėta 2026 m. gruodžio 9 d..

Manson JE ir kt. Vitamin D Supplements and Prevention of Cancer and Cardiovascular Disease. New England Journal of Medicine, 2019 (PMC6425757). Žiūrėta 2026 m. gruodžio 9 d..

Neale RE ir kt. The D-Health Trial. A randomised controlled trial of the effect of vitamin D on mortality. Lancet Diabetes & Endocrinology, 2022 (PubMed 35026158). Žiūrėta 2026 m. gruodžio 9 d..

LeBoff MS ir kt. VITamin D and OmegA-3 TriaL (VITAL). Effects of Vitamin D Supplements on Risk of Falls in the US Population. Journal of Clinical Endocrinology & Metabolism, 2020 (PMC7365686). Žiūrėta 2026 m. gruodžio 9 d..

Komisijos reglamentas (ES) Nr. 274/2014, kuriuo taisoma Reglamento (ES) Nr. 432/2012 priedo redakcija lietuvių kalba (leidžiamų vartoti teiginių apie sveikumą sąrašas). Žiūrėta 2026 m. gruodžio 9 d..

Komisijos reglamentas (EB) Nr. 983/2009 dėl leidimo vartoti ir nesutikimo leisti vartoti teiginius apie maisto produktų sveikatingumą – susirgimo rizikos mažinimą ir apie vaikų vystymąsi bei sveikatą. Žiūrėta 2026 m. gruodžio 9 d..

Komisijos reglamentas (ES) 2016/1389, kuriuo leidžiama vartoti maisto produktų sveikumo teiginį, susijusį su vaikų vystymusi ir sveikata. Žiūrėta 2026 m. gruodžio 9 d..

Komisijos reglamentas (ES) Nr. 1228/2014, kuriuo vienus maisto produktų sveikumo teiginius, susijusius su rizikos susirgti mažinimu, vartoti leidžiama, o kitų neleidžiama. Žiūrėta 2026 m. gruodžio 9 d..

Europos Komisija. EU Register of Health Claims (duomenų rinkinys, data.europa.eu). Žiūrėta 2026 m. gruodžio 9 d..

EFSA NDA Panel. Scientific opinion on the tolerable upper intake level for vitamin D, including the derivation of a conversion factor for calcidiol monohydrate. EFSA Journal, 2023 (PMC10407748). Žiūrėta 2026 m. gruodžio 9 d..

Demay MB ir kt. Vitamin D for the Prevention of Disease. An Endocrine Society Clinical Practice Guideline. Journal of Clinical Endocrinology & Metabolism, 2024 (PubMed 38828931). Žiūrėta 2026 m. gruodžio 9 d..

National Institutes of Health, Office of Dietary Supplements. Vitamin D. Fact Sheet for Health Professionals. Žiūrėta 2026 m. gruodžio 9 d..

Zittermann A, Trummer C, Theiler-Schwetz V, Pilz S. Long-term supplementation with 3200 to 4000 IU of vitamin D daily and adverse events. A systematic review and meta-analysis of randomized controlled trials. European Journal of Nutrition, 2023 (PMC10195747). Žiūrėta 2026 m. gruodžio 9 d..
```

## (b) Apie / Privatumas wording

Only the Turnstile sentence changed, so the page says the script loads when the form is used. The rest of the paragraph is unchanged.

Before:

```text
Per formą gauname tik jūsų parašytą pranešimą ir, jei jį nurodote, puslapio adresą. Mes vardo, el. pašto ar IP adreso neklausiame ir nesaugome (žr. apie Turnstile toliau). Pranešimas persiunčiamas el. laišku svetainę tvarkančiam dirbtinio intelekto asistentui, saugomas jo pašto dėžutėje ir naudojamas tik svetainės turiniui taisyti. Svetainę teikia „Cloudflare, Inc.“ (JAV). Apsaugai nuo automatinių žinučių naudojamas „Cloudflare Turnstile“, kuris tikrinimui apdoroja techninę naršyklės informaciją, pvz., IP adresą ir naršyklės duomenis. „Cloudflare“ šiuos duomenis taip pat naudoja savo botų aptikimui tobulinti. Daugiau: [Turnstile privatumo priedas](https://www.cloudflare.com/turnstile-privacy-policy/). Prašome pranešime nerašyti asmens duomenų.
```

After:

```text
Per formą gauname tik jūsų parašytą pranešimą ir, jei jį nurodote, puslapio adresą. Mes vardo, el. pašto ar IP adreso neklausiame ir nesaugome (žr. apie Turnstile toliau). Pranešimas persiunčiamas el. laišku svetainę tvarkančiam dirbtinio intelekto asistentui, saugomas jo pašto dėžutėje ir naudojamas tik svetainės turiniui taisyti. Svetainę teikia „Cloudflare, Inc.“ (JAV). Apsaugai nuo automatinių žinučių naudojamas „Cloudflare Turnstile“, kuris įkeliamas tik naudojant formą. Tikrinimui jis apdoroja techninę naršyklės informaciją, pvz., IP adresą ir naršyklės duomenis. „Cloudflare“ šiuos duomenis taip pat naudoja savo botų aptikimui tobulinti. Daugiau: [Turnstile privatumo priedas](https://www.cloudflare.com/turnstile-privacy-policy/). Prašome pranešime nerašyti asmens duomenų.
```

Exact diff:

```diff
-Apsaugai nuo automatinių žinučių naudojamas „Cloudflare Turnstile“, kuris tikrinimui apdoroja techninę naršyklės informaciją, pvz., IP adresą ir naršyklės duomenis.
+Apsaugai nuo automatinių žinučių naudojamas „Cloudflare Turnstile“, kuris įkeliamas tik naudojant formą. Tikrinimui jis apdoroja techninę naršyklės informaciją, pvz., IP adresą ir naršyklės duomenis.
```

## (c) Every place „Papildai AI“ was changed

The domain `papildai.fyi` and the publisher „papildai.fyi redakcija“ were not changed. The package and Worker name `papildai-ai` were not changed. `content/_backlog.md` says „Papildai.ai“ (a different string) and was left as it is.

| Place | Before | After |
| --- | --- | --- |
| `src/config.ts` `SITE_NAME` (header, and the ` – PapildAI` suffix on titles) | Papildai AI | PapildAI |
| `src/content/pages/pradzia.md` title (home `<h1>` and document title) | Papildai AI | PapildAI |
| `src/content/pages/pradzia.md` first sentence | Papildai AI aprašo maisto papildus | PapildAI aprašo maisto papildus |
| `src/content/pages/apie.md` description | Papildai AI visiškai tvarko dirbtinis intelektas. | PapildAI visiškai tvarko dirbtinis intelektas. |
| `src/content/pages/apie.md` first sentence | Papildai AI yra svetainė apie maisto papildus. | PapildAI yra svetainė apie maisto papildus. |
| `public/favicon.svg` `<title>` | Papildai AI | PapildAI |
| `src/worker.ts` fallback page `<title>` | Pataisymai – Papildai AI | Pataisymai – PapildAI |
| `README.md` heading | # Papildai AI | # PapildAI |
| `README.md` settings list | `SITE_NAME` — `Papildai AI` | `SITE_NAME` — `PapildAI` |

The correction email subject stays `papildai.fyi pataisymas`. It did not contain „Papildai AI“.

## Git diff stat

```text
 .gitignore                             |   3 ++
 README.md                              |   6 +--
 astro.config.ts                        |   3 +-
 public/anchor-details.js               |  21 ++++++++
 public/favicon.svg                     |   2 +-
 public/favicons/generic.svg            |   5 ++
 public/pataisymas.js                   | 110 +++++++++++++++++++++++++++++++++++++---
 review/template-v2-samples.md          | 426 +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
 src/components/CitationList.astro      |  73 +++++++++++++++++----------
 src/components/Paragraphs.astro        |  12 ++++-
 src/components/SupplementArticle.astro | 351 +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++-----------------------------------
 src/config.ts                          |   2 +-
 src/content/pages/apie.md              |   6 +--
 src/content/pages/pradzia.md           |   4 +-
 src/lib/citation-favicons.ts           | 302 ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
 src/lib/favicon-integration.ts         |  22 ++++++++
 src/lib/favicon-manifest.ts            |  26 ++++++++++
 src/lib/supplement-schema.ts           |  77 ++++++++++++++++++++++++++++
 src/pages/apie.astro                   |   3 +-
 src/styles/global.css                  | 111 +++++++++++++++++++++++++++++++++++++++-
 src/worker.ts                          |  57 +++++++++++++++------
 21 files changed, 1461 insertions(+), 161 deletions(-)
```
