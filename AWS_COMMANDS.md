# 🚀 AWS EC2 Quick Setup Commands

## 1. Connect to EC2
```bash
ssh -i your-key.pem ubuntu@your-ec2-public-ip
```

---

## 2. Install Docker
```bash
# Update system
sudo apt-get update
sudo apt-get upgrade -y

# Install Docker
sudo apt-get install -y docker.io

# Start Docker
sudo systemctl start docker
sudo systemctl enable docker

# Add user to docker group (no sudo needed)
sudo usermod -aG docker ubuntu

# Logout and login again for group changes
exit
# Then reconnect via SSH

# Verify Docker
docker --version
docker ps
```

---

## 3. Install Docker Compose
```bash
# Download latest version
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose

# Make executable
sudo chmod +x /usr/local/bin/docker-compose

# Create symlink (optional)
sudo ln -s /usr/local/bin/docker-compose /usr/bin/docker-compose

# Verify
docker-compose --version
```

---

## 4. Install Git
```bash
sudo apt-get install -y git
git --version
```

---

## 5. Clone/Upload Project

### Option A: Using Git
```bash
git clone https://github.com/your-username/contact-manager-devops.git
cd contact-manager-devops
```

### Option B: Using SCP (from local machine)
```bash
# From Windows PowerShell
scp -i your-key.pem -r "C:\Users\hp Probook\Desktop\DEVOPS ASSIGNMENTS" ubuntu@your-ec2-ip:~/contact-manager
```

---

## 6. Deploy with Docker Compose
```bash
cd ~/contact-manager

# Start containers
docker-compose up -d

# View logs
docker-compose logs -f

# Check running containers
docker ps

# Stop containers
docker-compose down

# Restart
docker-compose restart
```

---

## 7. Install Jenkins
```bash
# Install Java
sudo apt update
sudo apt install -y openjdk-11-jdk
java -version

# Add Jenkins repository
curl -fsSL https://pkg.jenkins.io/debian-stable/jenkins.io-2023.key | sudo tee /usr/share/keyrings/jenkins-keyring.asc > /dev/null

echo deb [signed-by=/usr/share/keyrings/jenkins-keyring.asc] https://pkg.jenkins.io/debian-stable binary/ | sudo tee /etc/apt/sources.list.d/jenkins.list > /dev/null

# Install Jenkins
sudo apt-get update
sudo apt-get install -y jenkins

# Start Jenkins
sudo systemctl start jenkins
sudo systemctl enable jenkins
sudo systemctl status jenkins

# Get initial password
sudo cat /var/lib/jenkins/secrets/initialAdminPassword
```

---

## 8. Configure Jenkins for Docker
```bash
# Add Jenkins to docker group
sudo usermod -aG docker jenkins

# Restart Jenkins
sudo systemctl restart jenkins

# Verify
sudo su - jenkins -s /bin/bash
docker ps
exit
```

---

## 9. Docker Hub Commands
```bash
# Login to Docker Hub
docker login
# Enter username and password

# Build image
docker build -t your-username/contact-manager-backend:latest ./backend

# Push image
docker push your-username/contact-manager-backend:latest

# Pull image
docker pull your-username/contact-manager-backend:latest
```

---

## 10. Useful Docker Commands
```bash
# List all containers (running and stopped)
docker ps -a

# List all images
docker images

# Remove container
docker rm container-id

# Remove image
docker rmi image-id

# View container logs
docker logs container-name

# Execute command in container
docker exec -it container-name sh

# Prune unused resources
docker system prune -a

# View Docker volumes
docker volume ls

# Inspect volume
docker volume inspect volume-name
```

---

## 11. Docker Compose Commands
```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs

# Follow logs
docker-compose logs -f

# View running services
docker-compose ps

# Restart services
docker-compose restart

# Rebuild and start
docker-compose up -d --build

# Stop and remove volumes
docker-compose down -v
```

---

## 12. Troubleshooting Commands
```bash
# Check if port is in use
sudo netstat -tulpn | grep :3000

# Kill process on port
sudo kill -9 $(sudo lsof -t -i:3000)

# Check disk space
df -h

# Check memory usage
free -h

# View system logs
sudo journalctl -u docker
sudo journalctl -u jenkins

# Restart Docker
sudo systemctl restart docker

# Check Docker status
sudo systemctl status docker
```

---

## 13. Security Group Ports to Open
```
SSH:        22
Frontend:   3000
Backend:    5000
Alt Front:  3001
Alt Back:   5001
Jenkins:    8080
MongoDB:    27017
HTTPS:      443
HTTP:       80
```

---

## 14. File Transfer Commands
```bash
# Copy from local to EC2
scp -i key.pem file.txt ubuntu@ec2-ip:~/

# Copy directory from local to EC2
scp -i key.pem -r folder/ ubuntu@ec2-ip:~/

# Copy from EC2 to local
scp -i key.pem ubuntu@ec2-ip:~/file.txt ./

# Using rsync (faster)
rsync -avz -e "ssh -i key.pem" folder/ ubuntu@ec2-ip:~/folder/
```

---

## 15. Git Commands
```bash
# Initialize repository
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Add remote
git remote add origin https://github.com/username/repo.git

# Push to GitHub
git push -u origin main

# Pull latest changes
git pull

# Check status
git status

# View commit history
git log
```

---

## 16. Quick Test Commands
```bash
# Test backend API
curl http://localhost:5000/api/contacts

# Test with public IP
curl http://your-ec2-ip:5000/api/contacts

# Test MongoDB
docker exec -it contact-manager-db mongo
# Then in mongo shell:
show dbs
use contact-manager
show collections
exit

# Check if Jenkins is running
curl http://localhost:8080
```

---

## 17. Cleanup Commands
```bash
# Stop all containers
docker stop $(docker ps -aq)

# Remove all containers
docker rm $(docker ps -aq)

# Remove all images
docker rmi $(docker images -q)

# Remove all volumes
docker volume rm $(docker volume ls -q)

# Complete cleanup
docker system prune -a --volumes
```

---

## Important Notes

1. **Always logout and login** after adding user to docker group
2. **Keep your .pem file safe** - don't share it
3. **Note your EC2 public IP** - it changes if you stop/start the instance
4. **Elastic IP** - consider using for permanent IP
5. **Backup your work** - commit to GitHub frequently
6. **Monitor costs** - use free tier wisely

---

## Quick Deploy Script
Save this as `deploy.sh` on EC2:
```bash
#!/bin/bash
cd ~/contact-manager
docker-compose down
git pull origin main
docker-compose up -d --build
docker-compose ps
```

Make executable: `chmod +x deploy.sh`
Run: `./deploy.sh`
