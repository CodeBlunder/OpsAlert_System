return [
  {
    json: {
      alert_type: "Database Connection Surge",
      service: "prod-db",
      server: "prod-db-primary-2",
      severity: "critical",
      metric_name: "db_connections",
      metric_value: "2150",
      timestamp: new Date().toISOString(),
      details: "Database connections exceeded the configured connection pool limit."
    }
  },
  {
    json: {
      alert_type: "High CPU Usage",
      service: "payment-api",
      server: "payment-api-01",
      severity: "high",
      metric_name: "cpu_usage_percent",
      metric_value: "96.4",
      timestamp: new Date().toISOString(),
      details: "CPU utilization has remained above 95% for more than 10 minutes."
    }
  },
  {
    json: {
      alert_type: "Memory Pressure",
      service: "user-service",
      server: "user-service-03",
      severity: "medium",
      metric_name: "memory_usage_percent",
      metric_value: "89.7",
      timestamp: new Date().toISOString(),
      details: "Memory usage is approaching the configured threshold."
    }
  },
  {
    json: {
      alert_type: "Disk Space Low",
      service: "log-storage",
      server: "storage-node-04",
      severity: "high",
      metric_name: "disk_usage_percent",
      metric_value: "94.2",
      timestamp: new Date().toISOString(),
      details: "Available disk space is below the safe operating threshold."
    }
  },
  {
    json: {
      alert_type: "API Error Rate Spike",
      service: "orders-api",
      server: "orders-api-02",
      severity: "critical",
      metric_name: "http_5xx_rate",
      metric_value: "18.6",
      timestamp: new Date().toISOString(),
      details: "HTTP 5xx responses increased significantly over the last 5 minutes."
    }
  },
  {
    json: {
      alert_type: "High Response Latency",
      service: "search-service",
      server: "search-node-01",
      severity: "high",
      metric_name: "response_time_ms",
      metric_value: "1845",
      timestamp: new Date().toISOString(),
      details: "Average API response time exceeded the SLA threshold."
    }
  },
  {
    json: {
      alert_type: "Pod Restart Spike",
      service: "inventory-service",
      server: "k8s-worker-05",
      severity: "medium",
      metric_name: "pod_restart_count",
      metric_value: "27",
      timestamp: new Date().toISOString(),
      details: "Multiple pod restarts detected within a short time window."
    }
  },
  {
    json: {
      alert_type: "Network Packet Loss",
      service: "gateway",
      server: "gateway-01",
      severity: "high",
      metric_name: "packet_loss_percent",
      metric_value: "8.4",
      timestamp: new Date().toISOString(),
      details: "Packet loss exceeded acceptable limits, impacting client connectivity."
    }
  },
  {
    json: {
      alert_type: "Database Replication Lag",
      service: "prod-db",
      server: "prod-db-replica-1",
      severity: "critical",
      metric_name: "replication_lag_seconds",
      metric_value: "145",
      timestamp: new Date().toISOString(),
      details: "Replication lag exceeded the failover threshold."
    }
  },
  {
    json: {
      alert_type: "Queue Backlog",
      service: "notification-service",
      server: "worker-queue-02",
      severity: "medium",
      metric_name: "pending_messages",
      metric_value: "48250",
      timestamp: new Date().toISOString(),
      details: "Message queue backlog is growing faster than it is being processed."
    }
  }
];