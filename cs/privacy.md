---
layout: page
lang: cs
title: Zásady ochrany osobních údajů
---

# Zásady ochrany osobních údajů

Poslední aktualizace: 24. prosince 2026

Action Translation je aplikace pro iPhone, iPad a Mac, která překládá text pomocí poskytovatele AI podle vašeho výběru. Tyto zásady vysvětlují, co se při používání aplikace děje s vašimi údaji.

## Stručně

- Vývojář aplikace Action Translation vaše údaje neshromažďuje, nepřijímá ani neukládá. Aplikace nemá účty, servery, reklamy, analytiku ani sledování.
- Když spustíte překlad, text se odešle z vašeho zařízení přímo vybranému poskytovateli AI.
- Historie překladů a nastavení zůstávají ve vašem zařízení. Klíče API jsou uložené v Klíčence na iCloudu a vybraný poskytovatel na iCloudu. Při zapnuté synchronizaci s iCloudem je historie uložená také ve vašem účtu iCloud.

## Co se odesílá poskytovateli AI

Přidáním klíče API v Nastavení povolujete aplikaci odesílat tomuto poskytovateli údaje popsané níže. Klíč se synchronizuje do vašich ostatních zařízení přihlášených ke stejnému účtu Apple a vaše svolení platí i tam. Svolení odvoláte odstraněním klíče: odstraní se ze všech vašich zařízení.

Dokud nespustíte překlad, neodesílá se nic. Po spuštění aplikace odešle přímo poskytovateli vybranému v Nastavení (Google, Anthropic nebo OpenAI):

- text, který chcete přeložit;
- pokyny k překladu včetně modelu, cílového jazyka a zdrojového jazyka, pokud jste ho vybrali;
- váš klíč API, podle kterého vás poskytovatel identifikuje.

Jako každá internetová služba získává poskytovatel také technické údaje o připojení, například vaši IP adresu.

Poskytovatel tyto údaje zpracovává podle vlastních podmínek, zásad ochrany osobních údajů a vaší smlouvy s ním. Podmínky se mohou lišit podle tarifu: některé bezplatné tarify například poskytovateli umožňují používat odeslaný obsah ke zlepšování produktů. Než začnete překládat důvěrné nebo osobní informace, přečtěte si podmínky svého poskytovatele.

- [Zásady ochrany soukromí Google](https://policies.google.com/privacy) a [podmínky Gemini API](https://ai.google.dev/gemini-api/terms)
- [Zásady ochrany osobních údajů Anthropic](https://www.anthropic.com/legal/privacy)
- [Zásady ochrany osobních údajů OpenAI](https://openai.com/policies/privacy-policy/)

## Co zůstává ve vašem zařízení

- **Historie překladů:** všechny překlady, dokud je nesmažete, včetně zdrojového textu, výsledku, jazyků, modelu, data a doby odezvy.
- **Nastavení:** poskytovatel, cílový jazyk, nejpoužívanější jazyky a velikost textu.
- **Nabídka spropitného:** kolik překladů jste provedli, zda jste nabídku skryli a zda jste dali spropitné.

Aplikace a její rozšíření používají tyto údaje společně ve vašem zařízení: na iPhonu a iPadu nabídka sdílení, příkaz Přeložit, ovládací prvek Přeložit a widget; na Macu nabídka sdílení, nabídka Služby a widget. Widget Nedávné překlady zobrazuje vaše poslední překlady na ploše iPhonu, iPadu nebo Macu, kde si je může přečíst každý, kdo vidí na vaši obrazovku; pokud to nechcete, widget odstraňte.

Když překlad skončí ve chvíli, kdy aplikace není na obrazovce, aplikace zobrazí oznámení s textem a jeho překladem, pokud oznámení povolíte. Oznámení se vytvářejí ve vašem zařízení; vypnout je můžete v nastavení zařízení.

Vaše zařízení opouští jen historie, klíče API a vybraný poskytovatel, a to přes váš iCloud, jak je popsáno níže. Tyto údaje mohou být podle nastavení zařízení také součástí záloh zařízení.

## iCloud

**Klíče API** se ukládají do Klíčenky na iCloudu, která je chráněná koncovým šifrováním, takže klíč, který přidáte nebo odstraníte v jednom zařízení, se přidá nebo odstraní na všech vašich zařízeních přihlášených ke stejnému účtu Apple. Pokud je Klíčenka na iCloudu vypnutá, klíče zůstávají v klíčence vašeho zařízení.

**Vybraný poskytovatel** se ukládá do úložiště klíčů a hodnot na iCloudu, takže všechna vaše zařízení používají stejného. Cílový jazyk má každé zařízení vlastní.

**Historie překladů:** když je v nastavení zapnutá synchronizace s iCloudem (ve výchozím stavu je zapnutá), aplikace ukládá historii do soukromé databáze iCloudu vašeho účtu Apple, takže historie je stejná na všech vašich zařízeních. Pokud nejste přihlášeni k iCloudu nebo je iCloud pro aplikaci vypnutý, historie zůstává jen ve vašem zařízení. Synchronizaci zastavíte vypnutím synchronizace s iCloudem v nastavení; kopie, která už je v iCloudu, tam zůstane, dokud ji nesmažete.

Apple tyto údaje uchovává podle svých zásad ochrany osobních údajů; vývojář nemá přístup k žádným z nich.

## Obsah z jiných aplikací a přístup k zařízení

Rozšíření pro sdílení obdrží pouze text nebo odkaz, který se s ním rozhodnete sdílet. Na Macu předá nabídka Služby aplikaci pouze vybraný text. V obou případech se text vloží do vstupního pole a nic se neodešle, dokud nespustíte překlad. Aplikace zapisuje do schránky pouze po klepnutí na Kopírovat. Nežádá o přístup ke kontaktům, fotkám, poloze, mikrofonu ani fotoaparátu.

Pokud je Action Translation vaší výchozí aplikací pro překlad na iPhonu nebo iPadu, příkaz Přeložit v jiných aplikacích jí předá pouze vybraný text a překlad začne okamžitě. Překlad se uloží do historie. Když klepnete na Nahradit, překlad se vrátí do dané aplikace místo vybraného textu.

## Smazání údajů

- Překlad smažete přejetím v historii nebo tak, že ho podržíte (na Macu na něj kliknete se stisknutou klávesou Control) a zvolíte Smazat. Více překladů najednou smažete pomocí Smazat historii v Celé historii.
- Při zapnuté synchronizaci s iCloudem se smazaný překlad smaže i z iCloudu a z vašich ostatních zařízení.
- Klíč API odstraníte vymazáním jeho pole v Nastavení. Při zapnuté Klíčence na iCloudu se klíč odstraní ze všech vašich zařízení.
- Smazáním aplikace se odstraní nastavení a historie v tomto zařízení. Klíče API se tím z Klíčenky na iCloudu neodstraní, proto je nejprve vymažte. Historie v iCloudu zůstane: smažete ji na iPhonu nebo iPadu v Nastavení > [vaše jméno] > iCloud > Spravovat úložiště > Action Translation, na Macu v Nastavení systému > [vaše jméno] > iCloud > Spravovat, smazáním jejích dat.
- Pro přístup k údajům uloženým u poskytovatele AI nebo jejich smazání se obraťte na daného poskytovatele.

## Apple a tento web

Stahování z App Storu zajišťuje Apple podle vlastních zásad ochrany osobních údajů. Pokud v nastavení zařízení povolíte sdílení analytických dat s vývojáři aplikací, může Apple vývojáři poskytovat zprávy o pádech a používání, které vás neidentifikují.

Spropitné v Nastavení je dobrovolný nákup v aplikaci. Platbu zpracovává Apple podle vlastních podmínek; vývojář nedostává žádné platební údaje a spropitné nic neodemyká. Aby aplikace přestala spropitné nabízet, jakmile ho dáte, kontroluje ve vašem zařízení vaši historii nákupů v App Storu.

Tento web je hostován na GitHub Pages a GitHub může zaznamenávat IP adresy návštěvníků. Samotný web nepoužívá cookies ani analytiku.

Pokaždé, když otevřete aplikaci nebo některé z jejích rozšíření, stáhne z tohoto webu seznam modelů AI, které používá. Požadavek neobsahuje text, který překládáte, ani žádné osobní údaje, ale jako při každé návštěvě webu může GitHub zaznamenat vaši IP adresu.

## Děti

Vývojář vědomě neshromažďuje osobní údaje od nikoho, ani od dětí.

## Změny těchto zásad

Pokud se tyto zásady změní, nová verze bude zveřejněna na této stránce s novým datem.

## Kontakt

Máte-li dotazy, [založte issue na GitHubu](https://github.com/claustrofob/actiontranslation/issues). Issues jsou veřejné, proto do nich neuvádějte osobní údaje ani klíče API. Žádosti týkající se ochrany soukromí posílejte na [action.translation.app@gmail.com](mailto:action.translation.app@gmail.com).
