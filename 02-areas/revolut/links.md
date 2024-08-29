---
aliases: 
created: 2024.07.10 10:33
updated: 2024.08.22 08:36
tags: [note]
---

# Links

- [Localise project creation](https://revolut.atlassian.net/servicedesk/customer/portal/125/GSSRMD-1736?created=true)
- [Bio auth](https://revolut.atlassian.net/wiki/spaces/FC/pages/2746721461/BioAuth+-+Video+selfie+verification+-+Mobile#API)
- [Real time glare detector](https://revolut.atlassian.net/wiki/spaces/FC/pages/1403814102/Real-Time+Glare+Detector)

## Establish a tunnel to connect to the dev DB

```sh
gcloud compute start-iap-tunnel db-vision-web-1 5432 --local-host-port=localhost:16508 --zone=europe-west2-b --project=revolut-dev-dbs
```

> [!INFO] See
