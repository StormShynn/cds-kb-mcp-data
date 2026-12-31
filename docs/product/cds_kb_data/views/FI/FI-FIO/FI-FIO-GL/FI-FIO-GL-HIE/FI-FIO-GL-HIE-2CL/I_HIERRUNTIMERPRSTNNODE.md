---
name: I_HIERRUNTIMERPRSTNNODE
description: "Hierruntimerprstnnode"
app_component: FI-FIO-GL-HIE-2CL
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: not_released
extensible_key_user: no
extensible_dev_ext: no
atc_state: released
clean_core_level: A
system_type: public_cloud
source_available: true
tags:
  - FI
  - interface-view
  - component:FI-FIO-GL-HIE-2CL
  - lob:Finance
---
# I_HIERRUNTIMERPRSTNNODE

**Hierruntimerprstnnode**

| Property | Value |
|---|---|
| App Component | `FI-FIO-GL-HIE-2CL` |
| Software Component | `SAPSCORE` |
| Release State | Released (Level A) |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Not Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | No — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | No — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `RuntimeHierarchy` | ✓ | |  | `hryid` | `CHAR(40)` | Hierarchy ID |
| `ValidityEndDate` | ✓ | |  | `cast(hryvalto as fis_datbi preserving type )` | `DATS(8)` | Validity End Date |
| `HierarchyNode` | ✓ | |  | `hrynode` | `CHAR(50)` | Hierarchy node |
| `HierarchyNodeClass` | ✓ | |  | `nodecls` | `CHAR(12)` | Node class |
| `ParentNode` | ✓ | |  | `parnode` | `CHAR(50)` | Hierarchy parent node |
| `HierarchyType` |  | |  | `hrytyp` | `CHAR(4)` | Hierarchy Type |
| `ValidityStartDate` |  | |  | `cast(hryvalfrom as fis_datab preserving type )` | `DATS(8)` | Validity Start Date |
| `DebitCreditCode` |  | |  | `balind` | `CHAR(1)` | Balance indicator |
| `NodeType` |  | |  | `nodetype` | `CHAR(1)` | Hierarchy node type |
| `HierarchyNodeVal` |  | |  | `nodevalue` | `CHAR(40)` | Node value |
| `HierarchyNodeSequence` |  | |  | `hryseqnbr` | `NUMC(6)` | Hierarchy Sequence Number |
| `HierarchyNodeLevel` |  | |  | `hrylevel` | `NUMC(6)` | Hierarchy Level |
| `ControllingArea` |  | |  | `kokrs` | `CHAR(4)` | Controlling Area |
| `ChartOfAccounts` |  | |  | `ktopl` | `CHAR(4)` | Chart of Accounts |
| `ConsolidationChartOfAccounts` |  | |  | `itclg` | `CHAR(2)` | Consolidation Chart of Accounts |
| `SubItemCategory` |  | |  | `sityp` | `CHAR(3)` | Subitem Category |
| `ValidationScenarioID` |  | |  | `scen_id` | `CHAR(5)` | Validation Scenario |
| `FinancialManagementArea` |  | |  | `fikrs` | `CHAR(4)` | Financial Management Area |
| `FinMgmtAreaFiscalYear` |  | |  | `fma_fisyear` | `NUMC(4)` | Fiscal Year for Financial Management Area |
| `GLAccount` |  | |  | `saknr` | `CHAR(10)` | G/L Account Number |
| `CostCenter` |  | |  | `kostl` | `CHAR(10)` | Cost Center |
| `ProfitCenter` |  | |  | `prctr` | `CHAR(10)` | Profit Center |
| `StatisticalKeyFigure` |  | |  | `stagr` | `CHAR(6)` | Statistical key figure |
| `ActivityType` |  | |  | `lstar` | `CHAR(6)` | Activity Type |
| `WBSElement` |  | |  | `cast( posid as fis_wbs_no_conv preserving type )` | `CHAR(24)` | WBS Element |
| `FunctionalArea` |  | |  | `fkber` | `CHAR(16)` | Functional Area |
| `CompanyCode` |  | |  | `bukrs` | `CHAR(4)` | Company Code |
| `Segment` |  | |  | `segment` | `CHAR(10)` | Segment for Segmental Reporting |
| `BusinessTransactionType` |  | |  | `cbttype` | `CHAR(4)` | Business Transaction Type |
| `OrderID` |  | |  | `aufnr` | `CHAR(12)` | Order Number |
| `Fund` |  | |  | `fincode` | `CHAR(10)` | Fund |
| `GrantID` |  | |  | `grant_nbr` | `CHAR(20)` | Grant |
| `BudgetPeriod` |  | |  | `budget_pd` | `CHAR(10)` | Budget Period |
| `SponsoredClass` |  | |  | `sponsored_class` | `CHAR(20)` | Sponsored Class |
| `FundCenterText` |  | |  | `fictr` | `CHAR(16)` | Funds Center |
| `SponsoredProgram` |  | |  | `sponsored_prog` | `CHAR(20)` | Sponsored Program |
| `FundedProgram` |  | |  | `measure` | `CHAR(24)` | Funded Program |
| `BusinessPartnerNumber` |  | |  | `partner` | `CHAR(10)` | Business Partner Number |
| `BankAccountInternalID` |  | |  | `acc_id` | `NUMC(10)` | Bank Account Technical ID |
| `LiquidityItem` |  | |  | `lqpos` | `CHAR(16)` | Liquidity Item |
| `AssetBusinessArea` |  | |  | `gsber` | `CHAR(4)` | Business Area |
| `FinancialTransactionType` |  | |  | `trtyp` | `CHAR(3)` | Transaction Type |
| `CustomerNum` |  | |  | `kunnr` | `CHAR(10)` | Customer Number |
| `AssetSupplier` |  | |  | `lifnr` | `CHAR(10)` | Account Number of Supplier |
| `Project` |  | |  | `cast( pspid as fis_project_no_conv preserving type )` | `CHAR(24)` | Project |
| `Material` |  | |  | `matnr` | `CHAR(40)` | Material Number |
| `CustomerGroup` |  | |  | `kdgrp` | `CHAR(2)` | Customer Group |
| `CountryOrRegion` |  | |  | `land1` | `CHAR(3)` | Country/Region Key |
| `FinancialStatementItemTemplate` |  | |  | `item` | `CHAR(10)` | Financial Statement Item |
| `ConsolidationUnit` |  | |  | `cast ( bunit as fincs_consolidationunit preserving type )` | `CHAR(18)` | Consolidation Unit |
| `SubItem` |  | |  | `sitem` | `CHAR(10)` | Subitem |
| `ConsolidationDocumentType` |  | |  | `docty` | `CHAR(2)` | Document Type |
| `Company` |  | |  | `rcomp` | `CHAR(6)` | Company |
| `MaterialGroup` |  | |  | `matkl` | `CHAR(9)` | Material Group |
| `ValidationRuleID` |  | |  | `rule_num` | `CHAR(10)` | Rule Identifier |
| `SalesDistrict` |  | |  | `bzirk` | `CHAR(6)` | Sales District |
| `BillingDocumentType` |  | |  | `fkart` | `CHAR(4)` | Billing Type |
| `Division` |  | |  | `spart` | `CHAR(2)` | Division |
| `SalesOrganization` |  | |  | `vkorg` | `CHAR(4)` | Sales Organization |
| `DistributionChannel` |  | |  | `vtweg` | `CHAR(2)` | Distribution Channel |
| `Plant` |  | |  | `werks` | `CHAR(4)` | Plant |
| `Industry` |  | |  | `brsch` | `CHAR(4)` | Industry Key |
| `CommitmentItem` |  | |  | `fipex` | `CHAR(24)` | Commitment Item |
| `PostingLevel` |  | |  | `plevl` | `CHAR(2)` | Posting Level |
| `FinancialServicesProductGroup` |  | |  | `fs_product_group` | `CHAR(10)` | Product Group (Financial Services) |
| `PricingIsRelevant` |  | |  | `pricingrelevant` | `CHAR(1)` | Relevant for price determination ID |
| `SignIsInverted` |  | |  | `cast( sign as rr_rsign preserving type )` | `CHAR(1)` | Change of Sign (+/-) |
| `GeneralLedgerAgingIncrement` |  | |  | `regrouping` | `CHAR(15)` | Aging Increment |
| `FinancialStatementLeafItem` |  | |  | `fs_leafitem` | `CHAR(50)` | FS Leaf Item |
| `FinancialStatementNodeType` |  | |  | `fs_nodetype` | `CHAR(1)` | Financial Statement Node Type |
| `FinStmntNodeFormattedID` |  | |  | `hrynodeext` | `CHAR(32)` | Hierarchy Node for Extraction |
| `BankAccountGroupingIsSet` |  | |  | `banksplit` | `CHAR(1)` | Bank Account Grouping |
| `HierarchyNodeIsTimeDependent` |  | |  | `node_timedep` | `CHAR(1)` | Indicator: Node is time-dependent |
| `HierarchyNodeType` |  | |  | `node_typelem` | `CHAR(30)` | Node Type Element |
| `CnsldtnEliminationCharcValue` |  | |  | `eliminationmember` | `CHAR(25)` | Consolidation Elimination Member |
| `UniversalHierNodeID` |  | |  | `uhnodeid` | `CHAR(40)` | Node ID |
| `UniversalHierNodeParentID` |  | |  | `par_uhnodeid` | `CHAR(40)` | Node Parent ID |
| `ConsolidationGroup` |  | |  | `congr` | `CHAR(18)` | Consolidation Group |
| `_Hierarchy` | | ✓ | | | | |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Hierarchy` | `I_HierRuntimeRepresentation` | [0..1] |
| `_Text` | `I_HierRuntimeRprstnNodeText` | [0..*] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IHRRPNODE'
@AbapCatalog.compiler.compareFilter: true
@AccessControl.authorizationCheck: #MANDATORY
@EndUserText.label: 'Hierarchy Node'
@VDM.viewType: #BASIC
@VDM.lifecycle.contract.type:#PUBLIC_LOCAL_API
@ObjectModel: {
  usageType: {
    dataClass: #MASTER,
    serviceQuality: #C,
    sizeCategory: #XXL
   }
}
@ClientHandling.algorithm: #SESSION_VARIABLE

@ObjectModel.supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET, #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE]
@Metadata.ignorePropagatedAnnotations: true

define view I_HierRuntimeRprstnNode
  as select from hrrp_node_n
  association [0..1] to I_HierRuntimeRepresentation as _Hierarchy on  $projection.RuntimeHierarchy = _Hierarchy.RuntimeHierarchy
                                                                  and $projection.ValidityEndDate  = _Hierarchy.ValidityEndDate
  association [0..*] to I_HierRuntimeRprstnNodeText as _Text      on  $projection.RuntimeHierarchy   = _Text.RuntimeHierarchy
                                                                  and $projection.ValidityEndDate    = _Text.ValidityEndDate
                                                                  and $projection.HierarchyNode      = _Text.HierarchyNode
                                                                  and $projection.HierarchyNodeClass = _Text.HierarchyNodeClass
                                                                  and $projection.ParentNode         = _Text.ParentNode
{
  key          hryid                                                     as RuntimeHierarchy,
               @Semantics.businessDate.to: true
  key          cast(hryvalto as fis_datbi preserving type )              as ValidityEndDate,
               @ObjectModel.text.association: '_Text'
  key          hrynode                                                   as HierarchyNode,
  key          nodecls                                                   as HierarchyNodeClass,
  key          parnode                                                   as ParentNode,
               hrytyp                                                    as HierarchyType,
               @Semantics.businessDate.from: true
               cast(hryvalfrom as fis_datab preserving type )            as ValidityStartDate,
               balind                                                    as DebitCreditCode,
               nodetype                                                  as NodeType,
               nodevalue                                                 as HierarchyNodeVal,
               hryseqnbr                                                 as HierarchyNodeSequence,
               hrylevel                                                  as HierarchyNodeLevel,

               //HRRP_SI_CLFD
               kokrs                                                     as ControllingArea, //FIS_KOKRS
               ktopl                                                     as ChartOfAccounts, //FIS_KTOPL
               itclg                                                     as ConsolidationChartOfAccounts,
               sityp                                                     as SubItemCategory,
               scen_id                                                   as ValidationScenarioID,
               fikrs                                                     as FinancialManagementArea,
               fma_fisyear                                               as FinMgmtAreaFiscalYear,
               //HRRP_SI_BETY
               saknr                                                     as GLAccount, //FIS_RACCT
               kostl                                                     as CostCenter, //FIS_KOSTL
               prctr                                                     as ProfitCenter,
               stagr                                                     as StatisticalKeyFigure, //FIS_STAGR
               lstar                                                     as ActivityType, //LEARR
               //_WBSElementBasicData.WBSElementExternalID             as WBSElementExternalID,
               cast( posid as fis_wbs_no_conv preserving type )          as WBSElement,
               fkber                                                     as FunctionalArea,
               bukrs                                                     as CompanyCode,
               segment                                                   as Segment,
               cbttype                                                   as BusinessTransactionType,
               aufnr                                                     as OrderID, //FIS_AUFNR
               fincode                                                   as Fund,
               grant_nbr                                                 as GrantID,
               budget_pd                                                 as BudgetPeriod,
               sponsored_class                                           as SponsoredClass,
               fictr                                                     as FundCenterText,
               sponsored_prog                                            as SponsoredProgram,
               measure                                                   as FundedProgram,
               partner                                                   as BusinessPartnerNumber,
               acc_id                                                    as BankAccountInternalID,
               lqpos                                                     as LiquidityItem,
               gsber                                                     as AssetBusinessArea,
               trtyp                                                     as FinancialTransactionType, //FIS_RMVCT
               kunnr                                                     as CustomerNum,
               lifnr                                                     as AssetSupplier,
               cast( pspid as fis_project_no_conv preserving type  )     as Project,
               //_ProjectBasicData.ProjectExternalID                   as ProjectExternalID,
               matnr                                                     as Material,
               kdgrp                                                     as CustomerGroup,
               land1                                                     as CountryOrRegion,
               item                                                      as FinancialStatementItemTemplate,
               cast ( bunit as fincs_consolidationunit preserving type ) as ConsolidationUnit,
               sitem                                                     as SubItem,
               docty                                                     as ConsolidationDocumentType,
               rcomp                                                     as Company,
               matkl                                                     as MaterialGroup,
               rule_num                                                  as ValidationRuleID,
               bzirk                                                     as SalesDistrict,
               fkart                                                     as BillingDocumentType,
               spart                                                     as Division,
               vkorg                                                     as SalesOrganization,
               vtweg                                                     as DistributionChannel,
               werks                                                     as Plant,
               brsch                                                     as Industry,
               fipex                                                     as CommitmentItem,
               plevl                                                     as PostingLevel, //FC_PLEVL
               fs_product_group                                          as FinancialServicesProductGroup,
               //HRRP_SI_CHSALES
               pricingrelevant                                           as PricingIsRelevant,
               //HRRP_SI_FSVITM
               @Semantics.signReversalIndicator: true
               cast( sign as rr_rsign preserving type )                  as SignIsInverted,
               regrouping                                                as GeneralLedgerAgingIncrement,
               fs_leafitem                                               as FinancialStatementLeafItem,
               fs_nodetype                                               as FinancialStatementNodeType,
               hrynodeext                                                as FinStmntNodeFormattedID,
               @Semantics.booleanIndicator:true
               banksplit                                                 as BankAccountGroupingIsSet,
               node_timedep                                              as HierarchyNodeIsTimeDependent,
               node_typelem                                              as HierarchyNodeType,
               eliminationmember                                         as CnsldtnEliminationCharcValue,
               uhnodeid                                                  as UniversalHierNodeID,
               par_uhnodeid                                              as UniversalHierNodeParentID,
               congr                                                     as ConsolidationGroup,
               _Text,
               _Hierarchy
}
where hrytyp not like 'C$%'
```
