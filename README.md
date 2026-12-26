# AstroLaunch

AstroLaunch is a Next.js token launchpad for creating and viewing Solana Token-2022 tokens. It supports wallet connection, metadata uploads through Pinata, Solana devnet/mainnet switching, and an in-app inventory of tokens associated with the connected wallet.

> [!WARNING]
> Token creation uses real wallet transactions and charges Solana network fees. Test on devnet before selecting mainnet.

## Features

- Connect a Solana wallet from the browser
- Switch between Solana devnet and mainnet-beta
- Create Token-2022 SPL mints with:
  - Name
  - Symbol
  - Description
  - Token supply
  - Decimals
  - Optional token image
- Upload token images and JSON metadata to Pinata
- Store the metadata URI in the on-chain mint metadata extension
- View token balances, metadata, supply, and mint addresses associated with the connected wallet
- Copy mint addresses and open them in Solana Explorer

## How It Works

1. The user connects a supported Solana wallet.
2. AstroLaunch uploads an optional image to Pinata.
3. AstroLaunch creates a metadata JSON file and stores it on Pinata.
4. The app builds a Token-2022 transaction containing:
   - A mint account
   - A metadata pointer
   - Mint initialization
   - On-chain metadata
   - A token account
   - An initial mint transfer
5. The wallet signs and submits the transaction.
6. The token grid reads Token-2022 accounts owned by the connected wallet and loads each mint's metadata.

## Tech Stack

- [Next.js 15](https://nextjs.org/) and React 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) and Radix UI
- [Solana Web3.js](https://solana.com/docs)
- [Solana SPL Token 2022](https://www.solana-program.com/docs/token-2022)
- [Solana Wallet Adapter](https://github.com/anza-xyz/wallet-adapter)
- [Pinata](https://docs.pinata.cloud/)
- [Zod](https://zod.dev/) and React Hook Form

## Prerequisites

- Node.js 20 or newer
- npm
- A Solana wallet browser extension or compatible wallet
- An Alchemy Solana API key
- A Pinata account and API credentials
- Devnet SOL for testing

## Environment Variables

Create `.env.local` in the project root:

```dotenv
NEXT_PUBLIC_ALCHEMY_API_KEY=your_alchemy_api_key
PINATA_JWT=your_pinata_jwt
NEXT_PUBLIC_GATEWAY_URL=your_pinata_gateway_url
```

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_ALCHEMY_API_KEY` | Yes | Builds the RPC endpoints used for Solana devnet and mainnet-beta |
| `PINATA_JWT` | Yes | Authenticates server-side uploads to Pinata |
| `NEXT_PUBLIC_GATEWAY_URL` | Yes | Resolves uploaded files and metadata through your Pinata gateway |

Keep `PINATA_JWT` private. It is only referenced by the server-side Pinata configuration and must not be exposed with a `NEXT_PUBLIC_` prefix.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The app defaults to Solana devnet. To test mint creation, ensure the connected wallet has enough devnet SOL for rent and transaction fees.

### Pinata Setup

1. Create a Pinata account.
2. Create a JWT with file and JSON upload access.
3. Copy the dedicated gateway URL for your Pinata account.
4. Add the JWT and gateway URL to `.env.local`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |

## Token Creation Limits

The current form validation applies these limits:

| Field | Limit |
| --- | --- |
| Token name | 1-32 characters |
| Symbol | 1-10 characters |
| Description | Up to 1,000 characters |
| Initial supply | 0-10,000,000 units |
| Decimals | 0-9 |

Actual token display supply and wallet rent costs also depend on Solana network state and the selected number of decimal places.

## Project Structure

```text
app/
  api/getUri/route.ts  # Pinata image and metadata upload API
  layout.tsx           # Root layout and theme provider
  page.tsx             # Network and wallet providers
components/
  tokenDialog.tsx      # Token creation form and transaction flow
  tokenGrid.tsx        # Owned Token-2022 token listing
  ui/                  # shadcn/Radix UI components
lib/
  types.ts             # Shared application types
  zod.ts               # Token form schema
utils/
  config.ts            # Pinata server configuration
```

## Production Build

```bash
npm run build
npm run start
```

Configure the environment variables in your hosting provider before starting the application. The API route for metadata uploads needs server-side access to `PINATA_JWT`.

## Security and Deployment Notes

- Never commit `.env.local` or Pinata credentials.
- Review wallet transaction details before approving a mint.
- Test on devnet first; mainnet transactions are irreversible and incur real SOL fees.
- Pinata and RPC provider usage may have storage, network, and API limits.
- This project is a launchpad UI and does not implement token issuance safeguards, transfer restrictions, custody, or security audits.

## Contributing

Contributions are welcome. Before submitting a change:

1. Create a branch for the change.
2. Keep the implementation and README consistent.
3. Run `npm run build`.
4. Test token creation on devnet when wallet or token logic is involved.
