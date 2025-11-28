# Cart Transform Function - Free Linked Product

## Description
This Shopify Function automatically adds a free product to the cart when a related product is added.

## How it works
- When Product #1 is added to cart
- The function checks the `custom.linked_free_product` metafield
- If set, it automatically adds Product #2 to the cart at 100% discount (free)

## Requirements
- Rust and cargo-wasi installed to compile the function
- Product metafield configured: `custom.linked_free_product` (type: Product reference)

## Setup
1. Install Rust: `curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh`
2. Install wasm target: `rustup target add wasm32-wasi`
3. Install cargo-wasi: `cargo install cargo-wasi`
4. Build: `cargo wasi build --release`

## Metafield Configuration
- Namespace: `custom`
- Key: `linked_free_product`
- Type: Product reference
- Set on Product #1 to point to Product #2

