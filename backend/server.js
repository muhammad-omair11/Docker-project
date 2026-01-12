const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const devopsSkills = [
  {
    category: "Linux & OS",
    skills: ["Linux Basics", "File System", "Permissions", "Shell Scripting"]
  },
  {
    category: "Programming",
    skills: ["Python", "Bash", "Basic Java / Go", "YAML & JSON"]
  },
  {
    category: "Version Control",
    skills: ["Git", "GitHub", "GitLab"]
  },
  {
    category: "CI/CD",
    skills: ["Jenkins", "GitHub Actions", "GitLab CI"]
  },
  {
    category: "Containers",
    skills: ["Docker", "Docker Compose", "Container Networking"]
  },
  {
    category: "Orchestration",
    skills: ["Kubernetes", "Helm"]
  },
  {
    category: "Cloud",
    skills: ["AWS / Azure / GCP", "EC2", "S3", "IAM", "VPC"]
  },
  {
    category: "Monitoring",
    skills: ["Prometheus", "Grafana", "ELK Stack"]
  },
  {
    category: "Infrastructure as Code",
    skills: ["Terraform", "Ansible"]
  }
];

app.get("/api/skills", (req, res) => {
  res.json(devopsSkills);
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});

