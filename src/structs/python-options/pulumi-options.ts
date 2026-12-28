
/**
 * PulumiPythonOptions
 */
export interface PulumiPythonOptions {
  /**
   * The pulumi version to use. The version range should be valid semver
   * @default >=3.159 <4.0
   */
  readonly pulumiVersion?: string;
}
