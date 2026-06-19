# DecodeLabs_Project-02_Abdul-Wahab
DecodeLabs_Project-02_BackendAPI
# 📑 Task Management REST API

<p align="center">
  <img src="https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge" alt="Version">
  <img src="https://img.shields.io/badge/Node.js-v18%2B-green?style=for-the-badge" alt="Node.js">
  <img src="https://img.shields.io/badge/Express-v5.2.1-lightgrey?style=for-the-badge" alt="Express">
</p>

---

## 🚀 Project Overview

This is a lightweight, highly optimized, and professional **Task Management REST API** built using **Node.js** and the latest **Express.js (v5.2.1)** framework. 

It provides robust backend endpoints to seamlessly manage a list of tasks. The application runs with data stored in local volatile memory, includes complete validation checks, and sends proper HTTP status codes for production-level stability.

---

## ✨ Features

- **Semantic Routing:** Separated endpoints for fetching all resources, looking up specific individual records, and appending entries.
- **Strict Payload Validation:** Automatic check-guards implemented on incoming requests to block empty or malformed task creation requests.
- **Robust Error Handling:** Native HTTP status management (`200 OK`, `201 Created`, `400 Bad Request`, `404 Not Found`).
- **Pre-populated Datasets:** Comes equipped with dummy startup data points for instant out-of-the-box testing.

---

## 🛠️ Tech Stack & Dependencies

The system architecture relies purely on modern Node.js backend infrastructure:
- **Runtime Environment:** Node.js (v18 or higher recommended)
- **Framework:** Express.js (v5.2.1)
- **Package Management:** npm (configured cleanly with `package.json` and a locked dependency matrix in `package-lock.json`)

---

## 📂 Project Structure

```text
├── package.json          # Project metadata and Express dependencies
├── package-lock.json     # Locked versions of installation modules
└── server.js             # Core server file containing configuration and API routes
