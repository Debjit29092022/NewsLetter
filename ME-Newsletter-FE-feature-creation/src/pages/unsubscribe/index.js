import React from "react";
import Header from "../../components/header/header";
import img from "../../Assest/Unsubscribe/image.svg";
import Image from "next/image";
import { Button, Col, Dropdown, Input, Row, Space } from "antd";
import { DownOutlined } from "@ant-design/icons";
import Footer from "@/components/Footer";
function Unsbscribe() {
  const items = [
    {
      label: <a className="selectbtn-options">No longer interested</a>,
      key: "0",
    },
    {
      label: <a className="selectbtn-options">Receiving too many emails</a>,
      key: "1",
    },
    {
      label: <a className="selectbtn-options">The content is not relevant</a>,
      type: "2",
    },
    {
      label: (
        <a className="selectbtn-options">The subscriber&apos;s email address</a>
      ),
      key: "3",
    },
  ];
  return (
    <div className="unsub-main-container">
      <Header />
      <Row className="main-row container">
        <Col lg={12}>
          <Image className="w-100 h-100" src={img}></Image>
        </Col>
        <Col lg={10} className="mt-32">
          <Col lg={24} className="heading-content">
            Unsubscribe from Our Newsletter{" "}
          </Col>
          <Col lg={24} className="desc-content">
            We&apos;re sorry to see you go!
          </Col>
          <Col lg={24} className="desc-content mt-20">
            {" "}
            To unsubscribe from our newsletter, please select the reason and
            click &quot;Unsubscribe&quot;.
          </Col>
          <Row className="drop-main-row mt-20">
            <Col lg={14}>
              {" "}
              <Dropdown
                menu={{
                  items,
                }}
                trigger={["click"]}
                className="unsub-dropdown"
              >
                <a>
                  <Space>
                    <Input
                      placeholder="Select reason"
                      className="unsub-input"
                      suffix={<DownOutlined />}
                    ></Input>
                  </Space>
                </a>
              </Dropdown>
            </Col>
            <Col lg={8}>
              <Button className="submit-btn"> Unsubscribe</Button>
            </Col>
          </Row>
          <Col lg={24} className="note-unsub content-note">
            NOTE :
          </Col>
          <Col lg={24} className=" content-note">
            Unsubscribing will remove you from all future email communications.
            If you change your mind, you can always resubscribe at a later time.
          </Col>
        </Col>
      </Row>
      <Footer />
    </div>
  );
}

export default Unsbscribe;
