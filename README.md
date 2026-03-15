# CIA-FRONTEND-TODO 🚀
**Capstone Project: Cloud Infrastructure and Automation**

This repository contains a minimalist **Next.js** frontend styled with **Tailwind CSS**. It is containerized and deployed via **GitHub Actions** and **Ansible** to a dedicated **AWS EC2** instance.

---

## 🛠 Tech Stack
* **Framework:** Next.js (App Router)
* **Styling:** Tailwind CSS
* **Containerization:** Docker (Optimized for Next.js)
* **CI/CD:** GitHub Actions
* **Configuration Management:** Ansible.
* **Cloud Hosting:** AWS EC2 (Ubuntu 22.04 LTS)

---

## 🏃 Local Development (No Docker)
1. **Clone the Repository:**
   ```bash
   git clone https://github.com/jamesadewara/cia-frontend-todo-app.git
   cd CIA-FRONTEND-TODO
   ```
   make sure you fork this repo as well when we are done and tweak some things to make it yours

2. **Install Dependencies:**
```bash
npm install --legacy-peer-deps
```


3. **Environment Variables:**
Create a `.env` file:
`NEXT_PUBLIC_BACKEND_URL=http://<BACKEND_EC2_IP>:8000/api/`
4. **Run Dev Server:**
```bash
npm run dev
```


Open [http://localhost:3000](https://www.google.com/search?q=http://localhost:3000) to view the result.

---

## 🐳 Docker Production Setup

To run the production-ready container locally:

```bash
sudo docker compose up --build
```

The app will be served at `http://localhost:3000`.

---

## 🚀 CI/CD & Automation

This project implements a professional automation workflow for static and server-side rendered content.

### 1. GitHub Actions (The Orchestrator)

On every push to the `main` or `staging` branch, the workflow:

* Builds the Next.js Docker image.
* Injects the `NEXT_PUBLIC_BACKEND_URL` build-time variable.
* Pushes the image to **Docker Hub**.
* Triggers the **Ansible Playbook** for remote deployment.

### 2. Ansible (The Deployer)

Using the `inventory.ini` configuration, Ansible connects to the Frontend EC2 to:

* Synchronize the `docker-compose.yml`.
* Pull the latest Next.js image from Docker Hub.
* Restart the service containerized on Port 3000 (or Port 80 via proxy).

---

## 📂 Project Structure

* `/app`: Next.js App Router (Pages, Components, Styles).
* `/ansible`: `inventory.ini` (includes private key path and Python interpreter) and `deploy.yml`.
* `/.github/workflows`: Deployment pipelines for CI/CD.
* `Dockerfile`: Optimized multi-stage build for Next.js production.
* `docker-compose.yml`: Orchestration for the frontend service.

---

## 📝 Deliverables

* [x] Dockerfile (Optimized for Next.js).
* [x] Next.js UI with Search and CRUD functionality.
* [x] GitHub Actions workflow for automatic builds.
* [x] Ansible automation for seamless EC2 updates.
