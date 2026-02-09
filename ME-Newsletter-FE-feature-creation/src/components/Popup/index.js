import { Button, Col, Form, Input, Modal, Row } from "antd";
import Image from "next/image";
import React, { useState } from "react";
import PopupImage from "@/Assest/Subscribepopup/popupImg.svg";
import { MailOutlined } from "@ant-design/icons";
import API from "@/api/API";
function Subscribe({ setpop, pop, value }) {
  const [response, setresponse] = useState();
  const [emailState, setemail] = useState("");

  const subscribe = async (data) => {
    const res = await API.subscribe(data);
    setresponse(res?.data?.result);
    setpop(false);
  };
  return (
    <div>
      <Modal
        open={pop}
        footer={null}
        onOk={() => setpop(false)}
        onCancel={() => setpop(false)}
        className="subscription-popup-main-container"
      >
        <Row className="modal-main-container" gutter={10}>
          <Col lg={12}>
            <Image className="w-100 h-100" src={PopupImage} />
          </Col>
          <Col lg={12} className="content-holder container">
            <Row>
              <Col lg={24} className="heading">
                Stay updated with the latest news and insights
              </Col>
              <Col lg={24} className="heading2 mt-20">
                &quot;Stay Ahead of the Curve and Stay Informed: Subscribe to
                Our Newsletter for the Latest Updates and Insights&quot;
              </Col>
              <Col lg={24} className="input-holder">
                <Form onFinish={subscribe}>
                  <Row>
                    <Col xs={0} lg={12}>
                      <Form.Item name="email">
                        <Input
                          size="middle"
                          className="input-field"
                          value={value}
                          prefix={<MailOutlined />}
                          placeholder="Enter your Email Here "
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={0} lg={8}>
                      <Form.Item name="submit">
                        <Button
                          htmlType="submit"
                          className="subscribe-btn"
                          onClick={() => setpop(true)}
                        >
                          Subscribe now{" "}
                        </Button>
                      </Form.Item>
                    </Col>
                  </Row>
                </Form>
              </Col>
            </Row>
          </Col>
        </Row>
        <Col lg={0}>
          <Form onFinish={(e) => subscribe(e)}>
            <Form.Item name="email">
              <Input
                size="middle"
                className="input-field"
                prefix={<MailOutlined />}
                placeholder="Enter your Email Here "
              />
            </Form.Item>
            <Form.Item name="submit">
              <Button
                className="subscribe-btn"
                htmlType="submit"
                onClick={() => setpop(true)}
              >
                Subscribe now{" "}
              </Button>
            </Form.Item>
          </Form>
        </Col>
      </Modal>
    </div>
  );
}

export default Subscribe;
