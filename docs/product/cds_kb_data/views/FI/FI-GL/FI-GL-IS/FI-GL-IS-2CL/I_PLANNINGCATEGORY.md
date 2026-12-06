---
name: I_PLANNINGCATEGORY
description: "Planningcategory"
app_component: FI-GL-IS-2CL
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
  - FI
  - FI-GL
  - FI-GL-IS
  - interface-view
  - component:FI-GL-IS-2CL
  - lob:Finance
---
# I_PLANNINGCATEGORY

**Planningcategory**

| Property | Value |
|---|---|
| App Component | `FI-GL-IS-2CL` |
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
| `PlanningCategory` | ✓ | |  | `category` | `CHAR(10)` | Plan Category |
| `PlngCategoryApplicationType` |  | |  | `application_type` | `NUMC(2)` | Application Type |
| `ExchangeRateType` |  | |  | `kurst` | `CHAR(4)` | Exchange Rate Type |
| `PlanDataUploadIsAllowed` |  | |  | `upload_allowed` | `CHAR(1)` | Importing Financial Plan Data Allowed |
| `CopyToPlngCategoryIsAllowed` |  | |  | `copy_allowed` | `CHAR(1)` | Copying Financial Plan Data into Category Allowed |
| `PlanDataDeletionIsAllowed` |  | |  | `delete_allowed` | `CHAR(1)` | Deleting Financial Plan Data into Category Allowed |
| `PlanDataCompressionIsAllowed` |  | |  | `compression_allowed` | `CHAR(1)` | Compression of Financial Plan Data in Category Allowed |
| `PlanningCategoryUsage` |  | |  | `category_usage` | `NUMC(3)` | Category Usage |
| `PlanningCatIsForAvailyCtrl` |  | |  | `availability_control` | `CHAR(1)` | Plan Data Used for Availability Control |
| `PlngCatIsCommlProjMgmtBslnPlng` |  | |  | `baseline` | `CHAR(1)` | Category is used for baseline plan version |
| `PlngCatIsCommlProjMgmtOngPlng` |  | |  | `ongoing` | `CHAR(1)` | Category is used for ongoing plan version |
| `PlngCatIsForProdnCostOrdPlng` |  | |  | `planord` | `CHAR(1)` | Category is used for order plan/preliminary cost |
| `PlngCatIsForProdnCostMatlPlng` |  | |  | `preplanord` | `CHAR(1)` | Category is used for material standard cost |
| `PlngCatIsForProdnCostSlsPlng` |  | |  | `prediction` | `CHAR(1)` | Category is used for sales order cost estimate |
| `PlngCatIsForMaintOrdBslnPlng` |  | |  | `pm_order_baseline_planned_cost` | `CHAR(1)` | Category is used for Plant Maint. Order Baseline Plan. Cost |
| `PlngCatIsForMaintOrdOngPlng` |  | |  | `pm_order_planned_cost` | `CHAR(1)` | Category is used for Plant Maintenance Order Planned Cost |
| `PlngCatIsForMaintOrdEstPlng` |  | |  | `pm_order_estimated_cost` | `CHAR(1)` | Category is used for Plant Maintenance Order Estimated Cost |
| `PlngCatIsForSrvcDocBslnPlng` |  | |  | `sd_baseline` | `CHAR(1)` | Category is used for Service Document Baseline Planning |
| `PlngCatIsForSrvcDocOngPlng` |  | |  | `sd_ongoing` | `CHAR(1)` | Category is used for Service Document Ongoing Planning |
| `PlngCatIsForApplSpcfcPlngPrps1` |  | |  | `cat_purpose01` | `CHAR(1)` | Category is used for Appl. Type and Usage specific Purpose |
| `PlngCatIsForApplSpcfcPlngPrps2` |  | |  | `cat_purpose02` | `CHAR(1)` | Category is used for Appl. Type and Usage specific Purpose |
| `PlngCatIsForApplSpcfcPlngPrps3` |  | |  | `cat_purpose03` | `CHAR(1)` | Category is used for Appl. Type and Usage specific Purpose |
| `_Text` | | ✓ | | | | |
| `_VirtualPlanningCategory` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_PlanningCategoryText` | [0..*] |

## Source Code

```abap
@EndUserText.label: 'Planning Category'
@Analytics: { dataCategory: #DIMENSION, dataExtraction: { enabled: true,
                                                          delta.changeDataCapture.automatic: true } }
@ObjectModel.representativeKey: 'PlanningCategory'
@VDM.viewType: #BASIC
@AbapCatalog.sqlViewName: 'IFIPLANNINGCAT'
@AccessControl.authorizationCheck: #NOT_REQUIRED
@ClientHandling.algorithm: #SESSION_VARIABLE
@Metadata.ignorePropagatedAnnotations:true

@ObjectModel.supportedCapabilities: [ #ANALYTICAL_DIMENSION, #CDS_MODELING_ASSOCIATION_TARGET, #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE, #EXTRACTION_DATA_SOURCE ]
@ObjectModel.sapObjectNodeType.name: 'PlanningCategory'
@ObjectModel.modelingPattern: #ANALYTICAL_DIMENSION

@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.usageType.sizeCategory: #M
@ObjectModel.usageType.dataClass: #CUSTOMIZING

define view I_PlanningCategory
  as select from fcomc_category

  association [0..*] to I_PlanningCategoryText as _Text on $projection.PlanningCategory = _Text.PlanningCategory
  composition [0..*] of I_VirtualPlanningCategory   as _VirtualPlanningCategory
{
      @ObjectModel.text.association: '_Text'
  key fcomc_category.category                       as PlanningCategory,
      fcomc_category.application_type               as PlngCategoryApplicationType,
      fcomc_category.kurst                          as ExchangeRateType,
      fcomc_category.upload_allowed                 as PlanDataUploadIsAllowed,
      fcomc_category.copy_allowed                   as CopyToPlngCategoryIsAllowed,
      fcomc_category.delete_allowed                 as PlanDataDeletionIsAllowed,
      fcomc_category.compression_allowed            as PlanDataCompressionIsAllowed,
      fcomc_category.category_usage                 as PlanningCategoryUsage,
      fcomc_category.availability_control           as PlanningCatIsForAvailyCtrl,
      fcomc_category.baseline                       as PlngCatIsCommlProjMgmtBslnPlng,
      fcomc_category.ongoing                        as PlngCatIsCommlProjMgmtOngPlng,
      fcomc_category.planord                        as PlngCatIsForProdnCostOrdPlng,
      fcomc_category.preplanord                     as PlngCatIsForProdnCostMatlPlng,
      fcomc_category.prediction                     as PlngCatIsForProdnCostSlsPlng,
      fcomc_category.pm_order_baseline_planned_cost as PlngCatIsForMaintOrdBslnPlng,
      fcomc_category.pm_order_planned_cost          as PlngCatIsForMaintOrdOngPlng,
      fcomc_category.pm_order_estimated_cost        as PlngCatIsForMaintOrdEstPlng,
      fcomc_category.sd_baseline                    as PlngCatIsForSrvcDocBslnPlng,
      fcomc_category.sd_ongoing                     as PlngCatIsForSrvcDocOngPlng,
      fcomc_category.cat_purpose01                  as PlngCatIsForApplSpcfcPlngPrps1,
      fcomc_category.cat_purpose02                  as PlngCatIsForApplSpcfcPlngPrps2,
      fcomc_category.cat_purpose03                  as PlngCatIsForApplSpcfcPlngPrps3,
      _Text,
      _VirtualPlanningCategory
}
```
