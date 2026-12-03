pipeline {
  agent any
  options { timestamps(); timeout(time: 60, unit: 'MINUTES') }
  triggers {
    cron('TZ=Africa/Johannesburg\n0 8,12,16 * * *')
    pollSCM('H/5 * * * *')
  }
  stages {
    stage('Build test image') {
      steps {
        script {
          if (isUnix()) {
            sh 'docker compose -f infrastructure/docker/docker-compose.yml build aegis-runner'
          } else {
            bat 'docker compose -f infrastructure/docker/docker-compose.yml build aegis-runner'
          }
        }
      }
    }
    stage('Quality checks') {
      steps {
        script {
          if (isUnix()) {
            sh 'docker compose -f infrastructure/docker/docker-compose.yml run --rm --no-deps aegis-runner npm run lint'
            sh 'docker compose -f infrastructure/docker/docker-compose.yml run --rm --no-deps aegis-runner npm run unit'
          } else {
            bat 'docker compose -f infrastructure/docker/docker-compose.yml run --rm --no-deps aegis-runner npm run lint'
            bat 'docker compose -f infrastructure/docker/docker-compose.yml run --rm --no-deps aegis-runner npm run unit'
          }
        }
      }
    }
    stage('Regression tests (@regression)') {
      steps {
        dir('allure-results') {
          deleteDir()
        }
        script {
          if (isUnix()) {
            sh 'mkdir -p allure-results'
          } else {
            bat 'if not exist allure-results mkdir allure-results'
          }
        }
        withCredentials([usernamePassword(
          credentialsId: 'f3ea952a-78dc-4ef2-ae6f-b28f4674cb8f',
          usernameVariable: 'TEST_USER_EMAIL',
          passwordVariable: 'TEST_USER_PASSWORD'
        )]) {
          script {
            if (isUnix()) {
              sh 'docker compose -f infrastructure/docker/docker-compose.yml run --rm aegis-runner npm run test:regression'
            } else {
              bat 'docker compose -f infrastructure/docker/docker-compose.yml run --rm aegis-runner npm run test:regression'
            }
          }
        }
      }
    }
  }
  post {
    always {
      archiveArtifacts artifacts: 'allure-results/**,logs/**', allowEmptyArchive: true
      allure([
        includeProperties: false,
        reportBuildPolicy: 'ALWAYS',
        results: [[path: 'allure-results']]
      ])
    }
  }
}
