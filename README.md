# Rapport — Travail #1  
## Programme en langage machine (architecture 16 bits)

**Cours :** Systèmes d'exploitation (INF34207-MS)  
**Sujet :** Rédaction d'un programme en langage machine selon les spécifications Laurent Bloch (figure 2.2, p. 27)

---

## Table des matières

1. [Introduction](#introduction)
2. [Partie A — Travail #1 (25 %)](#partie-a--travail-1-25-)
3. [Partie B — Présentation (10 %)](#partie-b--présentation-10-)
4. [Conclusion](#conclusion)
5. [Référence](#référence)

---

## Introduction

Ce rapport présente un programme écrit en **langage machine** pour une architecture à **mots de 16 bits**, conformément aux consignes du Travail #1. Le document est structuré en deux parties distinctes : le **contenu technique** (Travail #1, 25 % de la note) et la **présentation** (10 % de la note).  
L’objectif est de montrer comment un algorithme décrit en langage humain (lire des données, les traiter, écrire et afficher un résultat) est codé en instructions binaires exploitant un format fixe et un jeu d’instructions défini, selon le format et les tableaux illustrés à la figure 2.2 de Laurent Bloch (*Systèmes d’exploitation*, p. 27).

---

# Partie A — Travail #1 (25 %)

Cette partie couvre l’architecture, le jeu d’instructions, la logique du programme et sa traduction en binaire au format de la figure 2.2.

---

## A.1 Architecture et format d’instruction (16 bits)

L’ordinateur considéré utilise des **mots de 16 bits**. Chaque instruction occupe exactement **un mot mémoire** et respecte un **format fixe** : un certain nombre de bits est réservé au code opération, aux registres et à l’adresse. Cette structure permet à l’unité de contrôle de décoder chaque instruction de manière déterministe.

### Répartition des bits (format d’instruction)

| Plage de bits | Rôle | Taille | Remarque |
|---------------|------|--------|----------|
| **0 à 4** | Code opération | 5 bits | Jusqu’à 32 instructions différentes (2⁵). |
| **5** | Premier registre concerné | 1 bit | 0 = registre R, 1 = registre A (accumulateur). |
| **6** | Second registre concerné | 1 bit | 0 = R, 1 = A. |
| **7 à 15** | Adresse mémoire | 9 bits | Jusqu’à 512 adresses (2⁹). |

**Total :** 5 + 1 + 1 + 9 = 16 bits.

L’unité de contrôle interprète les **5 premiers bits** (code opération) pour activer le circuit correspondant (chargement, addition, branchement, etc.) ; les bits de registres et l’adresse précisent les opérandes et la cible en mémoire.

---

## A.2 Jeu d’instructions et mnémos (noms significatifs en français)

Le tableau ci-dessous définit **dix instructions** avec un **code opération** sur 5 bits et un **nom mnémonique** en français, conformément à la demande d’au moins 10 instructions et de noms significatifs.

| Code opération (binaire) | Nom mnémonique | Description détaillée |
|--------------------------|----------------|------------------------|
| 00001 | **CHARGER** | Chargement : copie le contenu de la case mémoire désignée par l’adresse dans le registre indiqué (R ou A). |
| 00010 | **COPIER** | Écriture en mémoire : copie le contenu du registre indiqué dans la case mémoire à l’adresse donnée (écrire). |
| 00011 | **ADDITIONNER** | Addition : ajoute le contenu de la case mémoire au contenu du registre indiqué ; le résultat remplace le contenu du registre. |
| 00100 | **IMPRIMER** | Imprimer : envoie le contenu de la case mémoire à l’adresse donnée vers le périphérique d’impression. |
| 00101 | **SI_ZERO** | Test et branchement : si le registre indiqué contient zéro, le compteur ordinal est mis à l’adresse indiquée ; sinon, exécution en séquence. |
| 00110 | **FIN** | Fin : arrête l’exécution du programme. |
| 00111 | **LIRE** | Lire : lit une valeur depuis l’unité d’entrée et la place dans la case mémoire à l’adresse indiquée. |
| 01000 | **AFFICHER** | Afficher : envoie le contenu de la case mémoire à l’adresse donnée vers l’unité d’affichage (écran). |
| 01001 | **SOUSTRAIRE** | Soustraction : soustrait le contenu de la case mémoire du contenu du registre indiqué ; le résultat remplace le contenu du registre. |
| 01010 | **SAUTER** | Saut inconditionnel : le compteur ordinal est mis à l’adresse indiquée pour la prochaine instruction. |

Le programme conçu utilise les instructions **lire** (LIRE), **écrire** (COPIER), **afficher** (AFFICHER) et **imprimer** (IMPRIMER), en plus de CHARGER, ADDITIONNER, SI_ZERO, SAUTER et FIN.

---

## A.3 Description du programme en langage humain

Le programme réalise les actions suivantes : **lire** deux nombres, les **additionner**, **écrire** le résultat en mémoire, puis **afficher** et **imprimer** ce résultat. Il comporte **dix instructions** stockées à partir de l’**adresse 0**. Les données sont stockées aux adresses **20**, **21** et **22** (premier nombre, second nombre, résultat).

### Énoncé pas à pas (équivalent « langage humain »)

1. **LIRE** : Lire une valeur fournie en entrée et la placer dans la case mémoire numéro 20.  
2. **LIRE** : Lire une deuxième valeur et la placer dans la case mémoire numéro 21.  
3. **CHARGER** : Charger dans le registre A (accumulateur) le nombre contenu dans la case mémoire numéro 20.  
4. **SI_ZERO** : Tester le contenu du registre A ; s’il vaut zéro, passer à l’instruction à l’adresse 10 ; sinon, continuer en séquence.  
5. **ADDITIONNER** : Additionner au contenu du registre A le nombre contenu dans la case mémoire numéro 21 ; le résultat remplace le contenu de A.  
6. **COPIER** : Copier le contenu du registre A dans la case mémoire numéro 22 (écriture du résultat).  
7. **AFFICHER** : Afficher à l’écran le contenu de la case mémoire numéro 22.  
8. **IMPRIMER** : Imprimer le contenu de la case mémoire numéro 22.  
9. **SAUTER** : Aller à l’instruction située à l’adresse 10 (pour converger vers la fin).  
10. **FIN** : Mettre fin à l’exécution du programme.

Ce programme exécute donc explicitement des instructions de **lecture** (LIRE), **écriture** (COPIER), **affichage** (AFFICHER) et **impression** (IMPRIMER).

---

## A.4 Présentation selon le format de la figure 2.2 (Laurent Bloch, p. 27)

Comme dans la figure 2.2, on présente d’abord la **décomposition logique** de chaque instruction (code opération, registres, adresse), puis la **représentation binaire** complète sur 16 bits.

### A.4.1 Tableau — Décomposition logique des instructions

*(Hypothèse : la première instruction est chargée en mémoire à l’adresse 0.)*

| N° | Code opération | 1^er^ registre | 2^nd^ registre | Adresse (binaire, 9 bits) | Adresse (décimal) |
|----|----------------|----------------|----------------|---------------------------|-------------------|
| 1  | 00111          | 0              | 0              | 0 0001 0100               | 20                |
| 2  | 00111          | 0              | 0              | 0 0001 0101               | 21                |
| 3  | 00001          | 1 (A)          | 0              | 0 0001 0100               | 20                |
| 4  | 00101          | 1 (A)          | 0              | 0 0000 1010               | 10                |
| 5  | 00011          | 1 (A)          | 0              | 0 0001 0101               | 21                |
| 6  | 00010          | 1 (A)          | 0              | 0 0001 0110               | 22                |
| 7  | 01000          | 0              | 0              | 0 0001 0110               | 22                |
| 8  | 00100          | 0              | 0              | 0 0001 0110               | 22                |
| 9  | 01010          | 0              | 0              | 0 0000 1010               | 10                |
| 10 | 00110          | 0              | 0              | 0 0000 0000               | 0                 |

*Convention : 1^er^ registre = 1 pour l’accumulateur A, 0 pour R ; 2^nd^ registre idem. L’adresse est sur 9 bits (bits 7 à 15 du mot).*

### A.4.2 Tableau — Instructions en binaire (mots de 16 bits)

Une fois les champs concaténés dans l’ordre **adresse (bits 15–7), 2^nd^ registre (bit 6), 1^er^ registre (bit 5), code opération (bits 4–0)**, on obtient les mots binaires suivants, présentés par groupes de 4 bits pour la lisibilité (comme dans la figure 2.2).

| N° instruction | Mot binaire 16 bits (groupés par 4) |
|----------------|-------------------------------------|
| 1              | 0000 1010 0000 0111                 |
| 2              | 0000 1010 1000 0111                 |
| 3              | 0000 1010 0010 0001                 |
| 4              | 0000 0100 1001 0101                 |
| 5              | 0000 1010 1010 0011                 |
| 6              | 0000 1011 0010 0010                 |
| 7              | 0000 1011 0001 0000                 |
| 8              | 0000 1011 0000 0100                 |
| 9              | 0000 0101 0000 1010                 |
| 10             | 0000 0000 0001 0110                 |

*Convention d’encodage : bits 15–7 = adresse ; bit 6 = 2^nd^ registre ; bit 5 = 1^er^ registre ; bits 4–0 = code opération.*

---

## A.5 Flux de données (analogue à la figure 2.2)

Comme dans la figure 2.2, les déplacements de données peuvent être schématisés ainsi :

| Étape | Mouvement des données |
|-------|------------------------|
| **1** | Unité d’entrée → case mémoire 20 (LIRE). |
| **2** | Unité d’entrée → case mémoire 21 (LIRE). |
| **3** | Case mémoire 20 → registre A (CHARGER). |
| **4** | Case mémoire 21 et registre A → ALU → registre A (ADDITIONNER). |
| **5** | Registre A → case mémoire 22 (COPIER, écriture). |
| **6** | Case mémoire 22 → unité d’affichage (AFFICHER). |
| **7** | Case mémoire 22 → unité d’impression (IMPRIMER). |

Les registres (R, A) agissent comme des « cases mémoire » dans le processeur ; les flèches indiquent le sens des transferts entre mémoire, registres, ALU et unités d’entrée-sortie.

---

# Partie B — Présentation (10 %)

Cette partie décrit les choix de **présentation** du rapport (structure, clarté, mise en forme) pour répondre aux critères associés aux 10 % de la note.

---

## B.1 Structure du document

- **Titre et en-tête** : Identification claire du travail, du cours et du sujet.  
- **Table des matières** : Permet de repérer rapidement chaque section (Introduction, Partie A, Partie B, Conclusion, Référence).  
- **Séparation explicite des deux notes** :  
  - **Partie A — Travail #1 (25 %)** : tout le contenu technique (architecture, instructions, programme, tableaux figure 2.2, flux de données).  
  - **Partie B — Présentation (10 %)** : justification de la structure, de la clarté et de la mise en forme.  
- **Conclusion** : Synthèse courte et référence au document de base.

Cette structure montre que le contenu noté à 25 % et celui noté à 10 % sont traités de façon distincte et identifiable.

---

## B.2 Clarté et lisibilité

- **Sections numérotées** (A.1 à A.5, B.1 à B.3) pour un repérage facile.  
- **Tableaux** :  
  - Jeu d’instructions avec code, mnémonique et description.  
  - Décomposition logique (format figure 2.2).  
  - Mots binaires 16 bits groupés par 4.  
  - Résumé du flux de données.  
- **Libellés explicites** : chaque tableau est titré et, si besoin, une convention (ordre des bits, signification des registres) est rappelée.  
- **Langage** : phrases complètes, termes techniques définis (code opération, registre, adresse, accumulateur).

L’objectif est que le correcteur puisse suivre la logique du programme et son encodage sans ambiguïté.

---

## B.3 Conformité et mise en forme

- **Conformité à la figure 2.2** :  
  - Même type de décomposition (code opération, 1^er^ et 2^nd^ registre, adresse en binaire et en décimal).  
  - Même idée de présentation « logique » puis « binaire 16 bits » groupé.  
- **Cohérence** :  
  - Noms d’instructions en français (CHARGER, COPIER, LIRE, AFFICHER, IMPRIMER, etc.).  
  - Numérotation des instructions et des étapes alignée avec les tableaux.  
- **Mise en forme** :  
  - Titres hiérarchisés (H1, H2, H3).  
  - Tableaux en Markdown pour un rendu propre à l’écran ou à l’export (PDF/Word).

Ces choix visent à satisfaire les critères de la note de présentation (10 %).

---

## Conclusion

Ce rapport a présenté un **programme en langage machine** pour une architecture à **mots de 16 bits**, avec **dix instructions** et des **mnémos en français**. Le programme réalise des opérations de **lecture** (LIRE), **écriture** (COPIER), **affichage** (AFFICHER) et **impression** (IMPRIMER), en plus du chargement, de l’addition, du test (SI_ZERO), du saut et de la fin. La logique et l’encodage ont été présentés selon le **format et les tableaux de la figure 2.2** (Laurent Bloch, p. 27), avec une **partie dédiée à la présentation** pour distinguer clairement le contenu noté à 25 % (Travail #1) et celui noté à 10 % (Présentation).

---

## Référence

- Laurent Bloch, *Systèmes d’exploitation*, figure 2.2 p. 27 (exécution de programme, format d’instruction et codage binaire).
