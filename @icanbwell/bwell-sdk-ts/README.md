# BWell SDK Typescript

## Description

The b.well TypeScript SDK provides a simple, type-safe interface to the FHIR
data stored and maintained by b.well, as well as manage users, configure device
notifications and mark them read, set up data connections, and search for
providers or connections. Please see the documentation for details.

## SDKv2 / SDKv1 Update

The `main` branch will soon be updated to be for SDKv2 only. Any v1 updates are
to be made to `typescript-sdk-v1` branch once that happens.

## Installation

`npm i @icanbwell/bwell-sdk-ts`

Or to test locally, you can use yalc to publish and install

## Example

```typescript
import { BWellSDK }

const sdk = new BWellSDK({
  clientKey: "YOUR_CLIENT_KEY",
});

await sdk.initialize();

await sdk.authenticate({
  token: "YOUR_TOKEN",
});

const healthSummaryResponse = sdk.health.getHealthSummary();

const healthSummaryData = healthSummaryResponse.data;
```

### Device metrics example

The device metrics APIs return observation data filtered by the following
categories in the GraphQL query definition:

- `vital-signs`
- `sleep`
- `body-composition`
- `activity`
- `nutrition`
- `glucose`
- `spirometry`
- `coagulation`

If your environment uses different category codes, update
`graphql/v2/operations/health-data/health-summary/getObservations.graphql` with
the appropriate comma-separated category values when needed.

Device metric groups are derived client-side from device metric observations by
filtering observations that match any of these categories.

```bash
cd bwell-sdk-typescript
BWELL_CLIENT_KEY=your_key BWELL_TOKEN=your_token npm run example:device-metrics
```

## Documentation

For detailed documentation on generating external documentation sites
(HTML/Markdown):

📚 **[TypeDoc Documentation Guide]**

Quick commands:

```bash
# Generate HTML documentation
npm run generate:docs:html

# Generate Readme documentation
npm run generate:docs:readme
```
