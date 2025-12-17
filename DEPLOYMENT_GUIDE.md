# Contact Manager - DevOps Assignment Documentation

**Student Name:** [Your Name]  
**Registration Number:** [Your Reg#]  
**Course:** CSC483 – Topics in Computer Science II (DevOps)  
**Instructor:** Qasim Malik

---

## Table of Contents
1. [Application Overview](#application-overview)
2. [Part I: Containerized Deployment](#part-i-containerized-deployment)
3. [Part II: Jenkins CI/CD Pipeline](#part-ii-jenkins-cicd-pipeline)
4. [Testing Instructions](#testing-instructions)
5. [Screenshots](#screenshots)

---

## Application Overview

### Description
**Contact Manager** is a full-stack MERN (MongoDB, Express, React, Node.js) web application that allows users to manage their contacts with complete CRUD operations.

### Features
- Add new contacts with name, phone, email, and tags
- View all contacts in a grid layout
- Search contacts by name
- Edit existing contacts
- Delete contacts with confirmation
- Categorize contacts (Friend, Family, Work, Other)

### Technology Stack
- **Frontend:** React.js
- **Backend:** Node.js + Express.js
- **Database:** MongoDB
- **Containerization:** Docker & Docker Compose
- **CI/CD:** Jenkins

---

## Part I: Containerized Deployment

### Step 1: Install Docker on AWS EC2

1. **Launch EC2 Instance:**
   - Go to AWS Console → EC2 Dashboard
   - Click "Launch Instance"
   - Choose Ubuntu Server 22.04 LTS (Free Tier)
   - Instance Type: t2.medium (recommended for Docker)
   - Configure Security Group:
     - SSH (Port 22)
     - Custom TCP (Port 3000) - Frontend
     - Custom TCP (Port 5000) - Backend
     - Custom TCP (Port 27017) - MongoDB

2. **Connect to EC2:**
   ```bash
   ssh -i your-key.pem ubuntu@your-ec2-public-ip
   ```

3. **Install Docker:**
   ```bash
   # Update packages
   sudo apt-get update
   
   # Install Docker
   sudo apt-get install -y docker.io
   
   # Start Docker service
   sudo systemctl start docker
   sudo systemctl enable docker
   
   # Add user to docker group
   sudo usermod -aG docker ubuntu
   
   # Verify installation
   docker --version
   ```

4. **Install Docker Compose:**
   ```bash
   # Download Docker Compose
   sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
   
   # Make it executable
   sudo chmod +x /usr/local/bin/docker-compose
   
   # Verify installation
   docker-compose --version
   ```

### Step 2: Create Docker Hub Repository

1. Go to https://hub.docker.com/
2. Sign up / Login
3. Click "Create Repository"
4. Repository Name: `contact-manager-backend`
5. Set to Public
6. Click "Create"

### Step 3: Build and Push Docker Images

1. **Login to Docker Hub:**
   ```bash
   docker login
   # Enter your Docker Hub username and password
   ```

2. **Build Backend Image:**
   ```bash
   cd ~/contact-manager/backend
   docker build -t your-dockerhub-username/contact-manager-backend:latest .
   ```

3. **Push to Docker Hub:**
   ```bash
   docker push your-dockerhub-username/contact-manager-backend:latest
   ```

4. **Build Frontend Image (Optional):**
   ```bash
   cd ~/contact-manager/frontend
   docker build -t your-dockerhub-username/contact-manager-frontend:latest .
   docker push your-dockerhub-username/contact-manager-frontend:latest
   ```

### Step 4: Deploy with Docker Compose

1. **Upload Project to EC2:**
   ```bash
   # From your local machine
   scp -i your-key.pem -r "C:\Users\hp Probook\Desktop\DEVOPS ASSIGNMENTS" ubuntu@your-ec2-ip:~/contact-manager
   ```

2. **Run Docker Compose:**
   ```bash
   cd ~/contact-manager
   docker-compose up -d
   ```

3. **Verify Containers:**
   ```bash
   docker-compose ps
   docker-compose logs
   ```

4. **Access Application:**
   - Frontend: `http://your-ec2-public-ip:3000`
   - Backend API: `http://your-ec2-public-ip:5000/api/contacts`

### Files Created for Part I

#### Dockerfile (Backend)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

#### docker-compose.yml
```yaml
version: '3.8'
services:
  mongodb:
    image: mongo:latest
    volumes:
      - mongodb_data:/data/db  # Persistent volume
  backend:
    build: ./backend
    depends_on:
      - mongodb
  frontend:
    build: ./frontend
    depends_on:
      - backend
volumes:
  mongodb_data:  # Named volume for persistence
```

---

## Part II: Jenkins CI/CD Pipeline

### Step 1: Install Jenkins on EC2

1. **Install Java:**
   ```bash
   sudo apt update
   sudo apt install -y openjdk-11-jdk
   java -version
   ```

2. **Install Jenkins:**
   ```bash
   # Add Jenkins repository key
   curl -fsSL https://pkg.jenkins.io/debian-stable/jenkins.io-2023.key | sudo tee /usr/share/keyrings/jenkins-keyring.asc > /dev/null
   
   # Add Jenkins repository
   echo deb [signed-by=/usr/share/keyrings/jenkins-keyring.asc] https://pkg.jenkins.io/debian-stable binary/ | sudo tee /etc/apt/sources.list.d/jenkins.list > /dev/null
   
   # Update and install Jenkins
   sudo apt-get update
   sudo apt-get install -y jenkins
   
   # Start Jenkins
   sudo systemctl start jenkins
   sudo systemctl enable jenkins
   ```

3. **Configure Security Group:**
   - Add Custom TCP Rule for Port 8080 (Jenkins)

4. **Access Jenkins:**
   - Open: `http://your-ec2-public-ip:8080`
   - Get initial password:
     ```bash
     sudo cat /var/lib/jenkins/secrets/initialAdminPassword
     ```

5. **Setup Jenkins:**
   - Install suggested plugins
   - Create admin user
   - Configure Jenkins URL

### Step 2: Install Required Plugins

1. Go to "Manage Jenkins" → "Manage Plugins"
2. Install:
   - Git Plugin
   - Pipeline Plugin
   - Docker Pipeline Plugin
   - GitHub Integration Plugin

### Step 3: Configure Docker Access for Jenkins

```bash
# Add Jenkins user to docker group
sudo usermod -aG docker jenkins

# Restart Jenkins
sudo systemctl restart jenkins
```

### Step 4: Create GitHub Repository

1. Go to https://github.com
2. Create new repository: `contact-manager-devops`
3. Set to Public
4. **Push code to GitHub:**
   ```bash
   cd "C:\Users\hp Probook\Desktop\DEVOPS ASSIGNMENTS"
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/your-username/contact-manager-devops.git
   git push -u origin main
   ```

5. **Add Collaborator:**
   - Go to Repository → Settings → Collaborators
   - Add: qasimalik@gmail.com

### Step 5: Create Jenkins Pipeline

1. **New Item:**
   - Click "New Item"
   - Name: `Contact-Manager-Pipeline`
   - Select "Pipeline"
   - Click OK

2. **Configure Pipeline:**
   - **General:**
     - Description: "CI/CD Pipeline for Contact Manager"
   
   - **Build Triggers:**
     - ✅ GitHub hook trigger for GITScm polling
   
   - **Pipeline:**
     - Definition: Pipeline script from SCM
     - SCM: Git
     - Repository URL: `https://github.com/your-username/contact-manager-devops.git`
     - Branch: `*/main`
     - Script Path: `Jenkinsfile`

3. **Save**

### Step 6: Configure GitHub Webhook

1. Go to GitHub Repository → Settings → Webhooks
2. Click "Add webhook"
3. Payload URL: `http://your-ec2-public-ip:8080/github-webhook/`
4. Content type: `application/json`
5. Select: "Just the push event"
6. Click "Add webhook"

### Step 7: Test Pipeline

1. **Trigger Manually:**
   - Go to Jenkins Pipeline
   - Click "Build Now"
   - Watch Console Output

2. **Trigger via GitHub Push:**
   ```bash
   # Make a small change
   echo "# Testing Jenkins" >> README.md
   git add .
   git commit -m "Test Jenkins trigger"
   git push
   ```

3. **Verify:**
   - Jenkins should automatically start building
   - Check containers are running:
     ```bash
     docker ps
     ```
   - Access application:
     - Frontend: `http://your-ec2-public-ip:3001`
     - Backend: `http://your-ec2-public-ip:5001`

### Files Created for Part II

#### docker-compose.jenkins.yml
```yaml
version: '3.8'
services:
  mongodb-jenkins:
    image: mongo:latest
    ports:
      - "27018:27017"  # Different port
    volumes:
      - mongodb_jenkins_data:/data/db  # Persistent volume
  
  backend-jenkins:
    image: node:18-alpine
    volumes:
      - ./backend:/app  # Volume mount for code
    ports:
      - "5001:5000"  # Different port
  
  frontend-jenkins:
    image: node:18-alpine
    volumes:
      - ./frontend:/app  # Volume mount for code
    ports:
      - "3001:3000"  # Different port
```

#### Jenkinsfile
```groovy
pipeline {
    agent any
    stages {
        stage('Checkout Code') {
            steps {
                checkout scm
            }
        }
        stage('Stop Existing Containers') {
            steps {
                sh 'docker-compose -f docker-compose.jenkins.yml down || true'
            }
        }
        stage('Build and Deploy') {
            steps {
                sh 'docker-compose -f docker-compose.jenkins.yml up -d'
            }
        }
    }
}
```

---

## Testing Instructions

### Part I Testing
1. Access frontend: `http://your-ec2-ip:3000`
2. Add a contact
3. Edit the contact
4. Delete the contact
5. Verify data persists after restart:
   ```bash
   docker-compose down
   docker-compose up -d
   # Data should still be there
   ```

### Part II Testing
1. **Initial State:** Jenkins containers should be DOWN
2. **Trigger Pipeline:**
   - Push to GitHub
   - Jenkins automatically builds
3. **Verify:**
   - Containers running on ports 3001, 5001
   - Application accessible

---

## Screenshots

### Part I Screenshots
1. EC2 Instance Running
2. Docker Images Built
3. Docker Hub Repository with Pushed Image
4. docker-compose.yml file
5. Dockerfile content
6. Running Containers (`docker ps`)
7. Application Running (Frontend)
8. MongoDB Volume (`docker volume ls`)

### Part II Screenshots
9. Jenkins Dashboard
10. Installed Plugins
11. Pipeline Configuration
12. GitHub Webhook Configuration
13. Jenkinsfile content
14. docker-compose.jenkins.yml file
15. Pipeline Build Success
16. Console Output
17. Running Jenkins Containers (different ports)
18. Application Running on Port 3001
19. GitHub Repository with Collaborator

---

## Important URLs

**Part I:**
- Docker Hub: https://hub.docker.com/r/your-username/contact-manager-backend
- EC2 Application: http://your-ec2-ip:3000

**Part II:**
- GitHub Repository: https://github.com/your-username/contact-manager-devops
- Jenkins Dashboard: http://your-ec2-ip:8080
- Jenkins Application: http://your-ec2-ip:3001

---

## Conclusion

This project successfully demonstrates:
✅ Containerization using Docker  
✅ Multi-container deployment with Docker Compose  
✅ Persistent data storage using Docker volumes  
✅ CI/CD automation using Jenkins  
✅ Integration of Git, Docker, and Jenkins  
✅ Automated build pipeline triggered by GitHub push  

---

**Submission Date:** [Date]  
**GitHub Repository:** [Your GitHub URL]  
**Docker Hub Repository:** [Your Docker Hub URL]
