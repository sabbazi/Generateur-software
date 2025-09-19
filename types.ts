
export interface PlanSectionContent {
  title: string;
  details: string[] | Record<string, string[]>;
}

export interface SoftwarePlan {
  developmentEnvironmentSetup: PlanSectionContent;
  projectStructure: PlanSectionContent;
  codeWritingStandards: PlanSectionContent;
  testing: PlanSectionContent;
  documentation: PlanSectionContent;
  versionControl: PlanSectionContent;
  deployment: PlanSectionContent;
  maintenanceAndMonitoring: PlanSectionContent;
}
