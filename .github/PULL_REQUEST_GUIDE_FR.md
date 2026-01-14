# Guide des Pull Requests (PR)

## Qu'est-ce qu'une Pull Request ?

Une Pull Request (PR) est une demande pour fusionner vos modifications de code dans la branche principale du projet. C'est un élément essentiel de la collaboration en équipe qui permet :

- **La revue de code** : D'autres développeurs peuvent examiner vos changements
- **La discussion** : L'équipe peut discuter des approches et suggestions
- **La qualité** : Assurer que le code respecte les standards avant l'intégration
- **L'historique** : Documenter pourquoi et comment les changements ont été faits

## Pourquoi les Pull Requests sont importantes ?

### Avantages

1. **Qualité du code** 
   - Détection des bugs avant la production
   - Respect des conventions de codage
   - Partage des connaissances dans l'équipe

2. **Collaboration**
   - Facilite le travail d'équipe
   - Encourage la communication
   - Permet l'apprentissage mutuel

3. **Documentation**
   - Historique clair des changements
   - Contexte pour les décisions prises
   - Référence pour le futur

4. **Sécurité**
   - Validation par les pairs
   - Réduction des risques d'erreurs
   - Protection de la branche principale

## Bonnes Pratiques pour les Pull Requests

### 1. Taille et Portée

✅ **À FAIRE:**
- Garder les PRs petites et focalisées
- Une PR = une fonctionnalité ou un correctif
- Viser 200-400 lignes de code maximum

❌ **À ÉVITER:**
- PRs massives avec plusieurs fonctionnalités
- Mélanger différents types de changements
- Modifications non liées au sujet principal

### 2. Description

✅ **À FAIRE:**
- Écrire une description claire et détaillée
- Expliquer le "pourquoi" et le "comment"
- Inclure des captures d'écran pour les changements UI
- Lister les étapes de test

❌ **À ÉVITER:**
- Descriptions vagues comme "fix bug"
- Laisser la description vide
- Oublier de mentionner les issues liées

### 3. Commits

✅ **À FAIRE:**
- Messages de commit clairs et descriptifs
- Commits logiques et organisés
- Utiliser le présent ("Add" pas "Added")

❌ **À ÉVITER:**
- Messages comme "wip" ou "fix"
- Trop de commits pour de petits changements
- Commits avec du code non testé

### 4. Revue de Code

✅ **À FAIRE:**
- Relire votre propre code avant de soumettre
- Répondre aux commentaires de manière constructive
- Demander des clarifications si nécessaire
- Remercier les reviewers pour leur temps

❌ **À ÉVITER:**
- Prendre les critiques personnellement
- Ignorer les commentaires
- Argumenter sans raison valable

### 5. Tests

✅ **À FAIRE:**
- Tester tous les changements localement
- Ajouter des tests pour les nouvelles fonctionnalités
- Vérifier que les tests existants passent
- Documenter comment tester manuellement

❌ **À ÉVITER:**
- Soumettre du code non testé
- Casser les tests existants
- Négliger les cas limites

## Processus de Pull Request

### 1. Préparation

```bash
# Créer une branche depuis main
git checkout main
git pull origin main
git checkout -b feature/ma-fonctionnalite
```

### 2. Développement

```bash
# Faire vos modifications
# Tester votre code
# Commit avec des messages clairs
git add .
git commit -m "Add user profile feature"
```

### 3. Soumission

```bash
# Pousser la branche
git push origin feature/ma-fonctionnalite

# Ouvrir la PR sur GitHub
# Remplir le template
# Demander des reviews
```

### 4. Revue et Itération

- Attendre les reviews des collègues
- Répondre aux commentaires
- Faire les modifications demandées
- Mettre à jour la PR si nécessaire

### 5. Fusion

```bash
# Une fois approuvée et les checks passés
# Le PR peut être fusionnée par un mainteneur
# Supprimer la branche après fusion
git branch -d feature/ma-fonctionnalite
```

## Checklist pour une PR Parfaite

Avant de soumettre votre PR, vérifiez :

- [ ] Le code compile et fonctionne localement
- [ ] Tous les tests passent
- [ ] Le code suit les conventions du projet
- [ ] La documentation est à jour
- [ ] Les commentaires expliquent les parties complexes
- [ ] Les fichiers temporaires sont exclus
- [ ] Le template de PR est complété
- [ ] Les reviewers sont assignés
- [ ] Les issues liées sont mentionnées

## Conseils pour les Reviewers

### Que vérifier ?

1. **Fonctionnalité** : Le code fait-il ce qu'il est censé faire ?
2. **Qualité** : Le code est-il propre et maintenable ?
3. **Performance** : Y a-t-il des problèmes de performance potentiels ?
4. **Sécurité** : Y a-t-il des vulnérabilités ?
5. **Tests** : Les tests sont-ils adéquats ?
6. **Documentation** : Les changements sont-ils documentés ?

### Comment donner un bon feedback ?

✅ **Bon feedback :**
- Être constructif et respectueux
- Expliquer le "pourquoi" de vos suggestions
- Proposer des alternatives
- Reconnaître les bonnes pratiques

❌ **Mauvais feedback :**
- Critiques vagues ou non constructives
- Commentaires personnels
- Imposer ses préférences sans justification

## Exemples de Bons Titres de PR

✅ **Bons exemples :**
- `Add user authentication with JWT`
- `Fix memory leak in game loop`
- `Refactor database queries for better performance`
- `Update README with installation instructions`

❌ **Mauvais exemples :**
- `Update`
- `Fix stuff`
- `Changes`
- `WIP`

## Ressources Additionnelles

- [CONTRIBUTING.md](../CONTRIBUTING.md) - Guide complet de contribution
- [Documentation GitHub sur les PRs](https://docs.github.com/en/pull-requests)
- Standards de code du projet

## Conclusion

Les Pull Requests sont un outil puissant pour maintenir la qualité du code et favoriser la collaboration. En suivant ces bonnes pratiques, vous contribuez à un projet plus robuste et maintenable.

**Rappelez-vous** : Une bonne PR est une PR qui est facile à comprendre, facile à reviewer, et qui améliore la qualité globale du projet.

---

*Pour toute question sur le processus de PR, n'hésitez pas à demander aux membres de l'équipe ou à consulter notre documentation.*
