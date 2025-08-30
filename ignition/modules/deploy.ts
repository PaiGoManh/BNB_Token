import { DeployFunction } from "hardhat-deploy/types";
import { HardhatRuntimeEnvironment } from "hardhat/types";

const deployToken: DeployFunction = async function (hre: HardhatRuntimeEnvironment) {
  const { deployments, ethers } = hre;
  const { deploy } = deployments;

  const [deployer] = await ethers.getSigners();

  console.log("Deploying contract with account:", deployer.address);

  await deploy("MyPolygonToken", {
    from: deployer.address,
    args: [1_000_000], 
    log: true,
  });
};

export default deployToken;
deployToken.tags = ["MyPolygonToken"];
