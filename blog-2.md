
---

# `blog-2.md`

# How Generics Create Reusable and Typed Code in TypeScript

## Introduction

Generics help developers write reusable code while keeping strict type safety.

Instead of writing separate functions for different types, one generic function can handle all types safely.

---

## Without Generics

```ts
function getString(value: string): string {
  return value;
}

function getNumber(value: number): number {
  return value;
}

This creates duplicate code.

# `Using Generics`

function identity<T>(value: T): T {
  return value;
}

# `Usage:`

const name = identity<string>("John");
const age = identity<number>(25);

TypeScript keeps the correct types automatically.

Generic Arrays
function getFirst<T>(items: T[]): T {
  return items[0];
}

This works with any array type.

Benefits of Generics
Reusable code
Better type safety
Less duplication
Easier maintenance

## `Conclusion`

Generics make TypeScript powerful by combining flexibility with strong typing. They help developers build clean, reusable, and scalable applications.