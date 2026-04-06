import { Card, Form, Input, Button } from "antd"
import { useDispatch, useSelector } from "react-redux"
import { registerUser } from "../store/auth.api"

export function Register() {
    const dispatch = useDispatch();
    const loading = useSelector((state) => state.auth.loading);
    const [form] = Form.useForm();

    const onFinish = (values) => {
        dispatch(registerUser(values));
        // form.resetFields(); 
    }
    const emailVal = /^\S+@(gmail\.com|yandex\.ru|mail\.ru|outlook\.com|icloud\.com)$/;

    return (
        <Card title="Register" style={{ width: 400, margin: "100px auto" }}>
            <Form form={form} onFinish={onFinish} layout="vertical">
                <Form.Item 
                name="username" 
                rules={[
                    { required: true }
                    ]}
                    validateTrigger="onSubmit"
                    >
                    <Input placeholder="Username" type="text" />
                </Form.Item>
                <Form.Item
                    name="email"
                    rules={[
                        { required: true },
                        {
                            validator: (_, value) => {
                                if (!value || emailVal.test(value)) {
                                    return Promise.resolve();
                                } return Promise.reject("Please enter a valid email from allowed domains!");
                            }
                        }
                        // { pattern: emailVal, 
                        //   message: "Please enter a valid email!" 
                        // }
                    ]}
                    validateTrigger="onSubmit"
                >
                    <Input placeholder="Email" type="email" />
                </Form.Item>
                <Form.Item
                    name="password"
                    rules={[
                        { required: true },
                        {
                            validator: (_, value) => {
                                if (!value || value.length >= 6) {
                                    return Promise.resolve();
                                } return Promise.reject("Password must be at least 6 characters!");
                            }
                        }
                        //     { min: 6, 
                        //       message: "Password must be at least 6 characters!" 
                        //     }
                    ]}
                    validateTrigger="onSubmit"
                >
                    <Input placeholder="Password" type="password" />
                </Form.Item>
                <Button type="primary" htmlType="submit" style={{ width: "100%" }} loading={loading}>
                    Register
                </Button>
            </Form>
        </Card>
    )
}