import React, { useState, useEffect } from 'react';
import { Typography, Button, Table, Space, Modal, Form, Input, InputNumber, Tag, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import axios from 'axios';

const { Title } = Typography;

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await axios.get('https://fakestoreapi.com/products');
      setProducts(response.data);
    } catch (error) {
      message.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (product = null) => {
    if (product) {
      setIsEditing(true);
      setCurrentProduct(product);
      form.setFieldsValue({
        title: product.title,
        price: product.price,
        category: product.category,
      });
    } else {
      setIsEditing(false);
      setCurrentProduct(null);
      form.resetFields();
    }
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    form.resetFields();
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      if (isEditing) {
        await axios.put(`https://fakestoreapi.com/products/${currentProduct.id}`, values);
        setProducts(products.map(p => (p.id === currentProduct.id ? { ...p, ...values } : p)));
        message.success('Product updated successfully');
      } else {
        const response = await axios.post('https://fakestoreapi.com/products', values);
        const newProduct = { ...values, id: response.data.id || Date.now() };
        setProducts([newProduct, ...products]);
        message.success('Product added successfully');
      }
      handleCloseModal();
    } catch (error) {
      if (error.errorFields) return; // form validation error
      message.error(`Failed to ${isEditing ? 'update' : 'add'} product`);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`https://fakestoreapi.com/products/${id}`);
      setProducts(products.filter(p => p.id !== id));
      message.success('Product deleted successfully');
    } catch (error) {
      message.error('Failed to delete product');
    }
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
    { title: 'Title', dataIndex: 'title', key: 'title', ellipsis: true },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      width: 120,
      render: (value) => <span style={{ fontWeight: 600, color: '#52c41a' }}>${Number(value).toFixed(2)}</span>,
      sorter: (a, b) => a.price - b.price,
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      width: 160,
      render: (value) => <Tag color="blue">{value}</Tag>,
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 150,
      render: (_, record) => (
        <Space>
          <Button type="primary" ghost icon={<EditOutlined />} size="small" onClick={() => handleOpenModal(record)} />
          <Popconfirm
            title="Bạn có chắc muốn xóa sản phẩm này?"
            onConfirm={() => handleDelete(record.id)}
            okText="Xóa"
            cancelText="Hủy"
          >
            <Button danger icon={<DeleteOutlined />} size="small" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Title level={3} style={{ margin: 0 }}>Products Management</Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
          Add Product
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={products}
        rowKey="id"
        loading={loading}
        pagination={{ pageSize: 5, showSizeChanger: true, pageSizeOptions: ['5', '10', '25'] }}
        bordered
      />

      <Modal
        title={isEditing ? 'Edit Product' : 'Add New Product'}
        open={openModal}
        onOk={handleSave}
        onCancel={handleCloseModal}
        okText="Save"
        cancelText="Cancel"
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item name="title" label="Product Title" rules={[{ required: true, message: 'Vui lòng nhập tên sản phẩm!' }]}>
            <Input placeholder="Nhập tên sản phẩm" />
          </Form.Item>
          <Form.Item name="price" label="Price" rules={[{ required: true, message: 'Vui lòng nhập giá!' }]}>
            <InputNumber style={{ width: '100%' }} min={0} step={0.01} placeholder="Nhập giá" />
          </Form.Item>
          <Form.Item name="category" label="Category" rules={[{ required: true, message: 'Vui lòng nhập danh mục!' }]}>
            <Input placeholder="Nhập danh mục" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Products;
