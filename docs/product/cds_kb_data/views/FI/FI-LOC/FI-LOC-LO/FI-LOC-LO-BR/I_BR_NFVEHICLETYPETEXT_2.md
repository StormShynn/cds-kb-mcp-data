---
name: I_BR_NFVEHICLETYPETEXT_2
description: "BR Nfvehicletypetext 2"
semantic_vi: "View BR Nfvehicletypetext 2 cung cấp mô tả loại xe trong các ngôn ngữ khác nhau, cho phép các nhà phát triển truy cập và sử dụng thông tin này trong các ứng dụng của họ. Nó đặc biệt hữu ích khi làm việc với dữ liệu xe trong thành phần FI-LOC-LO-BR."
keywords:
  - "vehicle type"
  - "mô tả loại xe"
  - "fi-loc-lo-br"
  - "finance"
  - "language"
  - "nfvehicletype"
  - "vehicletypedesc"
  - "sap cds view"
  - "view"
  - "cds"
  - "finance industry"
semantic_en: "The BR Nfvehicletypetext 2 view provides vehicle type descriptions in different languages, enabling developers to access and utilize this information in their applications. It is particularly useful when working with vehicle-related data in the FI-LOC-LO-BR component."
app_component: FI-LOC-LO-BR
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
  - FI-LOC
  - FI-LOC-LO
  - interface-view
  - text
  - component:FI-LOC-LO-BR
  - lob:Finance
---
# I_BR_NFVEHICLETYPETEXT_2

**BR Nfvehicletypetext 2**

| Property | Value |
|---|---|
| App Component | `FI-LOC-LO-BR` |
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
| `Language` | ✓ | |  | `spras` | `LANG(1)` | Language Key |
| `NFVehicleType` | ✓ | |  | `cast( tpveic as logbr_vehicletype preserving type )` | `CHAR(2)` | Vehicle Type |
| `VehicleTypeDesc` |  | |  | `cast( tpveict as logbr_vehicletypedescription preserving type )` | `CHAR(60)` | Vehicle Type Description |
| `_BR_VehicleType` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_BR_VehicleType` | `I_BR_NFVehicleType_2` | [1..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IBRNFVEHTYPETXT2'
@AbapCatalog.compiler.compareFilter: true
@AbapCatalog.preserveKey: true
@AccessControl.authorizationCheck: #MANDATORY
@ObjectModel.dataCategory: #TEXT
@ObjectModel.representativeKey: 'NFVehicleType'
@ObjectModel.usageType.dataClass: #MIXED
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE]
@ObjectModel.modelingPattern: #LANGUAGE_DEPENDENT_TEXT
@ClientHandling.algorithm: #SESSION_VARIABLE
@VDM.viewType: #BASIC
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@Metadata.ignorePropagatedAnnotations: true
@EndUserText.label: 'Brazil NF Vehicle Type - Text'
define view I_BR_NFVehicleTypeText_2 as select from j_1bvehicletypet 
  association [1..1] to I_BR_NFVehicleType_2 as _BR_VehicleType on $projection.NFVehicleType = _BR_VehicleType.NFVehicleType
  association [0..1] to I_Language as _Language on $projection.Language = _Language.Language 
{
    @Semantics.language
    key spras as Language,
    @ObjectModel.foreignKey.association: '_BR_VehicleType'
    key cast( tpveic as logbr_vehicletype preserving type ) as NFVehicleType,
    @Semantics.text
    cast( tpveict as logbr_vehicletypedescription preserving type ) as VehicleTypeDesc,
    @ObjectModel.association.type: [#TO_COMPOSITION_PARENT, #TO_COMPOSITION_ROOT]
    _BR_VehicleType,
    _Language
}
```
