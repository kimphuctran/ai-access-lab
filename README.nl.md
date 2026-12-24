# Geheugen en functionele toegang

[English](README.md) · [Français](README.fr.md) · **Nederlands** · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Heeft de sorteermachine de beslissing onthouden of opnieuw berekend?

Twee machines lezen dezelfde twee tekens op een pakket. De ene slaat de bestemmingsbaan op. De andere bewaart beide tekens en berekent de baan op verzoek. Wis enkele beslissingen en vergelijk de antwoorden na een wachttijd.

[Open het lab](https://kimphuctran.github.io/ai-access-lab/?lang=nl) · [Download de zelfstandige versie](https://github.com/kimphuctran/ai-access-lab/raw/refs/heads/master/index.html) · [Bekijk de berekening](model.js) · [Controleer de voorbeelden](model.test.js)

## Bijbehorend manuscript

*Unconscious Processing and Conscious Access in Artificial Intelligence: Memory, reasoning and social interaction*  
Kim Phuc Tran · **In beoordeling**

[![Juiste baankeuze na een wachttijd](preview.webp)](https://kimphuctran.github.io/ai-access-lab/?lang=nl)

### Achtergrond van het onderzoek

In **2019** onderzochten Kim Phuc Tran en collega’s met sequentiemodellen de [detectie van afwijkingen in toeleveringsketens](https://www.sciencedirect.com/science/article/pii/S240589631931554X). Hoe onderscheiden we ophalen uit het geheugen en opnieuw berekenen wanneer twee systemen hetzelfde antwoord geven?

## Een eerste experiment

Begin met ‘Gelijke antwoorden’. Verhoog de extra wiskans tot 50% en vergelijk de curves. Zoek bij ‘Kruispunt’ de eerste hele stap waarop de opgeslagen baan beter scoort.

Kies **Vastzetten om te vergelijken** voordat u een instelling wijzigt. Vergelijk de opgeslagen en actuele waarden boven de grafiek. Met **Numerieke resultaten bekijken** ziet u de meetpunten. Met **CSV exporteren** bewaart u de huidige reeks en met **JSON opslaan** de volledige vergelijking.

| Scenario | Ophalen | Herberekenen | Verschil in nauwkeurigheid | Interpretatie |
|---|---:|---:|---:|---|
| Beslissingen wissen | 38.08% | 51.15% | -13.08 pp | Bij deze wachttijd is herberekenen nauwkeuriger. |
| Gelijke antwoorden | 51.15% | 51.15% | 0.00 pp | Beide machines scoren gelijk bij elke wachttijd. |
| Kruispunt | 50.10% | 32.71% | +17.40 pp | Bij deze wachttijd is ophalen nauwkeuriger. |

Herberekenen ligt 13.08 procentpunt voor. De baan blijft in 17.43% van de proeven bewaard en beide tekens in 34.87%. Na gegevensverlies kan de machine nog juist gokken.

## Onderzoeksvraag en aannames

Een juist antwoord zegt niet altijd wanneer de inhoud beschikbaar werd. Onder expliciete aannames over het geheugen testen we of een gerichte ingreep ophalen van herberekenen kan onderscheiden.

```text
Stored survival = (1 − e)(1 − s)ᵗ    ·    Both marks survive = (1 − r)²ᵗ    ·    Accuracy = 25% + 75% × survival
```

| Invoer | Bereik | Beginwaarde |
|---|---:|---:|
| Wachttijd voor ophalen | 0–15 stappen | 5 stappen |
| Baanverlies per stap | 0–30 % | 19 % |
| Verlies per teken per stap | 0–25 % | 10 % |
| Extra wissing van de baan | 0–100 % | 50 % |

De tekens zijn onafhankelijke, even waarschijnlijke cijfers van 0 tot 3. Hun som modulo vier geeft de baan. Per stap verdwijnt onafhankelijk de baan met kans s of elk teken met kans r. Vóór het ophalen wordt alleen de baan eenmalig extra gewist met kans e, ook zonder wachttijd.

Een intact geheugen geeft de juiste baan. Ontbreekt een teken, dan zijn alle vier de banen even waarschijnlijk. Beide machines gokken dus uniform bij verlies van essentiële informatie. Dit zijn exacte kansen voor een fictieve taak. Het resultaat hangt af van selectief wissen en toetst geen subjectief bewustzijn.

De cijfers komen uit gesimuleerde scenario’s die een onderzoeksvraag illustreren. Ze zijn geen empirische schattingen en tonen de effectiviteit in de praktijk niet aan.

## Uitvoeren en controleren

Sla `index.html` op en open het bestand in een browser. Alle berekeningen en exports gebeuren lokaal. Na het downloaden zijn geen installatie, account, internetverbinding of gegevensupload nodig.

Gebruik Node.js 18 of hoger om het model, de drie voorbeeldscenario’s en de 81 parametercombinaties te controleren.

```bash
node model.test.js
node scenarios.test.js
```

De zelfstandige pagina bevat dezelfde berekening als `model.js`. Voer na een wijziging in het model `node sync.js` uit om de ingesloten versie bij te werken. De tabel en de schermafbeelding in de README tonen de oorspronkelijke instellingen.

[Bekijk de onderzoekssoftware](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

[Bekijk alle 17 interactieve onderzoekslabs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=nl)
