# SERA prototype

Read the latest simulated sync, check how many days have valid Sweat pH readings, then examine the trend. The prototype uses one fictional profile and a persistent SIMULATED DATA label.

- Use plain status language such as “No data” and “Sync failed”. Keep measured values separate from connection state, device sync and journal entries.
- Use Inter Variable with a system sans-serif fallback. Use tabular numbers for values, counts and timestamps. Keep text labels on status indicators and on chart alternatives.
- Use canvas #F4F7FA, surface #FFFFFF, ink #142336, muted #4B5D73, teal #0B5D69 and chart #0B6976. Keep focus #1D4ED8 and status roles distinct. These are prototype tokens.
- Start with 4, 8, 12, 16, 24, 32 and 48 pixel spacing. Use 8 pixel controls, 12 pixel cards and 16 pixel dialogs. Data cards stay flat. Reserve elevation for overlays.
- Keep device status, period, chart and coverage near one another. On phones, read the device first, then the chart and coverage, before supporting values. Leave the gap visible when a period is missing a day. Use exact text in the chart table.
- Keep measured time and sync time separate. Use dates in Asia/Jakarta. Avoid a clinical interpretation or health score from the mock trend.
- Use native controls and a modal for demo states. Keep feedback available without hover, motion or color.

Token definitions are in `src/styles.css`. Chart, coverage and measurement views are in `src/components/`. The dashboard prioritization comes from the approved Monitoring Overview direction, with the sync placement, summary separation and period consistency studied from NixVitals, PulsHealth and Grafana references.
