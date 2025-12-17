pipeline {
    agent any
    
    environment {
        // Docker Compose file for Jenkins
        COMPOSE_FILE = 'docker-compose.jenkins.yml'
    }
    
    stages {
        stage('Checkout Code') {
            steps {
                echo 'Fetching code from GitHub...'
                // Git plugin will automatically checkout the code
                checkout scm
            }
        }
        
        stage('Stop Existing Containers') {
            steps {
                echo 'Stopping any existing containers...'
                script {
                    // Stop and remove existing containers
                    sh '''
                        docker-compose -f ${COMPOSE_FILE} down || true
                    '''
                }
            }
        }
        
        stage('Build and Deploy') {
            steps {
                echo 'Building and deploying containerized application...'
                script {
                    // Build and start containers using docker-compose
                    sh '''
                        docker-compose -f ${COMPOSE_FILE} up -d --build
                    '''
                }
            }
        }
        
        stage('Verify Deployment') {
            steps {
                echo 'Verifying containers are running...'
                script {
                    sh '''
                        docker-compose -f ${COMPOSE_FILE} ps
                    '''
                }
            }
        }
    }
    
    post {
        success {
            echo 'Pipeline executed successfully! ✅'
            echo 'Application is running on:'
            echo '  - Frontend: http://localhost:3001'
            echo '  - Backend: http://localhost:5001'
        }
        failure {
            echo 'Pipeline failed! ❌'
            echo 'Check the logs above for errors.'
        }
        always {
            echo 'Cleaning up workspace...'
            // Optional: Clean workspace
            // cleanWs()
        }
    }
}
