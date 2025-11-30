# Bien configurer un projet playwright

## Utilisation des tags
Les tags sont insérés juste après le nom de test, en ouvrant une accollade :

1. Un seul tag

```
{
    tag: @Critique
}
```

2. Une liste de tags

```
{
    tag: ['@Critique', '@TC-AUTH-001']
}
```

3. Commandes pour exécuter un fichier avec des tags : --grep

```
npx playwright test auth.spec.ts --grep "@Haute" --headed
```

## Annotation des tests
Les annotations sont insérées juste après le nom de test, dans la même accollade que les tags:

```
{
    tag: ['@Critique', '@TC-AUTH-001'],
    annotation: {
        type: 'Fonctionnel - Happy Path',
        description: "Vérifier qu'un utilisateur valide peut se connecter avec succès"
    }
}
```