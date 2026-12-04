---
name: _DCO_I_ACTIVITYRESULTTEXT
description: "This CDS view provides access to activity result data, which represents the outcome or status of activities performed in the collection process. It serves as a basic interface view for activity result information and supports text retrieval in multiple languages through its associated text view. This CDS view provides the data to answer the following business questions: What are the available activity results in the system? Which activity results indicate that a customer has been reached? Which activity results finalize a worklist item? How can I retrieve activity result descriptions in different languages? To help you decide which CDS view to use for your purposes, SAP has introduced the annotation ObjectModel.supportedCapabilities that indicates the most appropriate use cases for each CDS view. To find out what use cases are best supported by this CDS view, access the entry of the CDS view in the View Browser app and find the values for this annotation under the Annotation tab. For more information, see Supported Capabilities for CDS Views."
app_component: FIN-FSCM-COL-2CL
software_component: SAPSCORE
release_state: released
system_type: S/4HANA Cloud Public Edition
source_available: false
source_url: https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('_DCO_I_ACTIVITYRESULTTEXT')/$value
semantic_en: "This CDS view provides access to activity result data, which represents the outcome or status of activities performed in the collection process. It serves as a basic interface view for activity result information and supports text retrieval in multiple languages through its associated text view. This CDS view provides the data to answer the following business questions: What are the available activity results in the system? Which activity results indicate that a customer has been reached? Which activity results finalize a worklist item? How can I retrieve activity result descriptions in different languages? To help you decide which CDS view to use for your purposes, SAP has introduced the annotation ObjectModel.supportedCapabilities that indicates the most appropriate use cases for each CDS view. To find out what use cases are best supported by this CDS view, access the entry of the CDS view in the View Browser app and find the values for this annotation under the Annotation tab. For more information, see Supported Capabilities for CDS Views."
tags:
  - FIN
  - bo:businesspartner
  - component:FIN-FSCM-COL-2CL
  - customer
  - FIN-FSCM
  - FIN-FSCM-COL
  - FIN-FSCM-COL-2CL
  - lob:controlling
  - lob:finance
  - metadata-only
---
# _DCO_I_ACTIVITYRESULTTEXT

**This CDS view provides access to activity result data, which represents the outcome or status of activities performed in the collection process. It serves as a basic interface view for activity result information and supports text retrieval in multiple languages through its associated text view. This CDS view provides the data to answer the following business questions: What are the available activity results in the system? Which activity results indicate that a customer has been reached? Which activity results finalize a worklist item? How can I retrieve activity result descriptions in different languages? To help you decide which CDS view to use for your purposes, SAP has introduced the annotation ObjectModel.supportedCapabilities that indicates the most appropriate use cases for each CDS view. To find out what use cases are best supported by this CDS view, access the entry of the CDS view in the View Browser app and find the values for this annotation under the Annotation tab. For more information, see Supported Capabilities for CDS Views.**

| Property | Value |
|---|---|
| App Component | `FIN-FSCM-COL-2CL` |
| Software Component | `SAPSCORE` |
| Release State | Released |
| System Type | S/4HANA Cloud Public Edition |
| Source | [View Hub catalog entry](https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('_DCO_I_ACTIVITYRESULTTEXT')/$value) |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `Language` |  | |  |  | `LANG(1)` | Language Key |
| `DCoActivityResult` |  | |  |  | `CHAR(2)` | Activity Result |
| `DCoActivityResultName` |  | |  |  | `CHAR(50)` | Activity Result Name |
