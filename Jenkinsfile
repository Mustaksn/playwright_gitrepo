pipeline {
    agent any

    environment {
        CI = 'true'
        DEMOBLAZE_BASE_URL = 'https://www.demoblaze.com'
    }

    stages {
        stage('Install dependencies and browsers') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'npm ci'
                        sh 'npx playwright install --with-deps'
                    } else {
                        bat 'npm ci'
                        bat 'npx playwright install'
                    }
                }
            }
        }

        stage('Run Playwright tests') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'demoblaze-login',
                        usernameVariable: 'DEMOBLAZE_USERNAME',
                        passwordVariable: 'DEMOBLAZE_PASSWORD'
                    )
                ]) {
                    script {
                        if (isUnix()) {
                            sh 'npm test'
                        } else {
                            bat 'npm test'
                        }
                    }
                }
            }
        }
    }

    post {
        always {
            script {
                try {
                    if (fileExists('allure-results')) {
                        if (isUnix()) {
                            sh 'npm run allure:generate'
                        } else {
                            bat 'npm run allure:generate'
                        }
                    }
                } finally {
                    archiveArtifacts(
                        artifacts: 'playwright-report/**,allure-results/**,allure-report/**,test-results/**',
                        allowEmptyArchive: true
                    )
                }
            }
        }
    }
}
