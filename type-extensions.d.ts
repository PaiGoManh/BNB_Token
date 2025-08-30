import "hardhat/types/runtime";
import { DeploymentsExtension } from "hardhat-deploy/dist/types";

declare module "hardhat/types/runtime" {
  interface HardhatRuntimeEnvironment {
    deployments: DeploymentsExtension;
    getNamedAccounts(): Promise<Record<string, string>>;
  }
}
