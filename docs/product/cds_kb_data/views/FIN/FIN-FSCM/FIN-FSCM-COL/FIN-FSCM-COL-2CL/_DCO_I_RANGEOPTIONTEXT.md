---
name: _DCO_I_RANGEOPTIONTEXT
description: "This CDS view provides access to range option values used for selection criteria in apps that belong to collections and dispute automation. It retrieves domain values for range operations from the domain value table. This CDS view provides the data to answer the following business questions: What are the available range option values for selection criteria? Which range operators can be used in filter conditions? To help you decide which CDS view to use for your purposes, SAP has introduced the annotation ObjectModel.supportedCapabilities that indicates the most appropriate use cases for each CDS view. To find out what use cases are best supported by this CDS view, access the entry of the CDS view in the View Browser app and find the values for this annotation under the Annotation tab. For more information, see Supported Capabilities for CDS Views."
app_component: FIN-FSCM-COL-2CL
software_component: SAPSCORE
release_state: released
system_type: S/4HANA Cloud Public Edition
source_available: false
source_url: https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('_DCO_I_RANGEOPTIONTEXT')/$value
semantic_en: "This CDS view provides access to range option values used for selection criteria in apps that belong to collections and dispute automation. It retrieves domain values for range operations from the domain value table. This CDS view provides the data to answer the following business questions: What are the available range option values for selection criteria? Which range operators can be used in filter conditions? To help you decide which CDS view to use for your purposes, SAP has introduced the annotation ObjectModel.supportedCapabilities that indicates the most appropriate use cases for each CDS view. To find out what use cases are best supported by this CDS view, access the entry of the CDS view in the View Browser app and find the values for this annotation under the Annotation tab. For more information, see Supported Capabilities for CDS Views."
tags:
  - FIN
  - bo:companycode
  - component:FIN-FSCM-COL-2CL
  - FIN-FSCM
  - FIN-FSCM-COL
  - FIN-FSCM-COL-2CL
  - lob:controlling
  - lob:finance
  - metadata-only
---
# _DCO_I_RANGEOPTIONTEXT

**This CDS view provides access to range option values used for selection criteria in apps that belong to collections and dispute automation. It retrieves domain values for range operations from the domain value table. This CDS view provides the data to answer the following business questions: What are the available range option values for selection criteria? Which range operators can be used in filter conditions? To help you decide which CDS view to use for your purposes, SAP has introduced the annotation ObjectModel.supportedCapabilities that indicates the most appropriate use cases for each CDS view. To find out what use cases are best supported by this CDS view, access the entry of the CDS view in the View Browser app and find the values for this annotation under the Annotation tab. For more information, see Supported Capabilities for CDS Views.**

| Property | Value |
|---|---|
| App Component | `FIN-FSCM-COL-2CL` |
| Software Component | `SAPSCORE` |
| Release State | Released |
| System Type | S/4HANA Cloud Public Edition |
| Source | [View Hub catalog entry](https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('_DCO_I_RANGEOPTIONTEXT')/$value) |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `DCoRangeOption` |  | |  |  | `CHAR(2)` | Option |
| `Language` |  | |  |  | `LANG(1)` | Language Key |
| `DCoRangeOptionName` |  | |  |  | `CHAR(50)` | Option (Name) |
