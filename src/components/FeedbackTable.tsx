import React, { useEffect, useState } from "react";
import { Table, Tag, Input, Select, Space, Button, message } from "antd";
import type { ColumnsType } from "antd/es/table";
import { Api, Feedback } from "../services/api";

export const FeedbackTable:React.FC = () => {
  const [data, setData] = useState<Feedback[]>([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [rating, setRating] = useState<number | undefined>();
  const [name, setName] = useState<string | undefined>();

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await Api.listFeedback({ page, limit, rating, name });
      setData(res.data);
      setTotal(res.total);
    } catch {
      message.error("Failed to load feedbacks");
    }
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, [page, limit, rating, name]);

  const columns: ColumnsType<Feedback> = [
    { title: "Name", dataIndex: "name" },
    { title: "Comment", dataIndex: "comment", ellipsis: true },
    { title: "Rating", dataIndex: "rating", render: (r) => <Tag>{r}</Tag> },
    { title: "Created At", dataIndex: "createdAt",
      render: (val) => new Date(val).toLocaleString() }
  ];

  return (
    <>
      <Space style={{ marginBottom: 12 }}>
        <Input
          placeholder="Search by name"
          allowClear
          onChange={(e) => { setName(e.target.value || undefined); setPage(1); }}
        />
        <Select<number>
          placeholder="Filter by rating"
          allowClear
          style={{ width: 150 }}
          options={[1,2,3,4,5].map(v => ({ label: v, value: v }))}
          onChange={(v) => { setRating(v); setPage(1); }}
        />
      </Space>

      <Table
        rowKey="_id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={{
          current: page,
          pageSize: limit,
          total,
          onChange: (p, l) => { setPage(p); setLimit(l); }
        }}
      />
    </>
  );
};
