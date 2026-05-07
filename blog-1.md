# Why `any` Is Dangerous and `unknown` Is Safer in TypeScript

## Introduction

In TypeScript, `any` disables type checking completely. That’s why it is called a **type safety hole**. On the other hand, `unknown` is safer because it forces developers to check the type before using it.

---

## Problems with `any`

let value: any = "Hello";

value.toUpperCase();
value.notExistingMethod();

TypeScript allows everything, even invalid code.

This can cause runtime errors.

Why unknown Is Better
let value: unknown = "Hello";

value.toUpperCase();

TypeScript shows an error because the type is unknown.

You must verify the type first.

## `Type Narrowing`

Type narrowing means checking a type before using it.

function print(value: unknown): string {
  if (typeof value === "string") {
    return value.toUpperCase();
  }

  return "Invalid";
}

Inside the if block, TypeScript knows value is a string.

## `Conclusion`
any removes type safety
unknown keeps code safe
Type narrowing helps TypeScript understand data types correctly

For safer applications, prefer unknown instead of any.