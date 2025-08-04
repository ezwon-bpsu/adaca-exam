import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  DashboardOutlined,
  DatabaseOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  StarOutlined,
} from '@ant-design/icons';
import { Button, Layout, Menu, theme } from 'antd';

const { Header, Sider, Content } = Layout;

const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  // @ts-ignore
  return (
    <Layout className="min-h-[100vh]">
      <Sider
        theme="light"
        className="border-r border-solid border-gray-200 dark:border-[#303030]"
        trigger={null}
        collapsible
        collapsed={collapsed}
        width={215}
      >
        <div className="logo my-[10px] flex h-[44px] justify-center">
          <StarOutlined />
        </div>
        <Menu
          className="!border-none"
          mode="inline"
          defaultSelectedKeys={[location.pathname]}
          selectedKeys={[location.pathname]}
          items={[
            {
              key: '/dashboard',
              icon: <DashboardOutlined />,
              label: 'Dashboard',
              onClick: () => {
                navigate('/dashboard');
              },
            },
            {
              key: '/patients',
              icon: <DatabaseOutlined />,
              label: 'Patients',
              onClick: () => {
                navigate('/patients');
              },
            },
          ]}
        />
      </Sider>
      <Layout>
        <Header
          className="flex items-center justify-start px-2 align-middle"
          style={{ background: colorBgContainer }}
        >
          <Button
            shape="circle"
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
          />
        </Header>
        <Content
          className="px-[24px] py-[14px]"
          style={{
            margin: '16px',
            minHeight: 280,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
};

export default AppLayout;
