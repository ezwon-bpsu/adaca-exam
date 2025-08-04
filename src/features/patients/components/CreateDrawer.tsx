import React, { useState } from 'react';
import { Button, Typography, Form, Drawer, Input, notification } from 'antd';
import { CloseOutlined, PlusOutlined, SaveOutlined } from '@ant-design/icons';

import { CreateUserInput, useCreateUserMutation } from 'generated/graphql';

type Props = {
  onSuccess?: () => void;
};

const CreateDrawer: React.FC<Props> = ({ onSuccess }) => {
  const [form] = Form.useForm();
  const [isDrawerVisible, setIsDrawerVisible] = useState(false);

  const [createUser, { loading }] = useCreateUserMutation({
    onCompleted: (data) => {
      form.resetFields();
      setIsDrawerVisible(false);
      notification.success({
        message: 'User Created',
        description: 'The user has been created successfully.',
        placement: 'bottomRight',
      });

      onSuccess?.();
      // eslint-disable-next-line no-console
      console.log('User created', data);
    },
    onError: (error) => {
      // eslint-disable-next-line no-console
      console.log('User create error', error);
    },
  });

  const handleCreate = () => {
    form
      .validateFields()
      .then(async (values) => {
        const createInput: CreateUserInput = {
          name: values.patient_name,
          username: values.username,
          email: values.email,
        };

        createUser({
          variables: {
            input: createInput,
          },
        });
      })
      .catch((error) => {
        // eslint-disable-next-line no-console
        console.log(error);
      });
  };

  return (
    <React.Fragment>
      <Button
        type="primary"
        icon={<PlusOutlined />}
        onClick={() => setIsDrawerVisible(true)}
      >
        Add New Patient
      </Button>
      <Drawer
        title={null}
        closeIcon={null}
        placement="right"
        width={500}
        onClose={() => {
          setIsDrawerVisible(false);
          form.resetFields();
        }}
        styles={{
          body: {
            padding: 0,
          },
        }}
        open={isDrawerVisible}
        footer={
          <div className="drawer-actions flex justify-end gap-x-2">
            <Button
              type="primary"
              loading={loading}
              icon={<SaveOutlined />}
              onClick={handleCreate}
            >
              Create Patient
            </Button>
          </div>
        }
      >
        <div className="flex h-[calc(100vh-40px)] flex-col p-[20px]">
          <header className="flex justify-between">
            <Typography.Title level={4}>Create New Patient</Typography.Title>
            <div className="drawer-actions flex justify-end gap-x-2">
              <Button
                onClick={() => setIsDrawerVisible(false)}
                shape="circle"
                icon={<CloseOutlined />}
              />
            </div>
          </header>
          <Form form={form} layout="vertical">
            <div className="flex flex-col justify-start gap-y-2">
              <Form.Item
                label="Name"
                name="patient_name"
                rules={[{ required: true, message: 'Name is required' }]}
              >
                <Input placeholder="Name" />
              </Form.Item>
              <Form.Item
                label="Username"
                name="username"
                rules={[
                  { required: true, message: 'Username is required' },
                  { min: 3, message: 'Username must be at least 3 characters' },
                  { max: 20, message: 'Username cannot exceed 20 characters' },
                  {
                    pattern: /^[a-zA-Z0-9_]+$/,
                    message:
                      'Username can only contain letters, numbers, and underscores',
                  },
                  {
                    validator: async (_, value) => {
                      if (value && value.toLowerCase() === 'admin') {
                        throw new Error('Username cannot be "admin"');
                      }
                      return Promise.resolve();
                    },
                  },
                ]}
              >
                <Input placeholder="Username" />
              </Form.Item>
              <Form.Item
                label="Email"
                name="email"
                rules={[
                  { required: true, message: 'Email is required' },
                  {
                    type: 'email',
                    message: 'Please enter a valid email address',
                  },
                  {
                    pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: 'Please enter a valid email format',
                  },
                  {
                    max: 50,
                    message: 'Email cannot exceed 50 characters',
                  },
                ]}
              >
                <Input placeholder="Email" />
              </Form.Item>
            </div>
          </Form>
        </div>
      </Drawer>
    </React.Fragment>
  );
};

CreateDrawer.defaultProps = {
  onSuccess: undefined,
};

export default CreateDrawer;
