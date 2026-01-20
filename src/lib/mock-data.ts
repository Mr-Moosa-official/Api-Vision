export const performanceMetrics = {
  p95Latency: 128,
  errorRate: 1.2,
  throughput: 4500,
};

export const apiTrafficData = Array.from({ length: 24 }, (_, i) => ({
  hour: i,
  requests: Math.floor(Math.random() * (i < 6 || i > 20 ? 2000 : 8000) + 1000 + (i > 16 && i < 20 ? 5000 : 0)),
}));
// Simulate a spike for anomaly detection
apiTrafficData[17].requests *= 3;
apiTrafficData[18].requests *= 3;


export const apiRoutes = [
  { id: 1, path: "/users", method: "GET", policies: ["auth", "rate-limit"] },
  { id: 2, path: "/users", method: "POST", policies: ["auth", "validation"] },
  { id: 3, path: "/products/:id", method: "GET", policies: ["cache"] },
  { id: 4, path: "/orders", method: "POST", policies: ["auth", "logging"] },
  { id: 5, path: "/orders/:id", method: "GET", policies: ["auth", "logging"] },
  { id: 6, path: "/payments", method: "POST", policies: ["auth", "sensitive-data"] },
  { id: 7, path: "/analytics/report", method: "GET", policies: ["auth", "admin-only"] },
];

export const requestLogs = [
  { id: 1, timestamp: "2023-10-27T10:00:00Z", method: "GET", path: "/users", status: 200, latency: 50 },
  { id: 2, timestamp: "2023-10-27T10:00:01Z", method: "GET", path: "/products/123", status: 200, latency: 25 },
  { id: 3, timestamp: "2023-10-27T10:00:02Z", method: "POST", path: "/users", status: 401, latency: 150 },
  { id: 4, timestamp: "2023-10-27T10:00:03Z", method: "GET", path: "/users", status: 200, latency: 55 },
  { id: 5, timestamp: "2023-10-27T10:00:04Z", method: "POST", path: "/orders", status: 500, latency: 300 },
  { id: 6, timestamp: "2023-10-27T10:00:05Z", method: "GET", path: "/products/456", status: 404, latency: 80 },
  { id: 7, timestamp: "2023-10-27T10:00:06Z", method: "GET", path: "/analytics/report", status: 403, latency: 120 },
  { id: 8, timestamp: "2023-10-27T10:00:07Z", method: "GET", path: "/users", status: 200, latency: 45 },
];
