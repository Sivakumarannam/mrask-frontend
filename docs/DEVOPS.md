# DevOps guide (frontend)

| Piece | Where | What it does |
|---|---|---|
| Docker | `Dockerfile`, `nginx.conf` | Multi-stage build: `expo export --platform web` in Node 20, served by nginx |
| CI (GitHub) | `.github/workflows/ci.yml` | Type-check and web export on every push and pull request |
| CI/CD (Jenkins) | `Jenkinsfile` | Type-check, export, build image, push to Docker Hub (main only) |

The backend repo (`mrask-backend`) holds the Terraform and Ansible code that provisions and deploys servers; see its
`docs/DEVOPS.md`.

## Build and run the image

```powershell
docker build --build-arg EXPO_PUBLIC_API_URL=https://mrask.onrender.com -t mrask-frontend .
docker run --rm -p 8080:80 mrask-frontend          # http://localhost:8080
```

`EXPO_PUBLIC_API_URL` is baked into the JavaScript bundle at build time, so changing the backend URL means rebuilding.

## nginx routing

Expo's static export writes one HTML file per route (`about.html`, `projects.html`, ...) and `project/[slug].html` for
project pages. `nginx.conf` mirrors the rewrites in `vercel.json`: `try_files $uri $uri.html $uri/ /index.html`, and
`/project/<slug>` maps to `project/[slug].html`.

## Jenkins

Create a **Multibranch Pipeline** job. Credentials needed: `dockerhub` (username + access token). Parameters:
`DOCKERHUB_USER` and `API_URL`.

## Not yet tested

The Docker build and the Jenkins pipeline were written without a Docker daemon or Jenkins on hand. The web export itself
(`npx expo export --platform web`) was run locally. Build the image once and open it before relying on it.
