# BMI Calculator Node

BMI Calculator Node is a simple yet powerful tool for calculating BMI (Body Mass Index) using Node.js, Express.js, and Bootstrap. One of the unique features of this calculator is its ability to automatically detect the input unit (cm, m, or ft) and provide accurate results.

## Preview
![HiShoot_20230402_115108](https://user-images.githubusercontent.com/91268029/229335870-28f0423e-693e-4b75-a50d-fe2c9890dc0c.png)


## Features

- Automatic unit detection (cm, m, or ft).
- Accurate BMI calculation based on the input values.
- Simple and easy to use interface built using Bootstrap.
- Cross-platform compatibility.
- Free to use and modify.

## Demo

You can see a live demo of BMI Calculator Node at [bit.ly/BMICalculatorPlusV2](https://bit.ly/BMICalculatorPlusV2). Feel free to test it out and provide feedback.

## Usage

To use the BMI Calculator Node in your own project, simply clone or download the repository and run the following commands:

```bash
npm install express
npm install body-parser
node server.js
```
This will start the server on port 3000. You can then access the calculator by visiting on your webserver or http://localhost:3000 in your web browser.

## Developer

This project was developed by JashGro. If you have any questions or comments, feel free to contact me at http://bit.ly/jashgro.

## Profile Visitors

![Visitor Count](https://profile-counter.glitch.me/BlackHatDevX/count.svg)

## DevOps Assessment

### Run locally

```bash
npm ci
npm start
```

The app listens on port 3000. Use `/health` for the HTTP health check and `/metrics` for Prometheus metrics.

### Docker

```bash
docker build -t docker.io/jeanpaul60001/iradukunda-jean-paul-2026-exam:latest .
docker run --rm -p 3000:3000 docker.io/jeanpaul60001/iradukunda-jean-paul-2026-exam:latest
```

### Kubernetes and monitoring

The manifests in `k8s/` deploy two app replicas, expose the app on NodePort 30080, and run Prometheus on NodePort 30090.

```bash
kubectl apply -f k8s/
kubectl rollout status deployment/bmi-calculator-deployment
minikube service bmi-calculator-service --url
minikube service prometheus --url
```

### Jenkins setup

Create a Jenkins Pipeline job pointing at this repository and add a Jenkins username/password credential with ID `dockerhub-credentials`. Use a Docker Hub access token as the credential password. The Jenkins agent must have Docker access and a `kubectl` context configured for the target cluster. The `Jenkinsfile` installs dependencies, runs the test command (currently no tests are defined), audits production dependencies, builds and pushes versioned plus `latest` images, then applies the Kubernetes manifests and waits for rollout.

### Tests

Add Node.js tests under `test/`; `npm test` uses Node's built-in test runner.


