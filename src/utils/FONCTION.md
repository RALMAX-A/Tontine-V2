# Documentation des fonctions utilitaires - `fonction.js`

Ce fichier contient toutes les fonctions utilitaires centralisées pour l'application Tontine. Chaque fonction est pure, testable et réutilisable dans tout le projet.

## Fonctions disponibles

### `getStatusClass(status)`
Retourne la classe CSS Tailwind appropriée pour un statut de membre donné.

**Paramètres :**
- `status` (string) : Le statut du membre (`"actif"`, `"inactif"`, `"suspendu"`)

**Retour :** 
- (string) : La classe CSS Tailwind correspondante ou `"bg-gray-100 text-gray-700"` par défaut

**Exemple :**
```javascript
getStatusClass("actif") // retourne "bg-emerald-200 text-emerald-700"
getStatusClass("inconnu") // retourne "bg-gray-100 text-gray-700"
```

---

### `formatNumberWithSpaces(num)`
Formate un nombre en ajoutant des espaces comme séparateurs de milliers.

**Paramètres :**
- `num` (number) : Le nombre à formater

**Retour :** 
- (string) : Le nombre formaté avec des espaces (ex: 50000 → "50 000")

**Exemple :**
```javascript
formatNumberWithSpaces(1000) // retourne "1 000"
formatNumberWithSpaces(1234567) // retourne "1 234 567"
```

---

### `formatCurrency(amount, currency = "F CFA")`
Formate un montant monétaire avec des espaces comme séparateurs de milliers et ajoute le symbole de la monnaie.

**Paramètres :**
- `amount` (number) : Le montant à formater
- `currency` (string, optionnel) : Le code de la monnaie (par défaut : "F CFA")

**Retour :** 
- (string) : Le montant formaté (ex: 50000 → "50 000 F CFA")

**Exemple :**
```javascript
formatCurrency(25000) // retourne "25 000 F CFA"
formatCurrency(100000, "USD") // retourne "100 000 USD"
```

---

### `isRequired(value)`
Vérifie si une valeur est présente (non nulle, non undefined et non vide).

**Paramètres :**
- `value` (any) : La valeur à vérifier

**Retour :** 
- (boolean) : `true` si la valeur est requise et présente, `false` sinon

**Exemple :**
```javascript
isRequired("hello") // retourne true
isRequired("") // retourne false
isRequired(null) // retourne false
isRequired(0) // retourne true (0 est une valeur valide)
```

---

### `passwordsMatch(password, confirmPassword)`
Vérifie si deux mots de passe correspondent exactement.

**Paramètres :**
- `password` (string) : Le premier mot de passe
- `confirmPassword` (string) : Le deuxième mot de passe à confirmer

**Retour :** 
- (boolean) : `true` si les mots de passe sont identiques, `false` sinon

**Exemple :**
```javascript
passwordsMatch("secret123", "secret123") // retourne true
passwordsMatch("secret123", "different") // retourne false
```

---

### `isMinLength(value, minLength)`
Vérifie si une chaîne de caractères atteint une longueur minimale.

**Paramètres :**
- `value` (string) : La chaîne à vérifier
- `minLength` (number) : La longueur minimale requise

**Retour :** 
- (boolean) : `true` si la longueur de la chaîne est >= minLength, `false` sinon

**Exemple :**
```javascript
isMinLength("bonjour", 5) // retourne true
isMinLength("salut", 10) // retourne false
isMinLength("", 1) // retourne false
```

---

### `isValidEmail(email)`
Valide le format d'une adresse e-mail avec une expression régulière simple.

**Paramètres :**
- `email` (string) : L'adresse e-mail à valider

**Retour :** 
- (boolean) : `true` si le format de l'e-mail est valide, `false` sinon

**Exemple :**
```javascript
isValidEmail("utilisateur@exemple.com") // retourne true
isValidEmail("invalid-email") // retourne false
isValidEmail("@exemple.com") // retourne false
```

---

### `navItems`
Tableau de configuration contenant les éléments de navigation de l'application.

**Structure :**
```javascript
[
  { label: "Dashboard", path: "/dashboard", iconName: "ClipboardList" },
  { label: "Groupes", path: "/groupes", iconName: "ClipboardList" },
  { label: "Membres", path: "/membres", iconName: "UsersRound" },
  { label: "Paiement", path: "/paiement", iconName: "CreditCard" },
  { label: "Historique", path: "/historique", iconName: "Clock" }
]
```

**Utilisation :** 
Ce tableau est utilisé dans le composant `Layout` pour générer dynamiquement le menu de navigation. Chaque objet contient :
- `label` : Le texte affiché dans le menu
- `path` : La route vers laquelle navigue l'élément
- `iconName` : Le nom de l'icon Lucide à utiliser (mapper vers les composants réels dans Layout)

---

### `validateCredentials(email, password)`
Fonction de validation des identifiants de connexion (version démonstration - en production, ceci devrait appeler une API).

**Paramètres :**
- `email` (string) : L'adresse e-mail de l'utilisateur
- `password` (string) : Le mot de passe de l'utilisateur

**Retour :** 
- (boolean) : `true` si les identifiants sont valides (pour la démo), `false` sinon

**Note importante :** 
Cette fonction contient des identifiants hardcodés pour des raisons de démonstration seulement. Dans une application réelle, cette validation devrait être effectuée auprès d'un serveur d'authentification sécurisé.

**Exemple :**
```javascript
validateCredentials("angearielouattara@gmail.com", "123") // retourne true
validateCredentials("test@test.com", "wrongpass") // retourne false
```

## Bonnes pratiques d'utilisation

1. **Importer seulement ce dont vous avez besoin** :
   ```javascript
   import { getStatusClass, formatCurrency } from './fonction';
   ```

2. **Toutes les fonctions sont pures** : Elles n'ont pas d'effets de bord et dépendent uniquement de leurs paramètres d'entrée.

3. **Facilement testable** : Chaque fonction peut être testée isolément avec des unités de test simples.

4. **Consistance** : Utilisez ces fonctions partout dans l'application pour garantir une cohérence dans le formatage, la validation et le styling.