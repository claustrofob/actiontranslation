---
layout: page
lang: sv
title: Integritetspolicy
---

# Integritetspolicy

Senast uppdaterad: 24 december 2026

Action Translation är en app för iPhone, iPad och Mac som översätter text med den AI-leverantör du väljer. Den här policyn förklarar vad som händer med dina data när du använder appen.

## I korthet

- Utvecklaren av Action Translation samlar inte in, tar inte emot och lagrar inte dina data. Appen har inga konton, servrar, annonser, analysverktyg eller spårning.
- När du startar en översättning skickas texten direkt från din enhet till den AI-leverantör du har valt.
- Din översättningshistorik och dina inställningar stannar på din enhet. Dina API-nycklar sparas i iCloud-nyckelringen och den leverantör du har valt i iCloud. Med iCloud-synkronisering på sparas historiken även i ditt eget iCloud-konto.

## Vad som skickas till din AI-leverantör

Genom att lägga till en API-nyckel i Inställningar tillåter du appen att skicka de data som beskrivs nedan till den leverantören. Nyckeln synkroniseras till dina andra enheter som är inloggade med samma Apple-konto, och ditt tillstånd gäller även där. Ta bort nyckeln för att återkalla ditt tillstånd: den tas då bort från alla dina enheter.

Inget skickas förrän du startar en översättning. När du gör det skickar appen följande direkt till den leverantör som har valts i Inställningar (Google, Anthropic eller OpenAI):

- texten du vill översätta;
- översättningsinstruktionerna, inklusive modell, målspråk och källspråk om du har valt ett;
- din API-nyckel, som identifierar dig hos leverantören.

Som alla internettjänster tar leverantören också emot tekniska anslutningsdata, till exempel din IP-adress.

Leverantören behandlar dessa data enligt sina egna villkor och sin integritetspolicy samt ditt avtal med leverantören. Villkoren kan skilja sig mellan olika abonnemang: vissa kostnadsfria abonnemang tillåter till exempel att leverantören använder inskickat innehåll för att förbättra sina produkter. Läs leverantörens villkor innan du översätter konfidentiell eller personlig information.

- [Googles integritetspolicy](https://policies.google.com/privacy) och [villkor för Gemini API](https://ai.google.dev/gemini-api/terms)
- [Anthropics integritetspolicy](https://www.anthropic.com/legal/privacy)
- [OpenAI:s integritetspolicy](https://openai.com/policies/privacy-policy/)

## Vad som stannar på din enhet

- **Översättningshistorik:** alla översättningar, tills du raderar dem, inklusive källtext, resultat, språk, modell, datum och svarstid.
- **Inställningar:** din leverantör, ditt målspråk, de språk du använder mest och textstorleken.
- **Förslag om dricks:** hur många översättningar du har gjort, om du har gömt förslaget och om du har gett dricks.

Appen och dess tillägg använder dessa data tillsammans på din enhet: på iPhone och iPad delningsmenyn, kommandot Översätt, reglaget Översätt och widgeten; på Mac delningsmenyn, menyn Tjänster och widgeten. Widgeten Senaste översättningar visar dina senaste översättningar på hemskärmen eller skrivbordet, där alla som ser skärmen kan läsa dem; ta bort widgeten om du inte vill det.

När en översättning blir klar medan appen inte visas på skärmen visar appen en notis med texten och dess översättning, om du tillåter notiser. Notiserna skapas på din enhet; du kan stänga av dem i enhetens inställningar.

Bara din historik, dina API-nycklar och den leverantör du har valt lämnar din enhet, via din iCloud, som beskrivs nedan. Dessa data kan också ingå i säkerhetskopior av enheten beroende på dina enhetsinställningar.

## iCloud

**API-nycklar** lagras i iCloud-nyckelringen, som är totalsträckskrypterad, så att en nyckel du lägger till eller tar bort på en enhet läggs till eller tas bort på alla dina enheter som är inloggade med samma Apple-konto. Om iCloud-nyckelringen är avstängd stannar nycklarna i nyckelringen på din enhet.

**Den leverantör du har valt** sparas i iCloud-lagringen för nyckel-värde-par, så att alla dina enheter använder samma leverantör. Målspråket ställs in separat på varje enhet.

**Översättningshistorik:** med iCloud-synkronisering på i inställningarna (den är på som standard) sparar appen din historik i den privata iCloud-databasen för ditt Apple-konto, så att historiken är densamma på alla dina enheter. Om du inte är inloggad i iCloud, eller om iCloud är avstängt för appen, stannar historiken bara på din enhet. Stäng av iCloud-synkronisering i inställningarna för att sluta synkronisera; kopian som redan finns i iCloud ligger kvar tills du raderar den.

Apple lagrar dessa data enligt sin egen integritetspolicy; utvecklaren har ingen åtkomst till något av dem.

## Innehåll från andra appar och åtkomst till enheten

Delningstillägget tar bara emot den text eller länk som du väljer att dela med det. På Mac ger menyn Tjänster appen bara den text du har markerat. I båda fallen hamnar texten i inmatningsfältet, och inget skickas förrän du startar översättningen. Appen skriver bara till urklipp när du trycker på Kopiera. Den ber inte om åtkomst till dina kontakter, bilder, din plats, mikrofon eller kamera.

Om Action Translation är din förvalda översättningsapp på iPhone eller iPad får den bara den markerade texten från kommandot Översätt i andra appar, och översättningen startar direkt. Översättningen sparas i din historik. Om du trycker på Ersätt skickas översättningen tillbaka till den appen i stället för den markerade texten.

## Radera dina data

- För att radera en översättning sveper du på den i historiken, eller håller fingret på den (på Mac kontroll-klickar du på den) och väljer Radera. Om du vill radera många på en gång använder du Rensa historik i Hela historiken.
- Med iCloud-synkronisering på raderas en översättning du raderar även från iCloud och från dina andra enheter.
- Töm fältet för en API-nyckel i Inställningar för att ta bort den. Med iCloud-nyckelringen på tas nyckeln bort från alla dina enheter.
- När du raderar appen tas inställningarna och historiken på den enheten bort. API-nycklarna tas inte bort från iCloud-nyckelringen, så rensa dem först. Historiken i iCloud finns kvar: för att radera den, gå till Inställningar > [ditt namn] > iCloud > Hantera lagring > Action Translation på iPhone eller iPad, eller Systeminställningar > [ditt namn] > iCloud > Hantera på Mac, och radera dess data.
- Kontakta din AI-leverantör för att få tillgång till eller radera data som leverantören har sparat.

## Apple och den här webbplatsen

Apple hanterar nedladdningar från App Store enligt sin egen integritetspolicy. Om du väljer att dela analysdata med apputvecklare i dina enhetsinställningar kan Apple ge utvecklaren krasch- och användningsrapporter som inte identifierar dig.

Dricks i Inställningar är frivilliga köp inuti appen. Apple hanterar betalningen enligt sina egna villkor; utvecklaren får inga betalningsuppgifter och dricks låser inte upp något. För att appen ska sluta föreslå dricks när du väl har gett dricks kontrollerar den din köphistorik i App Store på din enhet.

Den här webbplatsen finns på GitHub Pages, och GitHub kan logga besökares IP-adresser. Webbplatsen använder inga egna cookies eller analysverktyg.

Varje gång du öppnar appen eller något av dess tillägg hämtar den listan över AI-modeller som den använder från den här webbplatsen. Begäran innehåller ingen text som du översätter och inga personuppgifter, men som vid alla webbplatsbesök kan GitHub logga din IP-adress.

## Barn

Utvecklaren samlar inte medvetet in personuppgifter från någon, inklusive barn.

## Ändringar i den här policyn

Om policyn ändras publiceras den nya versionen på den här sidan med ett nytt datum.

## Kontakt

Om du har frågor kan du [skapa ett ärende på GitHub](https://github.com/claustrofob/actiontranslation/issues). Ärenden är offentliga, så ange inte personuppgifter eller API-nycklar. Skicka integritetsförfrågningar till [action.translation.app@gmail.com](mailto:action.translation.app@gmail.com).
