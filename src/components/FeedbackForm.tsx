import React from "react";
import { Button, Card, Form, Input, InputNumber, message } from "antd";
import { Api } from "../services/api";

export const FeedbackForm: React.FC<{ onCreated: () => void }> = ({ onCreated }) => {
  const [form] = Form.useForm();

  const onFinish = async (values: any) => {
    try {
      await Api.createFeedback(values);
      message.success("Feedback created");
      form.resetFields();
      onCreated();
    } catch (e) {
      message.error("Failed to create feedback");
    }
  };

  return (
    <Card title="Create Feedback" style={{ marginBottom: 20 }}>
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item label="Name" name="name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item
          label="Comment"
          name="comment"
          rules={[{ required: true, max: 1000 }]}
        >
          <Input.TextArea rows={3} />
        </Form.Item>
        <Form.Item
          label="Rating"
          name="rating"
          rules={[{ required: true, type: "number", min: 1, max: 5 }]}
        >
          <InputNumber min={1} max={5} style={{ width: "100%" }} />
        </Form.Item>
        <Button htmlType="submit" type="primary">Submit</Button>
      </Form>
    </Card>
  );
};
