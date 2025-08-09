# Digital Supply‑Chain Maturity Assessment Tool

This repository contains a simple web application that assesses an organization's digital supply‑chain maturity across five key dimensions: Strategy & Leadership, Process & Integration, Data & Analytics, Technology & Infrastructure, and Workforce & Organization.  The assessment is based on multiple‑choice questions and a free‑text field.  After submitting the assessment, the application computes dimension scores, an overall maturity index and a quadrant classification.  It also provides basic recommendations.  A radar chart visualizes the relative scores across dimensions.

## Features

* **User‑friendly form** for entering personal details and answering a set of questions for each dimension.
* **Client‑side validation** of required fields and email format.
* **Back‑end API** implemented in Node.js with Express to process assessment submissions, compute scores and return results.
* **Radar chart** (powered by Chart.js) to visualize maturity scores.
* **Stubbed LLM recommendations** that provide high‑level guidance depending on the overall maturity quadrant.  In a real deployment, this can be replaced with a call to a large language model API (e.g. OpenAI GPT‑4).

## Running locally

1. Ensure you have Node.js installed (version 12 or higher).  You can check with `node -v`.
2. Navigate to the project directory and install dependencies:

   ```sh
   cd digital-maturity-tool
   npm install
   ```

3. Start the server:

   ```sh
   npm start
   ```

4. Open a browser and go to `http://localhost:3000` to access the assessment.

## Deploying to GitHub Pages

This application includes a Node.js back‑end, so it cannot be deployed directly to GitHub Pages alone.  To host the full application, you can:

1. Deploy the back‑end (e.g. to Heroku, AWS Elastic Beanstalk, or Azure App Service) and serve the `public` directory as static files.
2. Alternatively, separate the front‑end and back‑end.  You could deploy the static `public` directory to GitHub Pages and configure the back‑end API on another hosting service.  Update the fetch URL in `public/index.html` accordingly.

## Extending the LLM integration

The current implementation includes a simple stub for generating recommendations based on the overall quadrant.  To integrate a real large language model:

1. Sign up for an API key with an LLM provider (e.g. OpenAI, Azure OpenAI).
2. Install the provider's SDK as a dependency.
3. Replace the `generateLLMRecommendations` function in `server.js` with a call to the API, passing the free‑text narrative and aggregated scores as context.
4. Handle the asynchronous response and return the generated recommendations to the client.

## License

This project is released under the MIT License.  You are free to use, modify and distribute it under the terms of that license.