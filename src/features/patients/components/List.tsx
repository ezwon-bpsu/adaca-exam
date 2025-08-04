import React, { useEffect, useState } from 'react';
import Highlighter from 'react-highlight-words';

import { useEffectOnce } from 'react-use';

import {
  Typography,
  Divider,
  TableColumnsType,
  Empty,
  Table,
  Pagination,
  Button,
} from 'antd';

import { useGetUsersQuery } from 'generated/graphql';

import { EditOutlined } from '@ant-design/icons';
import CreateDrawer from './CreateDrawer';
import DetailsDrawer from './DetailsDrawer';
import SearchBox from './SearchBox'; // Import the new component

const PatientsList: React.FC = (): JSX.Element => {
  const [tableHeight, setTableHeight] = useState(window.innerHeight - 380);

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isSearching, setIsSearching] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [searchResults, setSearchResults] = useState<any[] | null>(null);

  const [activePatientId, setActivePatientId] = useState<string | null>(null);

  const { data, refetch, loading } = useGetUsersQuery({
    variables: {
      options: {
        paginate: {
          page: currentPage,
          limit: pageSize,
        },
      },
    },
  });

  const onPageChange = (page: number, size?: number) => {
    setCurrentPage(page);
    if (size) setPageSize(size);
    // Reset search results when changing page in normal pagination mode
    if (searchResults) {
      setSearchResults(null);
    }
  };

  const handleCreateSuccess = () => {
    refetch({
      options: {
        paginate: {
          page: currentPage,
          limit: pageSize,
        },
      },
    });
    // Reset search results after creating a new entry
    if (searchResults) {
      setSearchResults(null);
    }
  };

  const handleSearchResults = (results: any[] | null) => {
    setSearchResults(results);
    // Reset to page 1 when new search results come in
    if (currentPage !== 1) {
      setCurrentPage(1);
    }
  };

  const columns: TableColumnsType<any> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      align: 'left',
      width: 80,
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      align: 'left',
      render: (email: string) => {
        return (
          <Highlighter
            searchWords={[searchText]}
            autoEscape
            textToHighlight={email}
          />
        );
      },
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      align: 'left',
      render: (name: string) => {
        return (
          <Highlighter
            searchWords={[searchText]}
            autoEscape
            textToHighlight={name}
          />
        );
      },
    },
    {
      title: 'Username',
      dataIndex: 'username',
      key: 'username',
      align: 'left',
      render: (username: string) => {
        return (
          <Highlighter
            searchWords={[searchText]}
            autoEscape
            textToHighlight={username}
          />
        );
      },
    },
    {
      title: '',
      dataIndex: 'id',
      key: 'id',
      align: 'center',
      width: 50,
      render: (patientId) => {
        return (
          <div className="flex items-center justify-center align-middle">
            <Button
              onClick={() => setActivePatientId(patientId)}
              variant="text"
              shape="circle"
              icon={<EditOutlined />}
            />
          </div>
        );
      },
    },
  ];

  useEffect(() => {
    const handleResize = () => {
      setTableHeight(window.innerHeight - 380);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    // Only fetch data when not in search mode
    if (!searchResults && !isSearching) {
      refetch({
        options: {
          paginate: {
            page: currentPage,
            limit: pageSize,
          },
        },
      });
    }
  }, [currentPage, pageSize, refetch, searchResults, isSearching]);

  useEffectOnce(() => {
    refetch({
      options: {
        paginate: {
          page: 1,
          limit: pageSize,
        },
      },
    });
  });

  // Determine which data to display - search results or regular data
  const tableData = searchResults || data?.users?.data;
  const isLoading = isSearching || loading;

  return (
    <div className="flex h-[calc(100vh-200px)] flex-col gap-y-[20px]">
      <div className="flex h-[30px] items-center justify-between">
        <div className="flex items-center gap-x-[10px] align-middle">
          <Typography.Text>Patients records and details</Typography.Text>
        </div>
        <div className="flex items-center gap-x-[15px]">
          <SearchBox
            onSearchResults={handleSearchResults}
            onSearchKeyChange={setSearchText}
            loading={setIsSearching}
            pageSize={pageSize}
          />
          <CreateDrawer onSuccess={handleCreateSuccess} />
        </div>
      </div>
      <Divider className="my-[10px]" />
      <Table<any>
        size="small"
        bordered
        virtual
        loading={isLoading}
        scroll={{ y: tableHeight }}
        showSorterTooltip={false}
        dataSource={tableData}
        columns={columns}
        locale={{
          emptyText: <Empty description="No data" />,
        }}
        rowKey="id"
        pagination={false}
      />
      {!searchResults && data?.users?.meta?.totalCount && (
        <Pagination
          current={currentPage}
          pageSize={pageSize}
          total={data?.users.meta.totalCount}
          onChange={onPageChange}
          showSizeChanger
          pageSizeOptions={['5', '10', '20', '50']}
          showTotal={(total) => `Total ${total} items`}
        />
      )}
      <DetailsDrawer
        userId={activePatientId}
        onClose={() => setActivePatientId(null)}
      />
    </div>
  );
};

export default PatientsList;
