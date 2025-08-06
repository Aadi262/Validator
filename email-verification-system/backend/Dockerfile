FROM rust:latest AS builder

WORKDIR /usr/src/email-verification-system/backend

COPY Cargo.toml Cargo.lock ./
RUN mkdir src && echo "fn main() { println!(\"dummy\"); }" > src/main.rs
RUN cargo build --release
RUN rm -r src

COPY ./src ./src
RUN cargo build --release

FROM debian:bookworm-slim

WORKDIR /usr/src/email-verification-system/backend

COPY --from=builder /usr/src/email-verification-system/backend/target/release/email-verification-system .

CMD ["./email-verification-system"]