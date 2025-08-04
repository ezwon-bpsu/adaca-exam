import React, { useState, useCallback } from 'react';
import { useUpdateEffect } from 'react-use';
import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { useGetUsersLazyQuery } from 'generated/graphql';
import debounce from 'lodash/debounce';

interface SearchUsersProps {
  onSearchResults: (data: any) => void;
  onSearchKeyChange?: (searchKey: string) => void;
  loading: (isLoading: boolean) => void;
  pageSize?: number;
}

const SearchUsers: React.FC<SearchUsersProps> = ({
  onSearchResults,
  onSearchKeyChange,
  loading,
  pageSize = 10,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const [searchUsers, { loading: searchLoading, data }] = useGetUsersLazyQuery(
    {},
  );

  useUpdateEffect(() => {
    loading(searchLoading);
  }, [searchLoading, loading]);

  useUpdateEffect(() => {
    onSearchResults(data?.users?.data || []);
  }, [data]);

  // Create debounced search function
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSearch = useCallback(
    debounce((value: string) => {
      if (value.trim() === '') {
        onSearchResults(null); // Reset search results if search term is empty
        return;
      }

      searchUsers({
        variables: {
          options: {
            search: {
              q: value,
            },
            paginate: {
              page: 1,
              limit: pageSize,
            },
          },
        },
      });
    }, 1000),
    [searchUsers, pageSize, onSearchResults],
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setSearchTerm(value);
    onSearchKeyChange(value);
    debouncedSearch(value);
  };

  return (
    <Input
      placeholder="Search patients..."
      value={searchTerm}
      onChange={handleSearchChange}
      prefix={<SearchOutlined />}
      allowClear
      className="w-[300px]"
    />
  );
};

export default SearchUsers;
