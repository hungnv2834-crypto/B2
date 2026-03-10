import React, { useState } from 'react';
import { Layout, Menu, Typography } from 'antd';
import { UserOutlined, DashboardOutlined, LogoutOutlined, ShoppingOutlined } from '@ant-design/icons';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';

const { Header, Content, Sider } = Layout;
const { Title } = Typography;

const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const getSelectedKey = () => {
    if (location.pathname === '/') return '1';
    if (location.pathname === '/users') return '2';
    if (location.pathname === '/products') return '3';
    return '1';
  };

  const handleMenuClick = ({ key }) => {
    if (key === '1') navigate('/');
    if (key === '2') navigate('/users');
    if (key === '3') navigate('/products');
    if (key === '4') {
      localStorage.removeItem('auth_token');
      navigate('/login');
    }
  };

  const menuItems = [
    { key: '1', icon: <DashboardOutlined />, label: 'Dashboard' },
    { key: '2', icon: <UserOutlined />, label: 'Quản lý người dùng' },
    { key: '3', icon: <ShoppingOutlined />, label: 'Quản lý sản phẩm' },
    { key: '4', icon: <LogoutOutlined />, label: 'Đăng xuất', danger: true },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider collapsible collapsed={collapsed} onCollapse={(value) => setCollapsed(value)}>
        <div style={{ height: 32, margin: 16, background: 'rgba(255, 255, 255, 0.2)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold' }}>
          {collapsed ? 'AD' : 'ADMIN'}
        </div>
        <Menu
          theme="dark"
          selectedKeys={[getSelectedKey()]}
          mode="inline"
          items={menuItems}
          onClick={handleMenuClick}
        />
      </Sider>
      <Layout>
        <Header style={{ background: '#fff', padding: '0 24px', display: 'flex', alignItems: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
          <Title level={4} style={{ margin: 0 }}>Hệ thống quản trị API Java</Title>
        </Header>
        <Content style={{ margin: '16px' }}>
          <div style={{ padding: 24, minHeight: 360, background: '#fff', borderRadius: 8 }}>
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminLayout;
