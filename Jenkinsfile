pipeline {
    agent any

    environment {
        IMAGE_NAME      = 'docker.io/jeanpaul60001/iradukunda-jean-paul-2026-exam'
        K8S_NAMESPACE   = 'default'
        K8S_DEPLOYMENT  = 'iradukunda-jean-paul-2026-exam'
        K8S_CONTAINER   = 'bmi-calculator'
        APP_URL         = 'http://192.168.49.2:30082/'
        KUBECONFIG      = '/var/lib/jenkins/.kube/config'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Security audit') {
            steps {
                // Reports vulnerabilities without failing the build.
                // Remove "|| echo ..." to make audit failures block the build.
                sh 'npm audit --omit=dev || echo "Audit reported issues; review the report above."'
            }
        }

        stage('Build image') {
            steps {
                sh 'docker build --pull -t "$IMAGE_NAME:$BUILD_NUMBER" -t "$IMAGE_NAME:latest" .'
            }
        }

        stage('Push image') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub-credentials', usernameVariable: 'DOCKERHUB_USERNAME', passwordVariable: 'DOCKERHUB_TOKEN')]) {
                    sh '''
                        set +x
                        printf '%s' "$DOCKERHUB_TOKEN" | docker login --username "$DOCKERHUB_USERNAME" --password-stdin
                        docker push "$IMAGE_NAME:$BUILD_NUMBER"
                        docker push "$IMAGE_NAME:latest"
                        docker logout
                    '''
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                sh '''
                    kubectl apply -f k8s/deployment.yaml
                    kubectl apply -f k8s/service.yaml
                    kubectl set image deployment/$K8S_DEPLOYMENT $K8S_CONTAINER=$IMAGE_NAME:$BUILD_NUMBER -n $K8S_NAMESPACE
                    kubectl rollout status deployment/$K8S_DEPLOYMENT -n $K8S_NAMESPACE --timeout=180s
                '''
            }
        }

        stage('Verify application') {
            steps {
                sh 'curl -sf --retry 5 --retry-delay 3 "$APP_URL" > /dev/null'
                echo "Application is responding at: ${APP_URL}"
            }
        }
    }

    post {
        success {
            script {
                currentBuild.description = "App: ${env.APP_URL}"
            }
            echo "Deployment successful. Open your app here: ${env.APP_URL}"
        }
        always {
            sh 'docker image prune -f || true'
        }
    }
}