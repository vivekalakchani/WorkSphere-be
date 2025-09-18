# **WorkSphere – Backend Infrastructure for Smarter Hiring**

**WorkSphere** is the robust backend engine powering seamless job discovery, intelligent candidate matching, and efficient hiring workflows. Designed for scalability and performance, WorkSphere handles everything from job postings and applicant tracking to user authentication, real-time notifications, and analytics.

Whether you're building a job board, recruitment platform, or internal hiring tool, WorkSphere provides the infrastructure to connect employers with top talent—faster and smarter.

#### 🔧 **Key Features:**

- **Job & Company Management**: Create, update, and categorize job listings with advanced filtering.
- **Candidate Profiles**: Store, manage, and match candidate data intelligently.
- **Application Tracking System (ATS)**: Keep track of application stages, notes, and hiring pipelines.
- **Authentication & Roles**: Secure login, role-based access for admins, recruiters, and candidates.
- **Real-time Notifications**: Email and in-app alerts for new jobs, applications, or messages.
- **Search & Match Engine**: Full-text search and AI-driven job-candidate recommendations.
- **Analytics Dashboard**: Track hiring metrics, job performance, and user engagement.

Built with scalability in mind, WorkSphere integrates easily with frontend frameworks, third-party APIs, and custom admin panels.

## 📚 Table of Contents

- [**WorkSphere – Backend Infrastructure for Smarter Hiring**](#worksphere--backend-infrastructure-for-smarter-hiring) - [🔧 **Key Features:**](#-key-features)
  - [📚 Table of Contents](#-table-of-contents)
  - [🚀 Getting Started](#-getting-started)
    - [⚙️ Installation](#️-installation)
  - [🛠️ Usage](#️-usage)
    - [Running in Development](#running-in-development)
    - [Building for Production](#building-for-production)
  - [📡 API Endpoints](#-api-endpoints)
    - [course Endpoints](#course-endpoints)
    - [Register course Endpoints](#register-course-endpoints)
  - [📁 Project Structure](#-project-structure)
  - [🔧 Environment Variables](#-environment-variables)
  - [🤝 Contributing](#-contributing)
  - [📜 License](#-license)

## 🚀 Getting Started

Follow the instructions below to get the project up and running on your local machine.

###📋 Prerequisites
Ensure you have the following installed:

- 🌐 Node.js (v20.x or later)
- 📦 npm (v6.x or later) or Yarn (v1.x or later)
- 🗄️ Mongodb

### ⚙️ Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/WorkSphere-be.git
   cd WorkSphere-be
   ```

2. Install the dependencies:

   ```bash
   npm install
   # or
   yarn install
   ```

3. Set up the environment variables:

   Create a `.env` file in the root directory and add the necessary environment variables as shown in the [Environment Variables](#environment-variables) section.

4. Start the development server:

   ```bash
   npm run dev
   # or
   yarn dev
   ```

## 🛠️ Usage

### Running in Development

To run the project in development mode with hot reloading:

```bash
npm run dev
# or
yarn dev
```

### Building for Production

To build the project for production:

```bash
npm run build
# or
yarn build
```

To start the production server:

```bash
npm start
# or
yarn start
```

## 📡 API Endpoints

### course Endpoints

- **Create course**

  ```http
  POST /courses
  ```

- **Get courses**

  ```http
  GET /courses
  ```

- **Update course**

  ```http
  PUT /courses/:courseId
  ```

- **Delete course**

  ```http
  DELETE /courses/:courseId
  ```

### Register course Endpoints

- **Create Register course**

  ```http
  POST /registercourses/:courseId
  ```

- **Get Register course**

  ```http
  GET /registercourses
  ```

- **Delete Register course**

  ```http
  DELETE /registercourses/:courseId
  ```

## 📁 Project Structure

```plaintext
WorkSphere-be/

WorkSphere-be/
├── src/
│   ├── api/
│   │   ├── router.js
│   │   ├── common/
│   │   │   ├── auth/
│   │   │   ├── config/
│   │   │   └── utils/
│   │   └── v1/
│   │       ├── course/
│   │       └── registercourse/
│   ├── OpenApi.yml
│   ├── app.ts
│   └── server.ts
├── .env
├── resources/
├── package.json
└── README.md


```

## 🔧 Environment Variables

The project uses the following environment variables:

```plaintext
#local
FRONTEND_DOMAIN=http://localhost:3000
NODE_ENV=development
PORT=3001
MONGODB_URL=mongodb://localhost:27017/WorkSphere

#email server
SOURCE=no-reply@WorkSphere.com
COMPANY_EMAIL =info@WorkSphere.com

# itisid company connection
API_URL=https://api.itisid.com
VERIFICATION_LINK=https://www.app.itisid.com/form/EID_38/4b1bb2f8515cd6404c7fc83b6d2d80f7
EMAIL=miloxe@polkaroad.net
PASSWORD=Test@123
Email_LIST=50
```

Ensure these are set in your `.env` file before starting the project.

## 🤝 Contributing

If you'd like to contribute, please fork the repository and use a feature branch. Pull requests are warmly welcome.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a pull request

## 📜 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
