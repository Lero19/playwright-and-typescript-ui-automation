export interface LocatorProposalRequest { elementName:string; expectedRole?:string; expectedName?:string; domSnapshot:string; failedStrategies:string[]; }
export interface LocatorProposal { kind:'role'|'label'|'placeholder'|'text'|'css'|'id'; value:string; rationale:string; }
export interface AIProvider { proposeLocator(request:LocatorProposalRequest):Promise<LocatorProposal|null>; }
