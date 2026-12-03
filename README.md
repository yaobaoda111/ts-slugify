# String slugify

Turn any string into a clean URL slug — dependency-free.

TypeScript Slugify uses only the typescript standard library; there is no service or dependency to install.

```
slugify.ts
```
Run the TypeScript Slugify test next to the implementation for concrete examples.

## FAQ

**Do I need anything besides `INFRAI_API_KEY`?**  
No — `npx tsx` and the key. `slugify.test.ts` wraps the call in an ordinary HTTPS request, so there is no SDK to install or keep in sync. For a slugify example that is the entire dependency story.

**Is this meant to be a library?**  
No — it is a worked example. Lift the parts you need rather than depending on it.
