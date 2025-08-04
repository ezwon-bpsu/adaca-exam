import React, { useState } from 'react';
import { useUpdateEffect } from 'react-use';
import {
  Button,
  Typography,
  Form,
  Drawer,
  Input,
  notification,
  Spin,
} from 'antd';
import { CloseOutlined, SaveOutlined } from '@ant-design/icons';

import {
  UpdateUserInput,
  useUpdateUserMutation,
  useGetUserQuery,
} from 'generated/graphql';

type Props = {
  onSuccess?: () => void;
  onClose?: () => void;
  userId?: string;
};

const DetailsDrawer: React.FC<Props> = ({ userId, onSuccess, onClose }) => {
  const [form] = Form.useForm();
  const [isDrawerVisible, setIsDrawerVisible] = useState(false);

  const {
    data,
    refetch: getUser,
    loading: fetchingUser,
  } = useGetUserQuery({
    variables: { id: userId || '' },
  });

  const [updateUser, { loading }] = useUpdateUserMutation({
    onCompleted: () => {
      form.resetFields();
      setIsDrawerVisible(false);
      notification.success({
        message: 'Patient Update',
        description: 'The patient has been updated successfully.',
        placement: 'bottomRight',
      });

      onSuccess?.();
      // eslint-disable-next-line no-console
      console.log('User updated');
    },
    onError: (error) => {
      // eslint-disable-next-line no-console
      console.log('User update error', error);
    },
  });

  const handleUpdate = () => {
    form
      .validateFields()
      .then(async (values) => {
        const updateInput: UpdateUserInput = {
          name: values.patient_name,
          username: values.username,
          email: values.email,
        };

        updateUser({
          variables: {
            id: userId,
            input: updateInput,
          },
        });
      })
      .catch((error) => {
        // eslint-disable-next-line no-console
        console.log(error);
      });
  };

  useUpdateEffect(() => {
    if (userId) {
      setIsDrawerVisible(true);
      getUser({
        id: userId,
      });
    }
  }, [userId]);

  useUpdateEffect(() => {
    if (data) {
      form.setFieldsValue({
        patient_name: data.user.name,
        username: data.user.username,
        email: data.user.email,
      });
    }
  }, [data]);

  return (
    <Drawer
      title={null}
      closeIcon={null}
      placement="right"
      width={500}
      onClose={() => {
        setIsDrawerVisible(false);
        form.resetFields();
        onClose?.();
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
            onClick={handleUpdate}
          >
            Update Patient
          </Button>
        </div>
      }
    >
      <Spin spinning={fetchingUser || loading}>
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
                rules={[{ required: true, message: 'field is required' }]}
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
      </Spin>
    </Drawer>
  );
};

DetailsDrawer.defaultProps = {
  onSuccess: undefined,
  onClose: undefined,
};

export default DetailsDrawer;
