
pipeline {
    agent any

    environment {
        DEMOBLAZE_BASE_URL = 'https://www.demoblaze.com'
    }

    stages {

        stage('Checkout Code') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'node --version'
                bat 'npm --version'
                bat 'npm ci'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install'
            }
        }

        stage('Execute Playwright Tests') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'demoblaze-credentials',
                        usernameVariable: 'DEMOBLAZE_USERNAME',
                        passwordVariable: 'DEMOBLAZE_PASSWORD'
                    )
                ]) {
                    bat 'npm test'
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts(
                artifacts: 'playwright-report/**,allure-results/**,test-results/**',
                allowEmptyArchive: true
            )
        }

        success {
            echo 'Playwright automation execution successful!'
        }

        failure {
            echo 'Playwright automation execution failed. Check the console output.'
        }
    }
}
