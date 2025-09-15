import React, { useState } from "react";
import { Layout } from "antd";
import { FeedbackForm } from "./components/FeedbackForm";
import { FeedbackTable } from "./components/FeedbackTable";
import { MetricsWidget } from "./components/Metrics";

const { Header, Content, Footer } = Layout;

function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header style={{ color: "white", fontSize: 18 }}>Developer Feedback Portal</Header>
      <Content style={{ padding: 24, maxWidth: 1000, margin: "0 auto" }}>
        <MetricsWidget />
        <FeedbackForm onCreated={() => setRefresh(!refresh)} />
        <FeedbackTable key={String(refresh)} />
      </Content>
      <Footer style={{ textAlign: "center" }}>
        Feedback Portal © {new Date().getFullYear()}
      </Footer>
    </Layout>
  );
}

export default App;
