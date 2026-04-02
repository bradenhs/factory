#!/usr/bin/env bun

const args = process.argv.slice(2);

if (args.includes("--help") || args.includes("-h")) {
  console.log(`factory

Usage:
  factory [name]

Examples:
  factory
  factory braden
`);
  process.exit(0);
}

const target = args[0] ?? "world";

console.log(`hello, ${target}`);
