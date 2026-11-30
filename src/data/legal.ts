import {games} from './games';
export interface LegalEvidence {
  status:'pending'|'approved';
  controller:string|null;
  packageId:string|null;
  effectiveDate:string|null;
  audience:string|null;
  platforms:readonly string[];
  sdkInventory:readonly {name:string;version:string;purpose:string;dataCategories:string[];privacyUrl:string}[]|null;
  dataCategories:string[]|null;
  processingPurposes:string[]|null;
  recipients:string[]|null;
  permissions:string[]|null;
  tracking:string|null;
  consent:string|null;
  retention:string|null;
  deletion:string|null;
  accounts:string|null;
  children:string|null;
  transfers:string|null;
  security:string|null;
  rights:string|null;
  purchases:string|null;
  termsReview:string|null;
  approvedPolicyText:string|null;
  approvedTermsText:string|null;
}
export const legalRegistry:Record<string,LegalEvidence>=Object.fromEntries(games.map(game=>[game.slug,{
  status:'pending',controller:null,packageId:null,effectiveDate:null,audience:null,platforms:[game.platform],sdkInventory:null,dataCategories:null,processingPurposes:null,recipients:null,permissions:null,tracking:null,consent:null,retention:null,deletion:null,accounts:null,children:null,transfers:null,security:null,rights:null,purchases:null,termsReview:null,approvedPolicyText:null,approvedTermsText:null
}]));
export function isLegalApproved(record:LegalEvidence):boolean {
  return record.status==='approved' && Object.entries(record).every(([key,value])=>key==='status'||(value!==null&&value!==undefined&&(typeof value!=='string'||value.trim().length>0)));
}
