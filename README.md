# Automated Nginx Website Deployment with Ansible on AWS EC2

Deploying a website to multiple AWS EC2 servers at once using Ansible from a single controller node.

## Overview
An Ansible controller (EC2) connects over SSH to two managed servers (ServerA and ServerB). One playbook installs Nginx and deploys the website to both servers with a single command.

## Architecture
```
Ansible Controller (EC2)
        |-- ServerA (172.31.8.76)
        |-- ServerB (172.31.8.88)
```

## Tech Stack
- Ansible
- AWS EC2 (Ubuntu)
- Nginx
- Git and GitHub
- HTML and CSS

## Project Structure
| File | Purpose |
|------|---------|
| `ansible.cfg` | Default settings: inventory path, remote user, privilege escalation |
| `inventory.ini` | List of managed hosts (ServerA, ServerB) |
| `playbook.yml` | Installs Nginx, starts the service, copies the website |
| `index.html` | The website deployed to both servers |

## What the Playbook Does
1. Installs Nginx using the apt module
2. Starts and enables the Nginx service
3. Copies `index.html` to the web root with the right owner and permissions

## How to Run
```bash
# Clone the repository
git clone https://github.com/Adinan01/ansible-playbook.git
cd ansible-playbook

# Test connectivity to all servers
ansible all -i inventory.ini -m ping

# Run the playbook
ansible-playbook playbook.yml
```
Then open the public IP of ServerA or ServerB in a browser to see the website.

## Screenshots
Add your screenshots here:
- Ansible ping output (SUCCESS / pong)
- Playbook run with PLAY RECAP
- Website running on ServerA and ServerB

## Key Learnings
- Agentless configuration management over SSH
- Writing inventory files and idempotent playbooks
- Privilege escalation with `become`
- Managing multiple servers from one controller

## Author
**Muhammad Adhinan**, Aspiring DevOps Engineer
[LinkedIn](https://www.linkedin.com/in/muhammad-adhinan-5107283aa/) | [GitHub](https://github.com/Adinan01)
