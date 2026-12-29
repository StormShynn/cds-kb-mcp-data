---
name: I_CNSLDTNVERSION
description: "Cnsldtnversion"
app_component: FIN-CS-MD-2CL
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: released
extensible_key_user: no
extensible_dev_ext: no
atc_state: released
clean_core_level: A
system_type: public_cloud
source_available: true
tags:
  - FIN
  - FIN-CS
  - FIN-CS-MD
  - interface-view
  - component:FIN-CS-MD-2CL
  - lob:Other
---
# I_CNSLDTNVERSION

**Cnsldtnversion**

| Property | Value |
|---|---|
| App Component | `FIN-CS-MD-2CL` |
| Software Component | `SAPSCORE` |
| Release State | Released (Level A) |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | No — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | No — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `ConsolidationVersion` | ✓ | |  | `cast ( _tf200.rvers as fincs_consolidationversion preserving type )` | `CHAR(3)` | Consolidation Version |
| `ConsolidationInvestmentVersion` |  | |  | `cast ( _tf200.invvs as fincs_investmentversion preserving type )` | `CHAR(3)` | Investment Version |
| `ConsolidationStructureVersion` |  | |  | `cast ( _tf200.strvs as fincs_structureversion preserving type )` | `CHAR(3)` | Structure Version |
| `ConsolidationDataEntryVersion` |  | |  | `cast ( _tf200.inpvs as fincs_dataentryversion preserving type )` | `CHAR(3)` | Data Entry Version |
| `ConsolidationLedgerVersion` |  | |  | `cast ( _tf200.ldrvs as fincs_ledgerversion preserving type )` | `CHAR(3)` | Ledger Version |
| `ConsolidationTaxRateVersion` |  | |  | `cast ( _tf200.taxvs as fincs_taxrateversion preserving type )` | `CHAR(3)` | Tax Rate Version |
| `ConsolidationReportingRuleVers` |  | |  | `cast ( _tf200.rrlvs as fincs_reportingruleversion preserving type )` | `CHAR(3)` | Reporting Rule Version |
| `CnsldtnFSItemAttributeVersion` |  | |  | `cast ( _tf200.iatvs as fincs_fsitemattributeversion preserving type )` | `CHAR(3)` | FS Item Attributes Version |
| `CnsldtnUnitAttributeVersion` |  | |  | `cast ( _tf200.cuavs as fincs_cnsldtnunitattributevers preserving type )` | `CHAR(3)` | Consolidation Unit Attribute Version |
| `FSItemMappingVersion` |  | |  | `cast ( _tf200.impvs as fincs_fsitemmappingversion preserving type )` | `CHAR(3)` | FS Item Mapping Version |
| `FiscalYearVariant` |  | |  | `cast ( case _tf200.periv when '' then 'K4' else _tf200.periv end as fincs_fiscalyearvariant preserving type )` | `CHAR(2)` | Fiscal Year Variant |
| `CnsldtnIsPlanVersion` |  | |  | `cast ( _tf200.planvers as fincs_isplanningversion preserving type )` | `CHAR(1)` | Is Planning Version |
| `ConsolidationLedger` |  | |  | `cast ( _tf200.rldnr_cons as fincs_consolidationledger preserving type )` | `CHAR(2)` | Consolidation Ledger |
| `GroupCurrency` |  | |  | `cast ( _tf200.group_curr as fincs_md_groupcurrency preserving type )` | `CUKY(5)` | Group Currency of Consolidation Version |
| `CnsldtnSourceLedger` |  | |  | `cast ( _tf200.rldnr_source as fincs_sourceledger preserving type )` | `CHAR(2)` | Source Ledger |
| `CnsldtnVersionType` |  | |  | `cast ( _tf200.ext_version_type as fincs_cnsldtnversiontype preserving type )` | `CHAR(1)` | Consolidation Version Type |
| `CnsldtnReferenceVersion` |  | |  | `cast ( _tf200.ref_version as fincs_cnsldtnreferenceversion preserving type )` | `CHAR(3)` | Reference Version |
| `CnsldtnAccountingSourceLedger` |  | |  | `cast ( _tf200.rldnr_source_acc_int as fincs_rldnr_source_acc_int preserving type )` | `CHAR(2)` | Group Reporting Preparation Ledger |
| `CnsldtnVersionGroupCrcySource` |  | |  | `cast ( _tf200.source_kf_gc as fincs_group_curr_source preserving type )` | `CHAR(1)` | Source for Group Currency Key Figure |
| `CnsldtnSourcePlanCategory` |  | |  | `cast ( _tf200.category_src as fincs_category_src preserving type )` | `CHAR(10)` | Source Category for Plan Consolidation |
| `CnsldtnVersionRunMode` |  | |  | `cast ( _tf200.exec_mode as fincs_versionrunmode preserving type )` | `CHAR(1)` | Consolidation Version Run Mode |
| `CnsldtnVersionHasAllKeyFigures` |  | |  | `cast ( _tf200.ext_vers_all_kf as fincs_versionhasallkeyfigures preserving type )` | `CHAR(1)` | Version Has All Key Figures |
| `CnsldtnVersionLocalCrcySource` |  | |  | `cast ( _tf200.source_kf_lc as fincs_local_curr_source preserving type )` | `CHAR(1)` | Source for Local Currency Key Figure |
| `CnsldtnVersionQuantitySource` |  | |  | `cast ( _tf200.source_kf_qty as fincs_quantity_source preserving type )` | `CHAR(1)` | Source for Quantity Key Figure |
| `CnsldtnSelectedFSItemsVersion` |  | |  | `cast ( _tf200.fixvs as fincs_selectedfsitemsversion preserving type )` | `CHAR(3)` | Selected FS Items Version |
| `CnsldtnReclassificationVersion` |  | |  | `cast ( _tf200.rclvs as fincs_reclassificationversion preserving type )` | `CHAR(3)` | Reclassification Version |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_CnsldtnVersionT` | [0..*] |

## Source Code

```abap
@AbapCatalog:{
  sqlViewName: 'ICCVERSION',
  compiler.compareFilter: true,
  buffering:{
    status: #ACTIVE,
    type: #FULL}
}
@Analytics: {
  dataCategory: #DIMENSION,
  internalName: #LOCAL,
  dataExtraction.enabled: true
}
@AccessControl.authorizationCheck: #MANDATORY
@ClientHandling.algorithm: #SESSION_VARIABLE
@Metadata:{
  allowExtensions:true,
  ignorePropagatedAnnotations: true
  }
@ObjectModel:{
  usageType: {
    dataClass: #CUSTOMIZING,
    serviceQuality: #A,
    sizeCategory: #S},
  representativeKey: 'ConsolidationVersion',
  modelingPattern: #ANALYTICAL_DIMENSION,
  supportedCapabilities: [#CDS_MODELING_DATA_SOURCE,
                          #CDS_MODELING_ASSOCIATION_TARGET,
                          #SQL_DATA_SOURCE,
                          #EXTRACTION_DATA_SOURCE,
                          #ANALYTICAL_DIMENSION ],
  sapObjectNodeType.name: 'ConsolidationVersion'
}
@Search.searchable: true
@VDM: {
  viewType: #BASIC,
  lifecycle.contract.type: #PUBLIC_LOCAL_API
  }
@EndUserText.label: 'Consolidation Version'

define view I_CnsldtnVersion
  as select from tf200 as _tf200

  association [0..*] to I_CnsldtnVersionT as _Text on $projection.ConsolidationVersion = _Text.ConsolidationVersion
{
      @ObjectModel.text.association: '_Text'
      @Search: { defaultSearchElement: true, ranking: #HIGH, fuzzinessThreshold: 0.8 }
      @Consumption.valueHelpDefinition: [{ entity: { name: 'I_CnsldtnVersionVH',
                                           element: 'ConsolidationVersion' } }]
  key cast ( _tf200.rvers as fincs_consolidationversion preserving type )                   as ConsolidationVersion,

      //special versions
      cast ( _tf200.invvs as fincs_investmentversion preserving type )                      as ConsolidationInvestmentVersion,
      cast ( _tf200.strvs as fincs_structureversion preserving type )                       as ConsolidationStructureVersion,
      cast ( _tf200.inpvs as fincs_dataentryversion preserving type )                       as ConsolidationDataEntryVersion,
      cast ( _tf200.ldrvs as fincs_ledgerversion preserving type )                          as ConsolidationLedgerVersion,
      cast ( _tf200.taxvs as fincs_taxrateversion preserving type )                         as ConsolidationTaxRateVersion,
      cast ( _tf200.rrlvs as fincs_reportingruleversion preserving type )                   as ConsolidationReportingRuleVers,
      cast ( _tf200.iatvs as fincs_fsitemattributeversion preserving type )                 as CnsldtnFSItemAttributeVersion,
      cast ( _tf200.cuavs as fincs_cnsldtnunitattributevers preserving type )               as CnsldtnUnitAttributeVersion,
      cast ( _tf200.impvs as fincs_fsitemmappingversion preserving type )                   as FSItemMappingVersion,

      cast ( case _tf200.periv
        when '' then 'K4' //fallback
        else _tf200.periv
      end as fincs_fiscalyearvariant preserving type )                                      as FiscalYearVariant,

      cast ( _tf200.planvers             as fincs_isplanningversion preserving type )       as CnsldtnIsPlanVersion,
      cast ( _tf200.rldnr_cons           as fincs_consolidationledger preserving type )     as ConsolidationLedger,
      cast ( _tf200.group_curr           as fincs_md_groupcurrency preserving type )        as GroupCurrency,
      cast ( _tf200.rldnr_source         as fincs_sourceledger preserving type )            as CnsldtnSourceLedger,
      cast ( _tf200.ext_version_type     as fincs_cnsldtnversiontype preserving type )      as CnsldtnVersionType,
      cast ( _tf200.ref_version          as fincs_cnsldtnreferenceversion preserving type ) as CnsldtnReferenceVersion,
      cast ( _tf200.rldnr_source_acc_int as fincs_rldnr_source_acc_int preserving type )    as CnsldtnAccountingSourceLedger,
      cast ( _tf200.source_kf_gc         as fincs_group_curr_source preserving type )       as CnsldtnVersionGroupCrcySource,
      cast ( _tf200.category_src         as fincs_category_src preserving type )            as CnsldtnSourcePlanCategory,
      cast ( _tf200.exec_mode            as fincs_versionrunmode preserving type )          as CnsldtnVersionRunMode,
      cast ( _tf200.ext_vers_all_kf      as fincs_versionhasallkeyfigures preserving type ) as CnsldtnVersionHasAllKeyFigures,
      cast ( _tf200.source_kf_lc         as fincs_local_curr_source preserving type )       as CnsldtnVersionLocalCrcySource,
      cast ( _tf200.source_kf_qty        as fincs_quantity_source preserving type )         as CnsldtnVersionQuantitySource,

      cast ( _tf200.fixvs as fincs_selectedfsitemsversion preserving type )                 as CnsldtnSelectedFSItemsVersion,
      cast ( _tf200.rclvs as fincs_reclassificationversion preserving type )                 as CnsldtnReclassificationVersion,

      /* Associations */
      _Text
}
```
