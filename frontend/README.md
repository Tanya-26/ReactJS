# Employee directory frontend

## Run the employee directory

The frontend uses the employee API in `nodejs/index1.js`. Start MongoDB first;
the backend connects to `mongodb://localhost:27017/empdb`.

In one terminal, start the backend:

```sh
cd nodejs
npm install
npm start
```

In a second terminal, start the frontend:

```sh
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`). Vite proxies
`/emp` requests to `http://localhost:3001`, where the backend exposes employee
list, create, update, and delete endpoints.
