import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.connect();

describe("ProtoCoin", function () {
  let protoCoin: any;
  let owner: any;
  let otherAccount: any;

  beforeEach(async () => {
    [owner, otherAccount] = await ethers.getSigners();
    const ProtoCoin = await ethers.getContractFactory("ProtoCoin");
    protoCoin = await ProtoCoin.deploy();
  })

  it("Should have correct name", async () => {
    expect(await protoCoin.name()).to.equal("ProtoCoin");
  });

  it("Should have correct symbol", async () => {
    expect(await protoCoin.symbol()).to.equal("PRC");
  });

  it("Should have correct decimals", async () => {
    expect(await protoCoin.decimals()).to.equal(18);
  });

  it("Should have correct total supply", async () => {
    expect(await protoCoin.totalSupply()).to.equal(1000n * 10n ** 18n);
  });

  it("Should get balance", async () => {
    expect(await protoCoin.balanceOf(owner.address)).to.equal(1000n * 10n ** 18n);
  });

  it("Should transfer", async () => {
    const balanceOwnerBefore = await protoCoin.balanceOf(owner.address);
    const balanceOtherBefore = await protoCoin.balanceOf(otherAccount.address);
    
    await protoCoin.transfer(otherAccount.address, 1n);

    const balanceOwnerAfter = await protoCoin.balanceOf(owner.address);
    const balanceOtherAfter = await protoCoin.balanceOf(otherAccount.address);

    expect(balanceOwnerBefore).to.equal(1000n * 10n ** 18n);
    expect(balanceOwnerAfter).to.equal((1000n * 10n ** 18n) - 1n);
    expect(balanceOtherBefore).to.equal(0);
    expect(balanceOtherAfter).to.equal(1n);
  });

   it("Should not transfer", async () => {
    await expect(protoCoin.transfer(otherAccount.address, (1000n * 10n ** 18n) + 1n)).to.be.revertedWith("Insufficient balance");
  });

  it("Should approve", async () => {
    await protoCoin.approve(otherAccount.address, 1n); 

    const value = await protoCoin.allowance(owner.address, otherAccount.address);
    expect(value).to.equal(1n);
  });

  it("Should transfer from", async () => {
    const balanceOwnerBefore = await protoCoin.balanceOf(owner.address);
    const balanceOtherBefore = await protoCoin.balanceOf(otherAccount.address);
    
    await protoCoin.approve(otherAccount.address, 10n);
    const instance = protoCoin.connect(otherAccount);
    await instance.transferFrom(owner.address, otherAccount.address, 5n);

    const balanceOwnerAfter = await protoCoin.balanceOf(owner.address);
    const balanceOtherAfter = await protoCoin.balanceOf(otherAccount.address);
    const allowance = await protoCoin.allowance(owner.address, otherAccount.address);

    expect(balanceOwnerBefore).to.equal(1000n * 10n ** 18n);
    expect(balanceOwnerAfter).to.equal((1000n * 10n ** 18n) - 5n);
    expect(balanceOtherBefore).to.equal(0);
    expect(balanceOtherAfter).to.equal(5n);
    expect(allowance).to.equal(5n);
  });

  it("Should not transfer from (balance)", async () => {

    const instance = protoCoin.connect(otherAccount);
    await expect(instance.transferFrom(otherAccount.address, otherAccount.address, 1n)).to.be.revertedWith("Insufficient balance");
  });

  it("Should not transfer from (allowance)", async () => {

    const instance = protoCoin.connect(otherAccount);
    await expect(instance.transferFrom(owner.address, otherAccount.address, 1n)).to.be.revertedWith("Insufficient allowance");
  });
});
