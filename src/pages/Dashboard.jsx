import React, { useEffect, useState } from 'react';
import { Typography, Card, Row, Col, Spin, Alert, Statistic } from 'antd';
import { UserOutlined, ShoppingOutlined } from '@ant-design/icons';
import axiosClient from '../api/axiosClient';
import axios from 'axios';

const { Title } = Typography;

const Dashboard = () => {
  const [stats, setStats] = useState({ users: 0, products: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const [usersRes, productsRes] = await Promise.all([
          axios.get('https://fakestoreapi.com/users'),
          axios.get('https://fakestoreapi.com/products')
        ]);

        setStats({
          users: usersRes.data.length,
          products: productsRes.data.length
        });
      } catch (err) {
        setError('Failed to load dashboard statistics.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 80 }}>
        <Spin size="large" tip="Đang tải dữ liệu..." />
      </div>
    );
  }

  if (error) {
    return <Alert message="Lỗi" description={error} type="error" showIcon />;
  }

  return (
    <div>
      <Title level={3}>Dashboard Overview</Title>
      <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        <Col xs={24} sm={12} md={8}>
          <Card hoverable style={{ borderRadius: 8, background: 'linear-gradient(135deg, #1890ff, #096dd9)', color: '#fff' }}>
            <Statistic
              title={<span style={{ color: 'rgba(255,255,255,0.85)' }}>Total Users</span>}
              value={stats.users}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#fff', fontSize: 36 }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Card hoverable style={{ borderRadius: 8, background: 'linear-gradient(135deg, #52c41a, #389e0d)', color: '#fff' }}>
            <Statistic
              title={<span style={{ color: 'rgba(255,255,255,0.85)' }}>Total Products</span>}
              value={stats.products}
              prefix={<ShoppingOutlined />}
              valueStyle={{ color: '#fff', fontSize: 36 }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
