# Multi-Server Website Deployment with Ansible

Deploy a website to multiple AWS EC2 servers with a single command using Ansible.

## Overview
An Ansible controller (EC2) manages two web servers (ServerA and ServerB) over SSH. One playbook installs Nginx, starts the service, and deploys the website to both servers at once. No agent needs to be installed on the servers.

## Architecture
```
Ansible Controller (EC2)
        |  SSH
        |---> ServerA (EC2) - Nginx + website
        |---> ServerB (EC2) - Nginx + website
```

## Tech Stack
Ansible, AWS EC2 (Ubuntu), Nginx, Git and GitHub

## Project Structure
| File | Purpose |
|------|---------|
| `ansible.cfg` | Default settings: inventory path, remote user, privilege escalation |
| `inventory.ini` | List of managed servers (ServerA, ServerB) |
| `playbook.yml` | Installs Nginx, starts the service, copies the website |
| `index.html` | The website deployed to both servers |

## What the Playbook Does
1. Installs Nginx (`apt`, with cache update)
2. Starts and enables the Nginx service
3. Copies `index.html` to the web root with the right owner and permissions

## How to Run
1. Launch 3 EC2 instances: 1 controller, 2 managed servers
2. Install Ansible on the controller
3. Set up SSH key access from the controller to both servers
4. Clone this repo on the controller:
   ```bash
   git clone https://github.com/Adinan01/ansible-playbook.git
   cd ansible-playbook
   ```
5. Update `inventory.ini` with your servers' IPs
6. Test connectivity:
   ```bash
   ansible all -i inventory.ini -m ping
   ```
7. Run the playbook:
   ```bash
   ansible-playbook playbook.yml
   ```
8. Open each server's public IP in a browser to see the site

## Key Learnings
- Ansible is agentless and works over SSH
- One controller can configure many servers consistently
- Playbooks are idempotent: running them again changes nothing if the state is already correct

## Author
Muhammad Adhinan
[GitHub](https://github.com/Adinan01) | [LinkedIn](https://www.linkedin.com/in/muhammad-adhinan-5107283aa/)
