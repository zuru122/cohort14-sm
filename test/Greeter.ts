import { loadFixture } from "@nomicfoundation/hardhat-toolbox/network-helpers";
import { expect } from "chai";
import hre from "hardhat";

describe("Greeter", function () {
  // Fixture to deploy the Greeter contract
  async function deployGreeterFixture() {
    const Greeter = await hre.ethers.getContractFactory("Greeter");
    const greeter = await Greeter.deploy();

    return { greeter };
  }

  describe("greet/getGreet", function () {
    it("Returns an empty string by default", async function () {
      const { greeter } = await loadFixture(deployGreeterFixture);

      expect(await greeter.getGreet()).to.equal("");
    });

    it("Stores and retrieves the updated greeting", async function () {
      const { greeter } = await loadFixture(deployGreeterFixture);

      const message = "Hello, Hardhat!";
      await greeter.greet(message);

      expect(await greeter.getGreet()).to.equal(message);
    });

    it("Can store a second message", async function () {
      const { greeter } = await loadFixture(deployGreeterFixture);

      const firstMessage = "First Greeting";
      const secondMessage = "Second Greeting";

      await greeter.greet(firstMessage);
      expect(await greeter.getGreet()).to.equal(firstMessage);

      await greeter.greet(secondMessage);
      expect(await greeter.getGreet()).to.equal(secondMessage);
    });
  });
});
