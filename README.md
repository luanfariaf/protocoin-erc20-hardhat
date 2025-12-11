# ProtoCoin (PRC) - ERC-20 Token

An ERC-20 token implemented from scratch in Solidity, developed with Hardhat 3.

## 📋 Description

ProtoCoin is an ERC-20 token created for educational purposes, implementing all standard ERC-20 functions manually, without using external libraries like OpenZeppelin.

### Token Characteristics

| Property | Value |
|----------|-------|
| Name | ProtoCoin |
| Symbol | PRC |
| Decimals | 18 |
| Total Supply | 1,000 PRC |

## 🔗 Deployed Contract

| Network | Address | Link |
|---------|---------|------|
| Polygon Amoy (Testnet) | `0x0b2B7EC32C5756eCF7B8CAE0B6A0E040ff6fdE62` | [View on Polygonscan](https://amoy.polygonscan.com/address/0x0b2B7EC32C5756eCF7B8CAE0B6A0E040ff6fdE62) |

## 🛠️ Technologies

- **Solidity** ^0.8.28
- **Hardhat** 3.x
- **TypeScript**
- **Ethers.js** 6.x
- **Chai** (testing)
- **Hardhat Ignition** (deployment)

## 📦 Installation

```bash
# Clone the repository
git clone git@github.com:luanfariaf/protocoin-erc20-hardhat.git

# Enter the project folder
cd protocoin-erc20-hardhat

# Install dependencies
npm install
```

## ⚙️ Configuration

Create a `.env` file in the project root:

```env
SECRET=0xYOUR_PRIVATE_KEY
AMOY_RPC_URL=https://polygon-amoy.g.alchemy.com/v2/YOUR_API_KEY
POLYGONSCAN_API_KEY=YOUR_POLYGONSCAN_API_KEY
```

> ⚠️ **Important:** Never share your private key. Add `.env` to `.gitignore`.

## 🚀 Available Scripts

```bash
# Compile contracts
npm run compile

# Run tests
npm run test

# Start local node
npm run start

# Deploy to local network
npm run deploy:dev

# Deploy to Polygon Amoy (testnet) with verification
npm run deploy:prod
```

## 🧪 Tests

The project includes comprehensive tests for all token functionalities:

```bash
npm run test
```

### Implemented tests:
- ✅ Correct token name
- ✅ Correct symbol
- ✅ Correct decimals
- ✅ Correct total supply
- ✅ Balance query
- ✅ Token transfer
- ✅ Transfer failure without balance
- ✅ Allowance approval
- ✅ TransferFrom with allowance
- ✅ TransferFrom failure without balance
- ✅ TransferFrom failure without allowance

## 📄 Contract Functions

### Read (View)
- `name()` - Returns the token name
- `symbol()` - Returns the token symbol
- `decimals()` - Returns the number of decimals
- `totalSupply()` - Returns the total supply
- `balanceOf(address)` - Returns the balance of an account
- `allowance(address, address)` - Returns the approved allowance

### Write
- `transfer(address, uint256)` - Transfers tokens
- `approve(address, uint256)` - Approves allowance for another address
- `transferFrom(address, address, uint256)` - Transfers tokens using allowance

### Events
- `Transfer(address indexed from, address indexed to, uint256 value)`
- `Approval(address indexed owner, address indexed spender, uint256 value)`

## 📁 Project Structure

```
protocoin-erc20-hardhat/
├── contracts/
│   └── ProtoCoin.sol       # Main contract
├── test/
│   └── Protocoin.test.ts   # Contract tests
├── ignition/
│   └── modules/
│       └── ProtoCoin.ts    # Deploy module
├── hardhat.config.ts       # Hardhat configuration
├── package.json
└── README.md
```

## 📝 License

This project is under the MIT license.

---

Developed with ❤️ for educational purposes.
