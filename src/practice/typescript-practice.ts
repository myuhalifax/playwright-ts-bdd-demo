// TypeScript practice — core language basics used every day in Playwright test code.
// Run it with: npx ts-node src/practice/typescript-practice.ts
// (All names and numbers below are made-up examples, not real people.)

console.log("=== 1. Variables and types ===");
let age: number = 30;
const city: string = "Toronto";
let isActive: boolean = true;
let score: number = 40.0;
console.log(`age = ${age}, city = ${city}, active = ${isActive}, score = ${score}`);

console.log("\n=== 2. Strings and JSON (building API request bodies) ===");
const firstName = "Alex";
const greeting = `Hello, ${firstName}!`; // template literal
console.log(greeting);
const requestBody = JSON.stringify({
  userId: 123,
  name: firstName,
  email: "alex@example.com",
  active: true,
});
console.log("JSON body:", requestBody);
const parsed = JSON.parse(requestBody) as { name: string; userId: number };
console.log(`Parsed back: name = ${parsed.name}, userId = ${parsed.userId}`);

console.log("\n=== 3. Arrays: map, filter, reduce, find ===");
const numbers: number[] = [1, 2, 3, 4, 5];
console.log("Doubled:", numbers.map((n) => n * 2));
console.log("Even only:", numbers.filter((n) => n % 2 === 0));
console.log("Sum:", numbers.reduce((total, n) => total + n, 0));
console.log("First over 3:", numbers.find((n) => n > 3));

console.log("\n=== 4. Objects and interfaces ===");
interface User {
  id: number;
  name: string;
  email?: string; // optional property
}
const user: User = { id: 1, name: "Alex", email: "alex@example.com" };
console.log(user);

console.log("\n=== 5. Functions: arrow functions, default and optional parameters ===");
function greet(name: string, prefix: string = "Hi"): string {
  return `${prefix}, ${name}!`;
}
console.log(greet("Sara"));
console.log(greet("Alex", "Hello"));
const add = (a: number, b: number): number => a + b;
console.log(`add(3, 4) = ${add(3, 4)}`);

console.log("\n=== 6. Classes and inheritance ===");
class Employee {
  constructor(
    public name: string,
    public years: number,
  ) {}
  describe(): string {
    return `${this.name} has ${this.years} years of experience.`;
  }
}
class Tester extends Employee {
  runTests(): string {
    return `${this.name} runs the test suite.`;
  }
}
class QaManager extends Employee {
  approveRelease(): string {
    return `${this.name} approves the release.`;
  }
}
const tester = new Tester("Alex", 8);
const manager = new QaManager("Sara", 10);
console.log(tester.describe(), "|", tester.runTests());
console.log(manager.describe(), "|", manager.approveRelease());

console.log("\n=== 7. Null and undefined (strict mode) ===");
function getLength(value: string | null): number {
  return value?.length ?? 0; // optional chaining + nullish coalescing
}
console.log(`getLength(null) = ${getLength(null)}, getLength("abc") = ${getLength("abc")}`);

console.log("\n=== 8. Async and await ===");
function fakeApiCall(endpoint: string): Promise<{ status: number; data: string }> {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ status: 200, data: `response from ${endpoint}` }), 100);
  });
}
async function main(): Promise<void> {
  const result = await fakeApiCall("/api/users");
  console.log(`API call: status = ${result.status}, data = ${result.data}`);

  console.log("\n=== 9. Error handling ===");
  try {
    const badJson = "{not valid json}";
    JSON.parse(badJson);
  } catch (error) {
    console.log("Caught error:", (error as Error).message);
  }

  console.log("\n=== 10. Map, Set, destructuring, spread ===");
  const counts = new Map<string, number>();
  for (const word of ["apple", "banana", "apple", "apple", "banana"]) {
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  console.log("Word counts:", [...counts.entries()]);
  const unique = new Set([1, 2, 2, 3, 3, 3]);
  console.log("Unique values:", [...unique]);
  const { name, email } = user; // destructuring
  console.log(`Destructured: ${name} <${email}>`);
  const merged = { ...user, city: "Toronto" }; // spread
  console.log("Merged:", merged);

  console.log("\n=== 11. Generics ===");
  function first<T>(items: T[]): T | undefined {
    return items[0];
  }
  console.log(`first([10, 20]) = ${first([10, 20])}, first(["a", "b"]) = ${first(["a", "b"])}`);

  console.log("\n=== 12. Small practice: FizzBuzz ===");
  for (let i = 1; i <= 15; i++) {
    if (i % 15 === 0) console.log("FizzBuzz");
    else if (i % 3 === 0) console.log("Fizz");
    else if (i % 5 === 0) console.log("Buzz");
    else console.log(i);
  }
}
void main();
