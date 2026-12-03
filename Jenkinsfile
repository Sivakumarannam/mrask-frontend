// CI/CD for the Expo web portfolio.
//
// Needs on the Jenkins side:
//   * Plugins: Pipeline, Docker Pipeline, Credentials Binding
//   * Credentials: "dockerhub" (username + password / access token)
//   * Create the job as a "Multibranch Pipeline" (the `when { branch 'main' }` conditions need it).
//
// Flow: type-check -> web export -> build image -> push (main only).

pipeline {
  agent any

  options {
    timestamps()
    disableConcurrentBuilds()
    buildDiscarder(logRotator(numToKeepStr: '20'))
    timeout(time: 30, unit: 'MINUTES')
  }

  parameters {
    string(name: 'DOCKERHUB_USER', defaultValue: 'sivakumarannam', description: 'Docker Hub account that owns the image')
    string(name: 'API_URL', defaultValue: 'https://mrask.onrender.com', description: 'Backend URL baked into the bundle')
  }

  environment {
    IMAGE = "${params.DOCKERHUB_USER}/mrask-frontend"
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
        script {
          env.TAG = "${env.BUILD_NUMBER}-${sh(script: 'git rev-parse --short HEAD', returnStdout: true).trim()}"
        }
      }
    }

    stage('Type check & web export') {
      agent { docker { image 'node:20-alpine' } }
      environment {
        HOME = "${env.WORKSPACE}"            // npm needs a writable home inside the container
        EXPO_PUBLIC_API_URL = "${params.API_URL}"
      }
      steps {
        sh '''
          npm ci
          npx tsc --noEmit
          npx expo export --platform web
        '''
      }
    }

    stage('Build image') {
      steps {
        sh 'docker build --build-arg EXPO_PUBLIC_API_URL="$API_URL" -t "$IMAGE:$TAG" -t "$IMAGE:latest" .'
      }
    }

    stage('Push image') {
      when { branch 'main' }
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub', usernameVariable: 'DH_USER', passwordVariable: 'DH_PASS')]) {
          sh 'echo "$DH_PASS" | docker login -u "$DH_USER" --password-stdin'
          sh 'docker push "$IMAGE:$TAG" && docker push "$IMAGE:latest"'
        }
      }
    }
  }

  post {
    always { sh 'docker logout || true' }
    success { echo "Pipeline finished: ${env.IMAGE}:${env.TAG}" }
    failure { echo 'Pipeline failed - check the stage logs above.' }
  }
}
