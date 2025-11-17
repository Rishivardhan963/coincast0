// Allow TypeScript to resolve `@/*` imports in the editor/TS server.
// The project already maps `@/*` -> `./src/*` in tsconfig, but some
// editors/TS servers don't pick it up immediately. This file provides
// a lightweight declaration so imports like `@/components/Foo` stop
// producing module-not-found type errors.

declare module "@/*";
