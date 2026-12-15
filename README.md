# k6 load test samples

Six small k6 scripts under `src/load_scripts` demonstrate GET, POST, PUT, PATCH, DELETE, and `http.batch` requests. They target JSONPlaceholder, a public fake REST API; write requests do not persist data.

## Run locally

Install [k6](https://grafana.com/docs/k6/latest/set-up/install-k6/) and Node.js, then run one script:

```sh
npm run test:get
npm run test:post
```

Run all six in sequence with `npm run test:all`. To point the scripts at another compatible API, set `BASE_URL`, for example:

```sh
BASE_URL=https://your-api.example npm run test:get
```

In PowerShell, use `$env:BASE_URL = 'https://your-api.example'` before the npm command.

## Run in Grafana Cloud k6

The scripts can be run as k6 Cloud tests after connecting the repository in the Cloud runner. If that runner needs to clone a private GitHub repository, give it a narrowly scoped GitHub token with read-only access to this repository. For a public repository, no GitHub token is needed to clone it.

To publish results from the k6 CLI to Grafana Cloud, use a Grafana Cloud k6 API token and stack ID as described in [Grafana's token guide](https://grafana.com/docs/grafana-cloud/observe-and-act/testing/k6/author-run/tokens-and-cli-authentication/). Keep tokens in the runner's secret settings or a local environment variable; never commit them to this repository. The GitHub token used to read a private repository and the Grafana token used to publish test results are separate credentials.

The default target is a public demo service. Replace it with your own test environment before using these examples for meaningful performance measurements.
