import { MailOutlined } from "@ant-design/icons";
import { Button, Col, Input, Row } from "antd";
import React, { useState } from "react";
import Popup from "@/components/Popup/index";
function Updated() {
  const [pop, setpop] = useState(false);
  return (
    <div className="main-container">
      {" "}
      {<Popup pop={pop} setpop={setpop} />}
      <Row className=" space-between stayUpdated container">
        <Col xs={24} lg={10}>
          <Col xs={24} lg={24} className="stayUpdated-h-holder center">
            <span className="stayUpdated-h ">
              Stay updated with the latest news and insights
            </span>
          </Col>
          <Col xs={24} lg={24} className="mt-20 stayUpdate-p-holder">
            <span className="stayUpdate-p">
              &quot;Stay Ahead of the Curve and Stay Informed:
              <br />
              Subscribe to Our Newsletter for the Latest Updates and
              Insights&quot;
            </span>
          </Col>
        </Col>
        <Col lg={12} className="input-holder">
          <Row>
            <Col lg={16}>
              <Input
                className="input-field"
                prefix={<MailOutlined />}
                placeholder="Enter your email here"
                size="middle"
              />
            </Col>
            <Col lg={8}>
              <Button className="subscribe-btn" onClick={() => setpop(true)}>
                Subscribe now{" "}
              </Button>
            </Col>
          </Row>
        </Col>
      </Row>
    </div>
  );
}

export default Updated;
