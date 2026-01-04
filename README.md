# How to Run the Project

## 1. Backend

1. Open a terminal and navigate to the backend folder:

```sh
cd backend
```

2. Install dependencies:

```sh
npm install
```

3. Start the server:

```sh
node server.js
```

## 2. Frontend

1. Open a new terminal and navigate to the frontend folder:

```sh
 cd frontend
```

2. Install dependencies:

```sh
npm install
```

3. Create environment files in the `frontend` folder root:

- `.env.development` - with content:

```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:3000
```

- `.env.production` - with content:

```env
NEXT_PUBLIC_API_BASE_URL=https://employee-services-be.onrender.com
```

4. Start local web server:

```sh
npm run dev
```

5. Alternatively, run the production build:

```sh
npm run build
```

```sh
npm run start
```

> **Note:** The production build will use the production backend URL from `.env.production`. Also, the deployed version uses free backend hosting, so the first response might be delayed.

#### Live Demo

- https://employees-services.netlify.app/

#### Repo

- https://github.com/bekarshekiladze/employee-services

