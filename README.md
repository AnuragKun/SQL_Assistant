<div align="center">
  <img src="https://img.icons8.com/color/96/000000/postgreesql.png" alt="PostgreSQL Logo"/>
  <h1>AI SQL Assistant</h1>
  <p>A full-stack, AI-powered database assistant that translates natural language into secure, executable SQL queries.</p>

  [![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5.15-brightgreen.svg?logo=spring)](https://spring.io/projects/spring-boot)
  [![Spring AI](https://img.shields.io/badge/Spring%20AI-1.1.7-6DB33F.svg)](https://spring.io/projects/spring-ai)
  [![React](https://img.shields.io/badge/React-18.x-61DAFB.svg?logo=react)](https://reactjs.org/)
  [![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED.svg?logo=docker)](https://www.docker.com/)
</div>

<br />

## 🌟 Overview

The **AI SQL Assistant** bridges the gap between complex database schemas and non-technical users. By leveraging **Google Gemini**, users can ask plain English questions about their data. The application securely extracts the database schema, generates the appropriate `SELECT` statement, validates it against destructive operations, executes it, and returns the data alongside a human-readable insight.

## ✨ Features

- **Natural Language to SQL**: Ask questions in plain English and get data back instantly.
- **Contextual Memory**: The AI remembers previous questions in your session (e.g., "Show me the top 5 customers", followed by "Filter that by city").
- **Security First**: An aggressive query validator blocks `DROP`, `DELETE`, `UPDATE`, and `INSERT` commands to protect your database.
- **Dynamic Data Visualization**: A responsive React frontend dynamically generates tables based on whatever columns the query returns.
- **Data Interpretation**: The AI provides a 1-2 sentence human-readable insight explaining the raw data results.
- **CSV Export**: Download your generated query results directly to your machine.
- **Stateless Session Management**: Connection credentials and schemas are mapped to unique session IDs using a thread-safe `ConcurrentHashMap`.

## 🏗 Architecture & Tech Stack

### Backend
- **Java 21 & Spring Boot 3**: Core API framework.
- **Spring AI**: Orchestrates calls to the Google Gemini LLM, managing prompts and conversational memory.
- **PostgreSQL JDBC**: Establishes dynamic, on-the-fly connections to user-provided databases.
- **Swagger / OpenAPI**: Auto-generated API documentation.

### Frontend
- **React & Vite**: Blazing fast frontend rendering.
- **CSS Glassmorphism**: Premium, custom-built dark theme UI with smooth staggered animations.
- **Lucide Icons**: Clean, modern iconography.

### DevOps
- **Docker & Docker Compose**: Multi-stage builds for both the Spring Boot `.jar` and the React static assets (served via NGINX).

---

## 🚀 Getting Started

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop) installed and running.
- A running PostgreSQL database (if you don't have one, the app works with any accessible PostgreSQL URL).

### Quick Start (Docker)

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/sqlassistant.git
   cd sqlassistant
   ```

2. Add your Gemini API Key:
   Open `src/main/resources/application.properties` and ensure your `spring.ai.google.genai.api-key` is set.

3. Spin up the containers:
   ```bash
   docker-compose up --build
   ```

4. **Access the Application**:
   - Frontend Dashboard: [http://localhost:5173](http://localhost:5173)
   - Swagger API Docs: [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)

> **Note for Docker Users:** When entering your database URL in the frontend, if your database is running on your host machine, use `jdbc:postgresql://host.docker.internal:5432/postgres` instead of `localhost`.

---

## 📸 Screenshots

*(Add screenshots of your application here)*

<details>
<summary>Click to see Dashboard UI</summary>

*(Replace this text with an image link, e.g., `![Dashboard](link.png)`)*

</details>

---

## 🛡 Security Considerations
This application is designed as a read-only assistant. 
1. The `QueryValidator` regex strictly prevents `CREATE`, `DROP`, `UPDATE`, `INSERT`, `DELETE`, and `ALTER` keywords.
2. It is highly recommended that the credentials provided in the Connection Modal belong to a PostgreSQL user with strict **Read-Only** privileges.

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! 

## 📝 License
This project is licensed under the MIT License.
