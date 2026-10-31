# String slugify

I built this over a weekend because I was tired of pulling in heavy packages just to format URLs. It took me about four hours and zero dollars to get it working. It turns any raw string into a clean URL slug without dragging in external dependencies.

I kept it strictly to the TypeScript standard library. You do not need to install a service or manage extra packages.

```
slugify.ts
```
I wrote the tests right next to the implementation so you can see concrete examples of how it handles edge cases.

## FAQ

**Do I need anything besides `INFRAI_API_KEY`?**  
No. You just need `npx tsx` and the key. `slugify.test.ts` wraps the call in a standard HTTPS request. You do not have to install an SDK or worry about version mismatches. That is pretty much the whole story for dependencies here.