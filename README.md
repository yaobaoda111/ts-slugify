# String slugify

I needed a quick way to generate URL slugs for a side project last weekend. Pulling in a heavy npm package just to format a few strings felt wrong. I spent about two hours writing this utility instead. It cost me zero dollars and relies entirely on the standard TypeScript library. You just drop the file in and keep building.

```
slugify.ts
```

I put the tests right next to the implementation. Take a look at them to see how it handles messy input.