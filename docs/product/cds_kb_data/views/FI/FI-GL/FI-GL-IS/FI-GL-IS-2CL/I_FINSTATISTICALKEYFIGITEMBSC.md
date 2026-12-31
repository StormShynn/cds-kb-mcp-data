---
name: I_FINSTATISTICALKEYFIGITEMBSC
description: "Finstatisticalkeyfigitembsc"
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
  - item-level
  - component:FI-GL-IS-2CL
  - lob:Finance
---
# I_FINSTATISTICALKEYFIGITEMBSC

**Finstatisticalkeyfigitembsc**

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
| `StatisticalKeyFigure` | ✓ | |  | `stagr` | `CHAR(6)` | Statistical Key Figure |
| `StatisticalKeyFigureItem` | ✓ | |  | `recid` | `CHAR(22)` | Statistical Key Figure Item |
| `ValidityStartDate` | ✓ | |  | `date_from` | `DATS(8)` | Valid From |
| `StatisticalKeyFigureCategory` |  | |  | `grtyp` | `CHAR(1)` | Statistical Key Figure Category |
| `StatisticalKeyFigQtyUnit` |  | |  | `runit` | `UNIT(3)` | Statistical Key Figure Quantity Unit |
| `StatisticalKeyFigureQuantity` |  | |  | `msl` | `QUAN(23)` | Statistical Key Figure Quantity |
| `LastChangeDateTime` |  | |  | `timestamp` | `DEC(15)` | UTC Time Stamp in Short Form (YYYYMMDDhhmmss) |
| `CompanyCode` |  | |  | `rbukrs` | `CHAR(4)` | Company Code |
| `GLRecordType` |  | |  | `rrcty` | `CHAR(1)` | Record Type |
| `PlanningCategory` |  | |  | `category` | `CHAR(10)` | Plan Category |
| `CostCenter` |  | |  | `rcntr` | `CHAR(10)` | Cost Center |
| `ProfitCenter` |  | |  | `prctr` | `CHAR(10)` | Profit Center |
| `FunctionalArea` |  | |  | `rfarea` | `CHAR(16)` | Functional Area |
| `BusinessArea` |  | |  | `rbusa` | `CHAR(4)` | Business Area |
| `ControllingArea` |  | |  | `kokrs` | `CHAR(4)` | Controlling Area |
| `Segment` |  | |  | `segment` | `CHAR(10)` | Segment for Segmental Reporting |
| `ControllingBusTransacType` |  | |  | `vorgn` | `CHAR(4)` | FI-SL Business Transaction |
| `AccountAssignmentType` |  | |  | `accasty` | `CHAR(2)` | Object Type |
| `LogicalSystem` |  | |  | `logsys` | `CHAR(10)` | Logical System |
| `ControllingObject` |  | |  | `objnr` | `CHAR(22)` | Controlling Object |
| `ControllingKeySubNumber` |  | |  | `hrkft` | `CHAR(14)` | CO key subnumber |
| `ControllingObjectClass` |  | |  | `scope` | `CHAR(2)` | Controlling Object Class |
| `OrderID` |  | |  | `aufnr` | `CHAR(12)` | Order ID |
| `OrderCategory` |  | |  | `autyp` | `NUMC(2)` | Order Category |
| `WBSElementInternalID` |  | |  | `ps_psp_pnr` | `NUMC(8)` | WBS Element Internal ID |
| `WBSElement` |  | |  | `ps_posid` | `CHAR(24)` | WBS Element |
| `ProjectInternalID` |  | |  | `ps_prj_pnr` | `NUMC(8)` | Project Internal ID |
| `Project` |  | |  | `ps_pspid` | `CHAR(24)` | Project |
| `CostObject` |  | |  | `kstrg` | `CHAR(12)` | Cost Object |
| `Fund` |  | |  | `rfund` | `CHAR(10)` | Fund |
| `GrantID` |  | |  | `rgrant_nbr` | `CHAR(20)` | Grant |
| `BudgetPeriod` |  | |  | `rbudget_pd` | `CHAR(10)` | Budget Period |
| `SalesDocument` |  | |  | `kdauf` | `CHAR(10)` | Sales Order Number |
| `SalesDocumentItem` |  | |  | `kdpos` | `NUMC(6)` | Item Number in Sales Order |
| `CostCtrActivityType` |  | |  | `lstar` | `CHAR(6)` | Activity Type |
| `ServiceDocumentType` |  | |  | `service_doc_type` | `CHAR(4)` | Service Document Type |
| `ServiceDocument` |  | |  | `service_doc_id` | `CHAR(10)` | Service Document ID |
| `ServiceDocumentItem` |  | |  | `service_doc_item_id` | `NUMC(6)` | Service Document Item ID |
| `_FiscalCalYearPeriodForLedger` | | ✓ | | | | |
| `_ControllingArea` | | ✓ | | | | |
| `_CompanyCode` | | ✓ | | | | |
| `_CostCenter` | | ✓ | | | | |
| `_ProfitCenter` | | ✓ | | | | |
| `_StatisticalKeyFigure` | | ✓ | | | | |
| `_StatisticalKeyFigureCat` | | ✓ | | | | |
| `_UnitOfMeasure` | | ✓ | | | | |
| `_Segment` | | ✓ | | | | |
| `_FunctionalArea` | | ✓ | | | | |
| `_BusinessArea` | | ✓ | | | | |
| `_Order` | | ✓ | | | | |
| `_SalesDocument` | | ✓ | | | | |
| `_SalesDocumentItem` | | ✓ | | | | |
| `_ControllingObject` | | ✓ | | | | |
| `_BudgetPeriod` | | ✓ | | | | |
| `_PlanningCategory` | | ✓ | | | | |
| `_ProjectBasicData` | | ✓ | | | | |
| `_WBSElementBasicData` | | ✓ | | | | |
| `_ServiceDocumentType` | | ✓ | | | | |
| `_ServiceDocument` | | ✓ | | | | |
| `_ServiceDocumentItem` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_FiscalCalYearPeriodForLedger` | `I_FiscalCalYearPeriodForLedger` | [0..*] |
| `_ControllingArea` | `I_ControllingArea` | [1] |
| `_CompanyCode` | `I_CompanyCode` | [0..1] |
| `_CostCenter` | `I_CostCenter` | [0..*] |
| `_ProfitCenter` | `I_ProfitCenter` | [0..*] |
| `_StatisticalKeyFigure` | `I_StatisticalKeyFigure` | [1] |
| `_StatisticalKeyFigureCat` | `I_StatisticalKeyFigureCat` | [1] |
| `_UnitOfMeasure` | `I_UnitOfMeasure` | [1] |
| `_Segment` | `I_Segment` | [0..1] |
| `_FunctionalArea` | `I_FunctionalArea` | [0..1] |
| `_BusinessArea` | `I_BusinessArea` | [0..1] |
| `_Order` | `I_Order` | [0..1] |
| `_SalesDocument` | `I_SalesDocument` | [0..1] |
| `_SalesDocumentItem` | `I_SalesDocumentItem` | [0..1] |
| `_ControllingObject` | `I_ControllingObject` | [0..1] |
| `_BudgetPeriod` | `I_BudgetPeriod` | [0..1] |
| `_PlanningCategory` | `I_PlanningCategory` | [0..1] |
| `_ProjectBasicData` | `I_ProjectBasicData` | [0..1] |
| `_WBSElementBasicData` | `I_WBSElementBasicData` | [0..1] |
| `_ServiceDocumentType` | `I_ServiceDocumentType` | [0..1] |
| `_ServiceDocument` | `I_SrvcDocByDocumentType` | [0..1] |
| `_ServiceDocumentItem` | `I_SrvcDocItemByDocumentType` | [0..1] |

## Source Code

```abap
@AbapCatalog.entityBuffer.definitionAllowed: false
 @VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@Metadata.allowExtensions:true 
@AccessControl.authorizationCheck: #MANDATORY
@EndUserText.label: 'Statistical Keyfigure Items'
@VDM.viewType: #BASIC
//@ObjectModel.representativeKey: 'StatisticalKeyFigureItem'
@ObjectModel.usageType.sizeCategory: #XL
@ObjectModel.usageType.dataClass:  #TRANSACTIONAL
@ObjectModel.usageType.serviceQuality: #A   
@ObjectModel.supportedCapabilities: [ #ANALYTICAL_PROVIDER, #EXTRACTION_DATA_SOURCE ]
@ObjectModel.modelingPattern: #NONE

@Analytics: {
      technicalName: 'IFIFINSSKF',
      dataCategory: #CUBE,
      internalName: #LOCAL,
      dataExtraction: {
        enabled: true,
        delta.changeDataCapture: {
          mapping:
            [
              {
                table: 'FINSSKF',
                role: #MAIN,
                viewElement: ['StatisticalKeyFigure', 'StatisticalKeyFigureItem', 'ValidityStartDate'],
                tableElement: ['stagr', 'recid', 'date_from']
              }
            ]
         }
      }
    }
    
@ObjectModel.sapObjectNodeType.name: 'FinStatisticalKeyFigureItem'     

@Metadata.ignorePropagatedAnnotations: true
define view entity I_FinStatisticalKeyFigItemBsc as select from P_Finsskf as P_Finsskf

association[0..*] to I_FiscalCalYearPeriodForLedger as _FiscalCalYearPeriodForLedger  
                                   on  _FiscalCalYearPeriodForLedger.CompanyCode = P_Finsskf.rbukrs
                                   and (   ( P_Finsskf.grtyp = '1' and  
                                             P_Finsskf.date_from > _FiscalCalYearPeriodForLedger.FiscalPeriodEndDate )
                                        or ( P_Finsskf.grtyp = '2' and  
                                             P_Finsskf.date_from >= _FiscalCalYearPeriodForLedger.FiscalPeriodStartDate and
                                             P_Finsskf.date_from <= _FiscalCalYearPeriodForLedger.FiscalPeriodEndDate )
                                       )  

association[1]    to I_ControllingArea           as _ControllingArea         on $projection.ControllingArea              = _ControllingArea.ControllingArea

association[0..1] to I_CompanyCode               as _CompanyCode             on $projection.CompanyCode                  = _CompanyCode.CompanyCode

association[0..*] to I_CostCenter                as _CostCenter              on $projection.ControllingArea              = _CostCenter.ControllingArea and  
                                                                                $projection.CostCenter                   = _CostCenter.CostCenter
                                                                                
association[0..*] to I_ProfitCenter              as _ProfitCenter            on $projection.ControllingArea              = _ProfitCenter.ControllingArea and
                                                                                $projection.ProfitCenter                 = _ProfitCenter.ProfitCenter

association[1]    to I_StatisticalKeyFigure      as _StatisticalKeyFigure    on $projection.ControllingArea              = _StatisticalKeyFigure.ControllingArea and  
                                                                                $projection.StatisticalKeyFigure         = _StatisticalKeyFigure.StatisticalKeyFigure                                                                                                                                                                

association[1]    to I_StatisticalKeyFigureCat   as _StatisticalKeyFigureCat on $projection.StatisticalKeyFigureCategory = _StatisticalKeyFigureCat.StstcKeyFigCategory

association[1]    to I_UnitOfMeasure             as _UnitOfMeasure           on $projection.StatisticalKeyFigQtyUnit     = _UnitOfMeasure.UnitOfMeasure
                                                                                                                                                                
association[0..1] to I_Segment                   as _Segment                 on $projection.Segment                      = _Segment.Segment                                                                                
                                                                              
association[0..1] to I_FunctionalArea            as _FunctionalArea          on $projection.FunctionalArea               = _FunctionalArea.FunctionalArea   

association[0..1] to I_BusinessArea              as _BusinessArea            on $projection.BusinessArea                 = _BusinessArea.BusinessArea

association[0..1] to I_Order                     as _Order                   on $projection.OrderID                      = _Order.OrderID

association[0..1] to I_SalesDocument             as _SalesDocument           on $projection.SalesDocument                = _SalesDocument.SalesDocument

association[0..1] to I_SalesDocumentItem         as _SalesDocumentItem       on $projection.SalesDocument                = _SalesDocumentItem.SalesDocument and  
                                                                                $projection.SalesDocumentItem            = _SalesDocumentItem.SalesDocumentItem
                                                                                
association[0..1] to I_ControllingObject         as _ControllingObject       on $projection.ControllingObject            = _ControllingObject.ControllingObject    

association[0..1] to I_BudgetPeriod              as _BudgetPeriod            on $projection.BudgetPeriod                 = _BudgetPeriod.BudgetPeriod                                                                                                                                                                

association[0..1] to I_PlanningCategory          as _PlanningCategory        on $projection.PlanningCategory             = _PlanningCategory.PlanningCategory

association[0..1] to I_ProjectBasicData          as _ProjectBasicData        on  $projection.ProjectInternalID           = _ProjectBasicData.ProjectInternalID

association[0..1] to I_WBSElementBasicData       as _WBSElementBasicData     on  $projection.WBSElementInternalID        = _WBSElementBasicData.WBSElementInternalID

association[0..1] to I_ServiceDocumentType       as _ServiceDocumentType     on  $projection.ServiceDocumentType = _ServiceDocumentType.ServiceDocumentType

association[0..1] to I_SrvcDocByDocumentType     as _ServiceDocument         on  $projection.ServiceDocumentType = _ServiceDocument.ServiceDocumentType
                                                                             and $projection.ServiceDocument     = _ServiceDocument.ServiceDocument

association[0..1] to I_SrvcDocItemByDocumentType as _ServiceDocumentItem     on  $projection.ServiceDocumentType = _ServiceDocumentItem.ServiceDocumentType
                                                                             and $projection.ServiceDocument     = _ServiceDocumentItem.ServiceDocument
                                                                             and $projection.ServiceDocumentItem = _ServiceDocumentItem.ServiceDocumentItem

{
key P_Finsskf.stagr as StatisticalKeyFigure, 
key P_Finsskf.recid as StatisticalKeyFigureItem, 
key P_Finsskf.date_from as ValidityStartDate,

 
P_Finsskf.grtyp as StatisticalKeyFigureCategory,
@ObjectModel.foreignKey.association: '_UnitOfMeasure' 
P_Finsskf.runit as StatisticalKeyFigQtyUnit,  
@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'StatisticalKeyFigQtyUnit'} }
P_Finsskf.msl as StatisticalKeyFigureQuantity, 
P_Finsskf.timestamp as LastChangeDateTime, 
P_Finsskf.rbukrs as CompanyCode, 
P_Finsskf.rrcty as GLRecordType, 
P_Finsskf.category as PlanningCategory, 
P_Finsskf.rcntr as CostCenter, 
P_Finsskf.prctr as ProfitCenter, 
P_Finsskf.rfarea as FunctionalArea, 
P_Finsskf.rbusa as BusinessArea, 
P_Finsskf.kokrs as ControllingArea, 
P_Finsskf.segment as Segment, 
P_Finsskf.vorgn as ControllingBusTransacType, 
P_Finsskf.accasty as AccountAssignmentType, 
P_Finsskf.logsys as LogicalSystem, 
P_Finsskf.objnr as ControllingObject, 
P_Finsskf.hrkft as ControllingKeySubNumber, 
P_Finsskf.scope as ControllingObjectClass, 
P_Finsskf.aufnr as OrderID, 
P_Finsskf.autyp as OrderCategory, 
P_Finsskf.ps_psp_pnr as WBSElementInternalID, 
P_Finsskf.ps_posid as WBSElement,                         // 3.4.24 without DOMA-EXIT ; without #DEPRECATED
P_Finsskf.ps_prj_pnr as ProjectInternalID, 
P_Finsskf.ps_pspid as Project,                            // 3.4.24 without DOMA-EXIT ; without #DEPRECATED
// P_Finsskf.nplnr as ProjectNetwork,                     // not used in Cloud 
// P_Finsskf.nplnr_vorgn as RelatedNetworkActivity,       // not used in Cloud   
// P_Finsskf.prznr as BusinessProcess,                    // not used in Cloud 
P_Finsskf.kstrg as CostObject, 
P_Finsskf.rfund as Fund, 
P_Finsskf.rgrant_nbr as GrantID, 
P_Finsskf.rbudget_pd as BudgetPeriod, 
P_Finsskf.kdauf as SalesDocument, 
P_Finsskf.kdpos as SalesDocumentItem, 
P_Finsskf.lstar as CostCtrActivityType,
P_Finsskf.service_doc_type as ServiceDocumentType,
P_Finsskf.service_doc_id as ServiceDocument,
P_Finsskf.service_doc_item_id as ServiceDocumentItem,

_FiscalCalYearPeriodForLedger,
_ControllingArea,
_CompanyCode,
_CostCenter,                                                                                           
_ProfitCenter,
_StatisticalKeyFigure,
_StatisticalKeyFigureCat,
_UnitOfMeasure,                                                                                                                                                                
_Segment,                                                                                                                                                                      
_FunctionalArea,
_BusinessArea,         
_Order,           
_SalesDocument,
_SalesDocumentItem,
_ControllingObject,       
_BudgetPeriod,                                                                                                                                                                    
_PlanningCategory,
_ProjectBasicData,
_WBSElementBasicData,
_ServiceDocumentType,
_ServiceDocument,
_ServiceDocumentItem

}
```
