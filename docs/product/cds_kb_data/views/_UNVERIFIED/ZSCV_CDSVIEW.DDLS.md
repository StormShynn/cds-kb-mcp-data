---
name: ZSCV_CDSVIEW.DDLS
description: "CDS View"
software_component: SAPSCORE
release_state: unverified
clean_core_level: A
system_type: S/4HANA Cloud Public Edition
source_available: true
source_url: https://github.com/alwinvandeput/zscv_search_cds_views/blob/bc7197a3c1b03cfa42769be7c35e54cc2774318b/src/zscv_cdsview.ddls.asddls
semantic_en: "CDS View — CDS view based on tadir."
semantic_vi: "CDS View — CDS view dựa trên tadir."
keywords:
  - "source"
  - "name"
  - "link"
  - "dddl"
  - "object"
  - "state"
  - "ddic"
  - "view"
---
# ZSCV_CDSVIEW.DDLS

**CDS View**

| Property | Value |
|---|---|
| Software Component | `SAPSCORE` |
| Release State | Unverified (auto-discovered, needs review) (Level A) |
| System Type | S/4HANA Cloud Public Edition |
| Source | [View source file](https://github.com/alwinvandeput/zscv_search_cds_views/blob/bc7197a3c1b03cfa42769be7c35e54cc2774318b/src/zscv_cdsview.ddls.asddls) |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `DdlSourceName` | ✓ | |  | `obj_name` |  |  |
| `LinkDddlName` |  | |  | `ddlname` |  |  |
| `LinkDdlObjectName` |  | |  | `objectname` |  |  |
| `LinkDdlState` |  | |  | `state` |  |  |
| `DdicViewName` |  | |  | `objectname` |  |  |
| `AbapViewType` |  | |  | `case when DdlToDdicLink.ddlname is null then 'Entity CDS' else 'DDic CDS' end` |  |  |
| `ObjectModelDataCategory` |  | |  | `_Annotation[ name = 'OBJECTMODEL.DATACATEGORY' ].value` |  |  |
| `ObjectModelUsageTypeDataClass` |  | |  | `_Annotation[ name = 'OBJECTMODEL.USAGETYPE.DATACLASS' ].value` |  |  |
| `ObjectModelCreateEnabled` |  | |  | `_Annotation[ name = 'OBJECTMODEL.CREATEENABLED' ].value` |  |  |
| `AnalyticsQueryInd` |  | |  | `case _Annotation[ name = 'ANALYTICS.QUERY' ].value when 'true' then 'X' else '' end` |  |  |
| `AnalyticsDataCategory` |  | |  | `_Annotation[ name = 'ANALYTICS.DATACATEGORY' ].value` |  |  |
| `VdmViewType` |  | |  | `_Annotation[ name = 'VDM.VIEWTYPE' ].value` |  |  |
| `VdmLifeCycleContractType` |  | |  | `_Annotation[ name = 'VDM.LIFECYCLE.CONTRACT.TYPE' ].value` |  |  |
| `VdmUsageType1` |  | |  | `_Annotation[ name = 'VDM.USAGE.TYPE$1$' ].value` |  |  |
| `EndUserTextLabel` |  | |  | `_Annotation[ name = 'ENDUSERTEXT.LABEL' ].value` |  |  |
| `AccessControlAuthCheck` |  | |  | `_Annotation[ name = 'ACCESSCONTROL.AUTHORIZATIONCHECK' ].value` |  |  |
| `MetadataAllowExtensions` |  | |  | `case _Annotation[ name = 'METADATA.ALLOWEXTENSIONS' ].value when 'true' then 'X' else '' end` |  |  |
| `SearchSearchable` |  | |  | `case _Annotation[ name = 'SEARCH.SEARCHABLE' ].value when 'true' then 'X' else '' end` |  |  |
| `ODataPublish` |  | |  | `case _Annotation[name = 'ODATA.PUBLISH' ].value when 'true' then 'X' else '' end` |  |  |
| `RapPublish` |  | |  | `case when _RapBehaviorDef.obj_name is not null then 'X' else '' end` |  |  |
| `ChildRapViewInd` |  | |  | `case when _ChildRapBehaviorDef.entity is not null then 'X' else '' end` |  |  |
| `ObjectModelSemanticKey1` |  | |  | `_Annotation[ name = 'OBJECTMODEL.SEMANTICKEY$1$' ].value` |  |  |
| `ObjectModelSemanticKey2` |  | |  | `_Annotation[ name = 'OBJECTMODEL.SEMANTICKEY$2$' ].value` |  |  |
| `ObjectModelSemanticKey3` |  | |  | `_Annotation[ name = 'OBJECTMODEL.SEMANTICKEY$3$' ].value` |  |  |
| `CreateDate` |  | |  | `created_on` |  |  |
| `CreateUser` |  | |  | `author` |  |  |
| `_Status` | | ✓ | | | | |
| `_CdsRelation` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Status` | `ZSCV_CdsViewReleaseStatus` | [0..1] |
| `_Annotation` | `ddheadanno` | [0..1] |
| `_RapBehaviorDef` | `tadir` | [0..1] |
| `_ChildRapBehaviorDef` | `ZSCV_ChildRapCdsView` | [0..1] |
| `_CdsRelation` | `zscv_cds_rel` | [0..1] |

## Source Code

*Source: [https://github.com/alwinvandeput/zscv_search_cds_views/blob/bc7197a3c1b03cfa42769be7c35e54cc2774318b/src/zscv_cdsview.ddls.asddls](https://github.com/alwinvandeput/zscv_search_cds_views/blob/bc7197a3c1b03cfa42769be7c35e54cc2774318b/src/zscv_cdsview.ddls.asddls)*

```abap
@EndUserText.label: 'CDS View'
@AbapCatalog.sqlViewName: 'ZSCV_CDSVW'

@AbapCatalog.compiler.compareFilter: true
@AbapCatalog.preserveKey: true
@AccessControl.authorizationCheck: #NOT_REQUIRED

//Entity CDS view
define view ZSCV_CdsView
  as select from    tadir         as DdlSource

    left outer join ddldependency as DdlToDdicLink on  DdlToDdicLink.ddlname    = DdlSource.obj_name
                                                   and DdlToDdicLink.objecttype = 'VIEW'
                                                   and DdlToDdicLink.state      = 'A'

  association [0..1] to ZSCV_CdsViewReleaseStatus as _Status              on  _Status.ViewName = $projection.DdlSourceName

  association [0..1] to ddheadanno                as _Annotation          on  _Annotation.strucobjn = $projection.DdlSourceName
  //association [0..1] to ZSCV_CdsViewServiceDefCount as _ServiceDefCount on _ServiceDefCount.DdlSourceName = $projection.DdlSourceName
  association [0..1] to tadir                     as _RapBehaviorDef      on  _RapBehaviorDef.object   = 'BDEF'
                                                                          and _RapBehaviorDef.pgmid    = 'R3TR'
                                                                          and _RapBehaviorDef.obj_name = $projection.DdlSourceName
  association [0..1] to ZSCV_ChildRapCdsView      as _ChildRapBehaviorDef on  _ChildRapBehaviorDef.entity = $projection.DdlSourceName
  association [0..1] to zscv_cds_rel              as _CdsRelation         on  _CdsRelation.parent_name = $projection.DdlSourceName
{

  key DdlSource.obj_name                                             as DdlSourceName,

      DdlToDdicLink.ddlname                                          as LinkDddlName,
      DdlToDdicLink.objectname                                       as LinkDdlObjectName,
      DdlToDdicLink.state                                            as LinkDdlState,

      DdlToDdicLink.objectname                                       as DdicViewName,

      //Child: DDic, DDic CDS, Entity CDS
      case
        when DdlToDdicLink.ddlname is null then 'Entity CDS'
        else 'DDic CDS'
        end                                                          as AbapViewType,

      _Annotation[ name = 'OBJECTMODEL.DATACATEGORY' ].value         as ObjectModelDataCategory,
      _Annotation[ name = 'OBJECTMODEL.USAGETYPE.DATACLASS' ].value  as ObjectModelUsageTypeDataClass,
      _Annotation[ name = 'OBJECTMODEL.CREATEENABLED' ].value        as ObjectModelCreateEnabled,
      
      //Embedded Analytics
      //_Annotation[ name = 'ANALYTICS.QUERY' ].value as AnalyticsQuery,
      case _Annotation[ name = 'ANALYTICS.QUERY' ].value
        when 'true' then 'X'
        else ''
        end      
        as AnalyticsQueryInd,      
      _Annotation[ name = 'ANALYTICS.DATACATEGORY' ].value           as AnalyticsDataCategory,

      //VDM
      _Annotation[ name = 'VDM.VIEWTYPE' ].value                     as VdmViewType,
      _Annotation[ name = 'VDM.LIFECYCLE.CONTRACT.TYPE' ].value      as VdmLifeCycleContractType,
      _Annotation[ name = 'VDM.USAGE.TYPE$1$' ].value                as VdmUsageType1,
      
      //Text
      _Annotation[ name = 'ENDUSERTEXT.LABEL' ].value                as EndUserTextLabel,

      //Authorization
      _Annotation[ name = 'ACCESSCONTROL.AUTHORIZATIONCHECK' ].value as AccessControlAuthCheck,

      //Meta data
      case _Annotation[ name = 'METADATA.ALLOWEXTENSIONS' ].value
        when 'true' then 'X'
        else ''
        end                                                          as MetadataAllowExtensions,
        
      //Search
      case _Annotation[ name = 'SEARCH.SEARCHABLE' ].value
        when 'true' then 'X'
        else ''
        end                                                          as SearchSearchable,

      case _Annotation[name = 'ODATA.PUBLISH' ].value
        when  'true' then 'X'
        else ''
        end                                                          as ODataPublish,

      case
        when _RapBehaviorDef.obj_name is not null
          then 'X'
        else ''
        end                                                          as RapPublish,

      case
        when _ChildRapBehaviorDef.entity is not null
          then 'X'
        else ''
        end                                                          as ChildRapViewInd,
      
      _Annotation[ name = 'OBJECTMODEL.SEMANTICKEY$1$' ].value       as ObjectModelSemanticKey1,
      _Annotation[ name = 'OBJECTMODEL.SEMANTICKEY$2$' ].value       as ObjectModelSemanticKey2,
      _Annotation[ name = 'OBJECTMODEL.SEMANTICKEY$3$' ].value       as ObjectModelSemanticKey3,

      DdlSource.created_on                                           as CreateDate,
      DdlSource.author                                               as CreateUser,

      _Status,
      _CdsRelation
}

where
      DdlSource.pgmid   =  'R3TR'
  and DdlSource.object  =  'DDLS'
  and DdlSource.delflag <> 'X'
```