import React, { useEffect, useState } from "react";
import { Card, Statistic, Row, Col, Tag, message } from "antd";
import { Api, Metrics } from "../services/api";

export const MetricsWidget: React.FC = () => {
  const [metrics, setMetrics] = useState<Metrics | null>(null);

  const load = async () => {
    try {
      const res = await Api.getMetrics();
      setMetrics(res);
    } catch {
      message.error("Failed to fetch metrics");
    }
  };

  useEffect(() => {
    load();
    const interval = setInterval(load, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Card title="Metrics (auto refresh every 30s)" style={{ marginBottom: 20 }}>
      <Row gutter={16}>
        <Col span={6}>
          <Statistic title="Average Rating" value={metrics?.averageRating ?? 0} precision={2} />
        </Col>
        <Col span={18}>
          <Row gutter={8}>
            {[1,2,3,4,5].map(r => (
              <Col key={r}><Tag>{r}: {metrics?.counts?.[String(r)] ?? 0}</Tag></Col>
            ))}
          </Row>
        </Col>
      </Row>
    </Card>
  );
};
