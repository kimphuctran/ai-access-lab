# Mémoire et accès fonctionnel

[English](README.md) · **Français** · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## La trieuse a-t-elle mémorisé sa décision ou l’a-t-elle recalculée ?

Deux machines lisent les mêmes deux marques sur un colis. L’une mémorise la voie de destination. L’autre garde les deux marques et calcule la voie sur demande. Effacez certaines décisions, puis comparez les réponses après un délai.

[Ouvrir le laboratoire](https://kimphuctran.github.io/ai-access-lab/?lang=fr) · [Télécharger la version autonome](https://github.com/kimphuctran/ai-access-lab/raw/refs/heads/master/index.html) · [Examiner le calcul](model.js) · [Vérifier les exemples](model.test.js)

## Manuscrit associé

*Unconscious Processing and Conscious Access in Artificial Intelligence: Memory, reasoning and social interaction*  
Kim Phuc Tran · **En cours d’évaluation**

[![Choix correct de la voie après un délai](preview.webp)](https://kimphuctran.github.io/ai-access-lab/?lang=fr)

### Origine de la recherche

En **2019**, Kim Phuc Tran et ses collègues ont étudié la [détection d’anomalies dans les chaînes logistiques](https://www.sciencedirect.com/science/article/pii/S240589631931554X) par des modèles séquentiels. Ici, deux systèmes donnent la même réponse. Comment distinguer un rappel en mémoire d’un nouveau calcul ?

## Première expérience

Partez de « Réponses identiques ». Portez l’effacement supplémentaire à 50 % et comparez les courbes. Avec « Croisement », trouvez le premier pas entier où la voie mémorisée l’emporte.

Avant de modifier un paramètre, choisissez **Épingler pour comparer**. Comparez les valeurs enregistrées aux valeurs actuelles au-dessus du graphique. **Afficher les résultats chiffrés** donne les points de la courbe. **Exporter en CSV** enregistre la série actuelle et **Enregistrer en JSON** conserve la comparaison détaillée.

| Scénario | Rappel | Recalcul | Écart de précision | Interprétation |
|---|---:|---:|---:|---|
| Effacer les décisions | 38.08% | 51.15% | -13.08 pts | À ce délai, le recalcul est plus précis. |
| Réponses identiques | 51.15% | 51.15% | 0.00 pts | Les deux machines se valent à tous les délais. |
| Croisement | 50.10% | 32.71% | +17.40 pts | À ce délai, le rappel est plus précis. |

Le recalcul gagne 13.08 points de pourcentage. La voie est conservée dans 17.43 % des essais et les deux marques dans 34.87 %. Même après une perte, la machine peut deviner juste.

## Question de recherche et hypothèses

Une réponse exacte ne révèle pas forcément quand l’information est devenue accessible. Sous des hypothèses explicites sur la mémoire, on cherche à distinguer rappel et recalcul par une intervention sélective.

```text
Stored survival = (1 − e)(1 − s)ᵗ    ·    Both marks survive = (1 − r)²ᵗ    ·    Accuracy = 25% + 75% × survival
```

| Paramètre | Plage | Valeur initiale |
|---|---:|---:|
| Délai de rappel | 0–15 pas | 5 pas |
| Perte de la voie par pas | 0–30 % | 19 % |
| Perte par marque et par pas | 0–25 % | 10 % |
| Effacement supplémentaire de la voie | 0–100 % | 50 % |

Les marques sont des chiffres indépendants équiprobables de 0 à 3. Leur somme modulo quatre donne la voie. À chaque pas, la voie se perd avec probabilité s ou chaque marque avec probabilité r, indépendamment. Avant le rappel, même sans délai, un effacement unique de probabilité e cible la voie seule.

Un enregistrement intact donne la bonne voie. Si une marque manque, les quatre voies sont équiprobables. Les deux machines devinent donc au hasard après une perte essentielle. Ces probabilités exactes concernent une tâche fictive. Le résultat dépend de l’effacement sélectif et ne teste pas la conscience subjective.

Les chiffres proviennent de scénarios simulés qui illustrent une question de recherche. Ils ne constituent ni des estimations empiriques ni une preuve d’efficacité sur le terrain.

## Exécution et vérification

Enregistrez `index.html` et ouvrez-le dans un navigateur. Les calculs et les exports s’effectuent en local. Après téléchargement, aucune installation, connexion Internet, création de compte ou transmission de données n’est nécessaire.

Avec Node.js 18 ou une version ultérieure, vérifiez le modèle et testez les trois scénarios prédéfinis ainsi que les 81 combinaisons de paramètres.

```bash
node model.test.js
node scenarios.test.js
```

La page autonome reprend le calcul de `model.js`. Après toute modification du modèle, lancez `node sync.js` pour actualiser la copie intégrée. Le tableau et la capture d’écran du README correspondent aux paramètres initiaux.

[Parcourir les logiciels de recherche](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

[Découvrir les 17 laboratoires interactifs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=fr)
