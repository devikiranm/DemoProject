pipeline {
    agent any

    options {
        timestamps()
        ansiColor('xterm')
    }

    triggers {
        // Uncomment to build automatically on each Git push if using a multibranch pipeline
        // pollSCM('H/5 * * * *')
    }

    environment {
        NODE_ENV = "test"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Set up Node.js') {
            steps {
                script {
                    // Adjust the Node version or tool name to match your Jenkins setup
                    // Example with NodeJS plugin:
                    // def nodeHome = tool name: 'node-lts', type: 'nodejs'
                    // env.PATH = "${nodeHome}/bin:${env.PATH}"
                }
                sh 'node -v || echo "Node is expected to be preinstalled on the Jenkins agent"'
                sh 'npm -v || echo "npm is expected to be preinstalled on the Jenkins agent"'
            }
        }

        stage('Install dependencies') {
            steps {
                sh 'npm ci || npm install'
            }
        }

        stage('Run API tests (Java / RestAssured)') {
            steps {
                dir('java-api-tests') {
                    sh 'mvn -B test'
                }
            }
        }

        stage('Run Pact tests') {
            steps {
                sh 'npm run test:pact:consumer'
                sh 'npm run test:pact:provider'
            }
        }

        stage('Build Docker image') {
            steps {
                sh 'docker build -t testproject:${BUILD_NUMBER} .'
            }
        }

        stage('Run e2e tests (headless)') {
            steps {
                script {
                    // Start the app server in the background
                    sh 'npm start & echo $! > server.pid'
                }
                // Give the server a little time to start before running tests
                sh 'sleep 5'
                // Run headless tests so they can run in CI without a visible browser
                sh 'npm run test:e2e:headless'
            }
            post {
                always {
                    script {
                        // Stop the background server if it is still running
                        sh 'if [ -f server.pid ]; then kill $(cat server.pid) || true; rm server.pid; fi'
                    }
                }
            }
        }

        stage('Generate Allure report') {
            steps {
                // Generate HTML report from Allure results produced by e2e tests
                sh 'npm run allure:report'
            }
        }
    }

    post {
        always {
            junit allowEmptyResults: true, testResults: 'output/**/*.xml'
            // Archive Allure results/report if present
            archiveArtifacts artifacts: 'output/allure-results/**', allowEmptyArchive: true
            archiveArtifacts artifacts: 'output/allure-report/**', allowEmptyArchive: true
        }
        success {
            echo 'Build and tests succeeded.'
        }
        failure {
            echo 'Build or tests failed. See logs above.'
        }
    }
}
