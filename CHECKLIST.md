# 📋 Assignment Checklist

## Before Starting
- [ ] AWS Account created
- [ ] Docker Hub account created
- [ ] GitHub account created

---

## Part I: Containerized Deployment

### AWS EC2 Setup
- [ ] Launch EC2 instance (Ubuntu 22.04, t2.medium)
- [ ] Configure Security Groups (Ports: 22, 3000, 5000, 8080, 27017)
- [ ] Connect to EC2 via SSH
- [ ] Install Docker
- [ ] Install Docker Compose
- [ ] Verify installations

### Docker Hub
- [ ] Login to Docker Hub
- [ ] Create repository: `contact-manager-backend`
- [ ] Note your Docker Hub username

### Build and Deploy
- [ ] Upload project to EC2
- [ ] Build Docker images
  ```bash
  docker build -t your-username/contact-manager-backend:latest ./backend
  ```
- [ ] Push to Docker Hub
  ```bash
  docker push your-username/contact-manager-backend:latest
  ```
- [ ] Run docker-compose
  ```bash
  docker-compose up -d
  ```
- [ ] Verify containers running
  ```bash
  docker ps
  ```
- [ ] Test application at http://ec2-ip:3000
- [ ] Verify database persistence (stop/start containers)
- [ ] Take screenshots

---

## Part II: Jenkins CI/CD Pipeline

### Jenkins Setup
- [ ] Install Java on EC2
- [ ] Install Jenkins
- [ ] Access Jenkins (http://ec2-ip:8080)
- [ ] Get initial password
- [ ] Complete Jenkins setup wizard
- [ ] Install plugins:
  - [ ] Git Plugin
  - [ ] Pipeline Plugin
  - [ ] Docker Pipeline Plugin
  - [ ] GitHub Integration Plugin
- [ ] Add Jenkins to docker group
- [ ] Restart Jenkins

### GitHub Setup
- [ ] Create new GitHub repository: `contact-manager-devops`
- [ ] Initialize git in project folder
- [ ] Add all files to git
- [ ] Push to GitHub
  ```bash
  git init
  git add .
  git commit -m "Initial commit"
  git remote add origin https://github.com/your-username/contact-manager-devops.git
  git push -u origin main
  ```
- [ ] Add collaborator: qasimalik@gmail.com

### Jenkins Pipeline
- [ ] Create new Pipeline job in Jenkins
- [ ] Configure GitHub repository URL
- [ ] Set Script Path to `Jenkinsfile`
- [ ] Enable GitHub webhook trigger
- [ ] Save configuration

### GitHub Webhook
- [ ] Go to GitHub → Settings → Webhooks
- [ ] Add webhook with Jenkins URL
- [ ] Test webhook connection

### Testing
- [ ] Ensure Jenkins containers are DOWN initially
- [ ] Make a change in code
- [ ] Push to GitHub
- [ ] Verify Jenkins pipeline triggers automatically
- [ ] Check containers running on ports 3001, 5001
- [ ] Test application
- [ ] Take screenshots

---

## Screenshots Needed

### Part I (8+ screenshots)
1. [ ] EC2 instance dashboard
2. [ ] Security group configuration
3. [ ] SSH terminal connected to EC2
4. [ ] Docker installation verification
5. [ ] Dockerfile content (backend)
6. [ ] docker-compose.yml content
7. [ ] Docker build output
8. [ ] Docker Hub repository with pushed image
9. [ ] docker ps (running containers)
10. [ ] docker volume ls (persistent volume)
11. [ ] Application running in browser
12. [ ] Add/Edit/Delete contact working
13. [ ] Data persistence test

### Part II (11+ screenshots)
14. [ ] Jenkins installation
15. [ ] Jenkins dashboard
16. [ ] Installed plugins page
17. [ ] Pipeline job configuration
18. [ ] Jenkinsfile content
19. [ ] docker-compose.jenkins.yml content
20. [ ] GitHub repository page
21. [ ] Collaborator added (qasimalik@gmail.com)
22. [ ] GitHub webhook configuration
23. [ ] Jenkins build triggered by push
24. [ ] Console output showing success
25. [ ] docker ps (Jenkins containers on different ports)
26. [ ] Application running on port 3001

---

## Document Preparation

### Report Structure
- [ ] Title page with student info
- [ ] Table of contents
- [ ] Application overview
- [ ] Part I: Step-by-step with screenshots
- [ ] Part I: Include Dockerfile and docker-compose.yml
- [ ] Part II: Step-by-step with screenshots
- [ ] Part II: Include Jenkinsfile and docker-compose.jenkins.yml
- [ ] Testing section
- [ ] Conclusion
- [ ] References (if any)

### Files to Include in Report
- [ ] Dockerfile (backend)
- [ ] docker-compose.yml (Part I)
- [ ] docker-compose.jenkins.yml (Part II)
- [ ] Jenkinsfile

---

## Submission

### Google Form
- [ ] Fill out Google Form: https://forms.gle/ubA9DRzQSudr2qhY6
- [ ] Provide GitHub repository URL
- [ ] Provide Docker Hub URL
- [ ] Provide EC2 public URL (if running)

### Report Submission
- [ ] Convert to PDF
- [ ] Check all screenshots are clear
- [ ] Verify all code snippets are readable
- [ ] Submit on designated platform

---

## Important URLs to Record

```
GitHub Repository: https://github.com/_______________/contact-manager-devops
Docker Hub: https://hub.docker.com/r/_______________/contact-manager-backend
EC2 Public IP: _______________
Frontend (Part I): http://_______________:3000
Backend (Part I): http://_______________:5000
Jenkins Dashboard: http://_______________:8080
Frontend (Part II): http://_______________:3001
Backend (Part II): http://_______________:5001
```

---

## Troubleshooting

### Common Issues
- **Docker permission denied:** `sudo usermod -aG docker $USER` then logout/login
- **Port already in use:** Stop conflicting services or change ports
- **Jenkins can't access Docker:** `sudo usermod -aG docker jenkins` and restart Jenkins
- **Webhook not triggering:** Check Jenkins URL is publicly accessible
- **Containers exiting:** Check logs with `docker-compose logs`

---

## Final Checklist Before Submission
- [ ] Part I containers running successfully
- [ ] Part II containers initially DOWN (as required)
- [ ] Can trigger Jenkins pipeline with GitHub push
- [ ] All screenshots taken and organized
- [ ] Report completed with all sections
- [ ] All code files included in report
- [ ] Google form submitted
- [ ] Instructor added as collaborator on GitHub
- [ ] Report submitted

---

**Good Luck! 🚀**
