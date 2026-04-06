import { Card, Form, Input, Button } from "antd"
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { loginUser } from "../store/auth.api";

export const Login = () => {
    const dispatch = useDispatch();
    const [form] = Form.useForm();
    const loading = useSelector((state) => state.auth.loading);
    const onFinish = (values) => {
        dispatch(loginUser(values));
        // form.resetFields();
    }
  return (
    <Card title="Login" style={{ width: 400, margin: "100px auto" }}>
      <Form form={form} onFinish={onFinish} layout="vertical">
        <Form.Item name="email" rules={[{ required: true }]}>
          <Input placeholder="Email" type="email" />
        </Form.Item>
        <Form.Item name="password" rules={[{ required: true }]}>
          <Input placeholder="Password" type="password" />
        </Form.Item>
        <Button type="primary" htmlType="submit" style={{ width: "100%" }} loading={loading}>
          Login
        </Button>
      </Form>
    </Card>
  )
}